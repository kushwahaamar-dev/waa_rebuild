import { performance } from "node:perf_hooks";
import { findParticleConnections, type ParticlePoint } from "../src/lib/particleGrid.ts";
import { extractPoapImageUrl } from "../src/lib/poap.ts";
import {
    BoundedTtlCache,
    buildMembershipRpcBatch,
    encodeBalanceOfCalldata,
    resolveMembershipFromBatch,
    type JsonRpcResult,
} from "../src/lib/membership.ts";
import { advanceKeySequence } from "../src/lib/easterEgg.ts";

interface BenchStats {
    runs: number;
    medianMs: number;
    p95Ms: number;
    minMs: number;
    maxMs: number;
}

function summarize(samples: number[]): BenchStats {
    const sorted = [...samples].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const medianMs =
        sorted.length % 2 === 0
            ? (sorted[mid - 1] + sorted[mid]) / 2
            : sorted[mid];
    const p95Idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
    return {
        runs: sorted.length,
        medianMs,
        p95Ms: sorted[p95Idx],
        minMs: sorted[0],
        maxMs: sorted[sorted.length - 1],
    };
}

function benchSync(fn: () => void, warmup: number, runs: number): BenchStats {
    for (let i = 0; i < warmup; i++) fn();
    const samples: number[] = [];
    for (let i = 0; i < runs; i++) {
        const t0 = performance.now();
        fn();
        samples.push(performance.now() - t0);
    }
    return summarize(samples);
}

async function benchAsync(fn: () => Promise<void>, warmup: number, runs: number): Promise<BenchStats> {
    for (let i = 0; i < warmup; i++) await fn();
    const samples: number[] = [];
    for (let i = 0; i < runs; i++) {
        const t0 = performance.now();
        await fn();
        samples.push(performance.now() - t0);
    }
    return summarize(samples);
}

// Deterministic PRNG (Mulberry32)
function mulberry32(seed: number) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// --- 1. ParticleNetwork neighbor search ---
function naiveParticleConnections(
    particles: readonly ParticlePoint[],
    maxDistance: number,
    onConnection: (i: number, j: number, dist: number) => void
): number {
    let count = 0;
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Original ParticleNetwork.tsx started at j = i and took Math.sqrt on every pair
        for (let j = i; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < maxDistance) {
                onConnection(i, j, distance);
                count++;
            }
        }
    }
    return count;
}

function makeParticles(n: number, width = 1920, height = 1080): ParticlePoint[] {
    const rng = mulberry32(42 + n);
    return Array.from({ length: n }, () => ({
        x: rng() * width,
        y: rng() * height,
    }));
}

// --- 2. POAP HTML extraction ---
function legacyExtractPoapImageUrl(html: string): string | null {
    const assetMatches = html.match(/https:\/\/assets\.poap\.xyz\/[a-f0-9-]+\.(gif|png|webp)/gi);
    if (assetMatches && assetMatches.length > 0) return assetMatches[0];
    const fallbackMatch = html.match(/https:\/\/assets\.poap\.xyz\/[^"'\s<>]+\.(gif|png|webp)/i);
    if (fallbackMatch) return fallbackMatch[0].replace(/\\"/g, "");
    return null;
}

function makeRealisticPoapHtml(): string {
    const header = "<html><head><title>POAP Event</title></head><body>" + "<div>metadata</div>".repeat(400);
    const mainImg = `<img srcset="https://assets.poap.xyz/01234567-89ab-cdef-0123-456789abcdef.png 1x" />`;
    const related = Array.from(
        { length: 40 },
        (_, i) => `<img src="https://assets.poap.xyz/deadbeef-0000-4000-8000-${String(i).padStart(12, "0")}.webp" />`
    ).join("\n");
    const footer = "<p>collector row</p>".repeat(4000) + "</body></html>";
    return header + mainImg + related + footer;
}

// --- 3. Membership RPC (simulated 12ms Base RPC RTT) ---
const SIMULATED_RPC_RTT_MS = 12;
const ZERO_WORD = "0x" + "0".repeat(64);
const ONE_WORD = "0x" + "0".repeat(63) + "1";

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mockRpcFetch(body: unknown, memberTokenId: bigint | null): Promise<unknown> {
    await delay(SIMULATED_RPC_RTT_MS);
    const handleOne = (call: { id: number; params: [{ data: string }, string] }): JsonRpcResult => {
        const tokenIdHex = call.params[0].data.slice(-64);
        const tokenId = BigInt("0x" + tokenIdHex);
        return {
            id: call.id,
            result: memberTokenId !== null && tokenId === memberTokenId ? ONE_WORD : ZERO_WORD,
        };
    };
    if (Array.isArray(body)) {
        return body.map(handleOne);
    }
    return handleOne(body as { id: number; params: [{ data: string }, string] });
}

async function legacyCheckMembership(address: string, memberTokenId: bigint | null) {
    const tokenIds = [2n, 1n];
    for (const tokenId of tokenIds) {
        const data = encodeBalanceOfCalldata(address, tokenId);
        const res = (await mockRpcFetch(
            { jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: "0x9b931844FbaA55Bd8E709909468DA0aD2be26052", data }, "latest"] },
            memberTokenId
        )) as JsonRpcResult;
        if (res.result && res.result !== ZERO_WORD) {
            const balance = parseInt(res.result, 16);
            if (balance > 0) return { isMember: true, balance, tokenId: Number(tokenId), address };
        }
    }
    return { isMember: false, address };
}

async function optimizedCheckMembershipCold(address: string, memberTokenId: bigint | null) {
    const batch = buildMembershipRpcBatch(address, [2n, 1n]);
    const results = (await mockRpcFetch(batch, memberTokenId)) as JsonRpcResult[];
    return resolveMembershipFromBatch(address, results, [2n, 1n]);
}

// --- 4. Easter egg keydown matcher ---
function legacyKeyMatch(prev: string[], key: string, secretCode: readonly string[]) {
    const updated = [...prev, key.toLowerCase()].slice(-secretCode.length);
    const matched = JSON.stringify(updated) === JSON.stringify(secretCode);
    return { next: updated, matched };
}

function formatStats(label: string, before: BenchStats, after: BenchStats, limiter: string) {
    const speedup = before.medianMs / after.medianMs;
    console.log(`\n[${label}] (${before.runs} runs)`);
    console.log(
        `  Before: median=${before.medianMs.toFixed(3)}ms  p95=${before.p95Ms.toFixed(3)}ms  range=[${before.minMs.toFixed(3)}, ${before.maxMs.toFixed(3)}]ms`
    );
    console.log(
        `  After : median=${after.medianMs.toFixed(3)}ms  p95=${after.p95Ms.toFixed(3)}ms  range=[${after.minMs.toFixed(3)}, ${after.maxMs.toFixed(3)}]ms`
    );
    console.log(`  Speedup: ${speedup.toFixed(2)}x | Limiter: ${limiter}`);
}

async function main() {
    console.log("=== WAA Rebuild Performance Benchmarks ===");

    // 1. ParticleNetwork (100 particles = desktop max, 500 particles = dense canvas, 100 frames/run)
    for (const n of [100, 500]) {
        const particles = makeParticles(n);
        let sink = 0;
        const before = benchSync(
            () => {
                for (let f = 0; f < 100; f++) {
                    sink += naiveParticleConnections(particles, 150, () => {});
                }
            },
            5,
            30
        );
        const after = benchSync(
            () => {
                for (let f = 0; f < 100; f++) {
                    sink += findParticleConnections(particles, 150, () => {});
                }
            },
            5,
            30
        );
        if (sink < 0) console.log(sink);
        formatStats(
            `ParticleNetwork neighbor search (N=${n}, 100 frames)`,
            before,
            after,
            n === 100
                ? "Map bucket allocation overhead at small N=100; spatial grid wins cleanly as N grows"
                : "Grid cell hashing & neighbor bucket lookup"
        );
    }

    // 2. POAP HTML extraction
    const html = makeRealisticPoapHtml();
    const poapBefore = benchSync(
        () => {
            for (let i = 0; i < 200; i++) legacyExtractPoapImageUrl(html);
        },
        5,
        30
    );
    const poapAfter = benchSync(
        () => {
            for (let i = 0; i < 200; i++) extractPoapImageUrl(html);
        },
        5,
        30
    );
    formatStats(
        `POAP HTML image extraction (${(html.length / 1024).toFixed(1)}KB doc x 200)`,
        poapBefore,
        poapAfter,
        "Regex engine scan up to first assets.poap.xyz URL"
    );

    // 3a. Membership RPC cold non-member (batch vs sequential)
    const testAddr = "0x1234567890abcdef1234567890abcdef12345678";
    const rpcBefore = await benchAsync(
        async () => {
            await legacyCheckMembership(testAddr, null);
        },
        2,
        15
    );
    const rpcAfterCold = await benchAsync(
        async () => {
            await optimizedCheckMembershipCold(testAddr, null);
        },
        2,
        15
    );
    formatStats(
        `Membership RPC cold non-member (${SIMULATED_RPC_RTT_MS}ms RTT)`,
        rpcBefore,
        rpcAfterCold,
        "Single Base RPC network RTT floor (2 sequential RTTs -> 1 batch RTT)"
    );

    // 3b. Membership RPC warm cache hit
    const cache = new BoundedTtlCache<string, ReturnType<typeof resolveMembershipFromBatch>>(500, 60_000);
    cache.set(testAddr, await optimizedCheckMembershipCold(testAddr, 2n));
    const rpcAfterWarm = benchSync(
        () => {
            for (let i = 0; i < 1000; i++) cache.get(testAddr);
        },
        5,
        30
    );
    console.log(
        `\n[Membership RPC warm cache (1,000 lookups)] median=${rpcAfterWarm.medianMs.toFixed(3)}ms (${(rpcAfterWarm.medianMs / 1000).toFixed(6)}ms/lookup) | Limiter: JS Map lookup + Date.now()`
    );

    // 4. Easter egg keydown matcher
    const secret = ["c", "o", "l", "o", "r", "i", "s", "b", "l", "u", "e"];
    const keys = Array.from({ length: 5000 }, (_, i) => String.fromCharCode(97 + (i % 26)));
    const keyBefore = benchSync(
        () => {
            let seq: string[] = [];
            for (let i = 0; i < keys.length; i++) {
                seq = legacyKeyMatch(seq, keys[i], secret).next;
            }
        },
        5,
        30
    );
    const keyAfter = benchSync(
        () => {
            let seq: string[] = [];
            for (let i = 0; i < keys.length; i++) {
                seq = advanceKeySequence(seq, keys[i], secret).next;
            }
        },
        5,
        30
    );
    formatStats(
        "Easter egg keydown matcher (5,000 keystrokes)",
        keyBefore,
        keyAfter,
        "Small array slice allocation per keystroke (eliminated JSON.stringify)"
    );
}

main();
