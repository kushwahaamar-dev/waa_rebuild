import test from "node:test";
import assert from "node:assert/strict";

import {
    BoundedTtlCache,
    MEMBERSHIP_TOKEN_IDS,
    buildMembershipRpcBatch,
    encodeBalanceOfCalldata,
    isValidEthAddress,
    parseHexBalance,
    resolveMembershipFromBatch,
} from "../src/lib/membership.ts";
import { extractPoapImageUrl, parsePoapEventId } from "../src/lib/poap.ts";
import { findParticleConnections } from "../src/lib/particleGrid.ts";
import {
    advanceKeySequence,
    computeWheelTargetRotation,
    getSliceAtPointer,
    lerpHexColor,
} from "../src/lib/easterEgg.ts";
import {
    addItemToCart,
    calculateTotalItems,
    calculateTotalPrice,
    removeItemFromCart,
    updateCartItemQuantity,
} from "../src/store/cartStore.ts";
import { formatPrice, getProductsByCategory, products } from "../src/data/products.ts";
import { getEventsByYear, getTotalCollectors, getYears, poapEvents } from "../src/data/poap-events.ts";

// Deterministic PRNG for reproducible property-based testing
function makeRng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function randInt(rng, min, max) {
    return min + Math.floor(rng() * (max - min + 1));
}

function randHex(rng, len) {
    const chars = "0123456789abcdefABCDEF";
    let out = "";
    for (let i = 0; i < len; i++) out += chars[Math.floor(rng() * chars.length)];
    return out;
}

// ============================================================================
// 1. Commit 1ee0c7f: "fix: wheel rotation now correctly lands orange at the pointer"
// ============================================================================
test("Property [1ee0c7f]: wheel rotation always lands exact target slice under top pointer", () => {
    const rng = makeRng(101);
    for (let trial = 0; trial < 300; trial++) {
        const sliceCount = randInt(rng, 2, 64);
        const targetIndex = randInt(rng, 0, sliceCount - 1);
        const fullSpins = randInt(rng, 1, 20);
        const rot = computeWheelTargetRotation(sliceCount, targetIndex, fullSpins);
        assert.equal(
            getSliceAtPointer(rot, sliceCount),
            targetIndex,
            `Failed for sliceCount=${sliceCount}, targetIndex=${targetIndex}, fullSpins=${fullSpins}`
        );
    }
});

// ============================================================================
// 2. Commit 9eff93c: "fix easter egg: SIKE text appears first, then wheel turns blue"
// ============================================================================
test("Property [9eff93c]: lerpHexColor always outputs valid hex and respects endpoints & clamping", () => {
    const rng = makeRng(202);
    for (let trial = 0; trial < 300; trial++) {
        const a = `#${randHex(rng, 6).toLowerCase()}`;
        const b = `#${randHex(rng, 6).toLowerCase()}`;
        const t = rng() * 2 - 0.5; // [-0.5, 1.5] tests clamping
        const result = lerpHexColor(a, b, t);
        assert.match(result, /^#[0-9a-f]{6}$/);
        assert.equal(lerpHexColor(a, b, 0), a);
        assert.equal(lerpHexColor(a, b, -5), a);
        assert.equal(lerpHexColor(a, b, 1), b);
        assert.equal(lerpHexColor(a, b, 5), b);
    }
});

// ============================================================================
// 3. Commit e82f480: "fix: Prevent crash in Konami listener by checking for undefined keys"
// ============================================================================
test("Property [e82f480]: advanceKeySequence never crashes on undefined/null/empty keys and matches exact suffix", () => {
    const rng = makeRng(303);
    const secrets = [
        ["l", "v", "l", "u", "p"],
        ["c", "o", "l", "o", "r", "i", "s", "b", "l", "u", "e"],
        ["b", "u", "l", "l", "i", "s", "h"],
    ];
    const alphabet = [undefined, null, "", "a", "b", "L", "V", "u", "P", "Enter", "Escape", "🚀"];

    for (const secret of secrets) {
        let seq = [];
        for (let step = 0; step < 300; step++) {
            const key = alphabet[randInt(rng, 0, alphabet.length - 1)];
            const res = advanceKeySequence(seq, key, secret);
            assert.ok(res.next.length <= secret.length);
            seq = res.next;
        }

        // Feeding any prefix followed by mixed-case secret must match on the final key
        let prefix = [];
        const noiseLen = randInt(rng, 0, 20);
        for (let i = 0; i < noiseLen; i++) {
            prefix = advanceKeySequence(prefix, "z", secret).next;
        }
        let lastMatched = false;
        for (let i = 0; i < secret.length; i++) {
            const ch = rng() > 0.5 ? secret[i].toUpperCase() : secret[i];
            const res = advanceKeySequence(prefix, ch, secret);
            prefix = res.next;
            lastMatched = res.matched;
        }
        assert.equal(lastMatched, true);
    }
});

// ============================================================================
// 4. Commits 08509c2, 58ab817, 536be72: WAA Membership NFT check & Token ID 2 priority
// ============================================================================
test("Property [08509c2/58ab817/536be72]: ABI balanceOf encoding & Eth address validation", () => {
    const rng = makeRng(404);
    for (let trial = 0; trial < 200; trial++) {
        const addr = `0x${randHex(rng, 40)}`;
        const tokenId = BigInt(randInt(rng, 0, 1_000_000));
        assert.equal(isValidEthAddress(addr), true);

        const data = encodeBalanceOfCalldata(addr, tokenId);
        assert.equal(data.length, 2 + 8 + 64 + 64);
        assert.ok(data.startsWith("0x00fdd58e"));
        assert.equal(data.slice(10, 74), addr.slice(2).toLowerCase().padStart(64, "0"));
        assert.equal(BigInt("0x" + data.slice(74)), tokenId);
    }

    // Invalid addresses must be rejected
    for (const bad of ["", "0x", "0x1234", "not-an-address", `0x${"g".repeat(40)}`, `0x${"a".repeat(41)}`, 123, null]) {
        assert.equal(isValidEthAddress(bad), false);
    }
});

test("Property [08509c2/536be72]: Token ID 2 takes priority over Token ID 1, handles uint256 & out-of-order batch", () => {
    const rng = makeRng(505);
    const addr = "0x9b931844FbaA55Bd8E709909468DA0aD2be26052";

    for (let trial = 0; trial < 250; trial++) {
        const bal2 = BigInt(randInt(rng, 0, 5));
        const bal1 = BigInt(randInt(rng, 0, 5));
        const res2 = { id: 1, result: "0x" + bal2.toString(16).padStart(64, "0") };
        const res1 = { id: 2, result: "0x" + bal1.toString(16).padStart(64, "0") };
        // Randomly shuffle RPC batch response order
        const responses = rng() > 0.5 ? [res2, res1] : [res1, res2];

        const out = resolveMembershipFromBatch(addr, responses, MEMBERSHIP_TOKEN_IDS);
        if (bal2 > 0n) {
            assert.equal(out.isMember, true);
            assert.equal(out.tokenId, 2);
            assert.equal(out.balance, Number(bal2));
        } else if (bal1 > 0n) {
            assert.equal(out.isMember, true);
            assert.equal(out.tokenId, 1);
            assert.equal(out.balance, Number(bal1));
        } else {
            assert.equal(out.isMember, false);
        }
    }

    // Huge uint256 (> MAX_SAFE_INTEGER) never overflows to NaN or false negative
    const hugeHex = "0x" + "f".repeat(64);
    assert.equal(parseHexBalance(hugeHex), (1n << 256n) - 1n);
    const hugeOut = resolveMembershipFromBatch(addr, [{ id: 1, result: hugeHex }, { id: 2, result: "0x0" }]);
    assert.equal(hugeOut.isMember, true);
    assert.equal(hugeOut.balance, Number.MAX_SAFE_INTEGER);

    // Batch builder emits 1 call per token ID with unique sequential IDs
    const batch = buildMembershipRpcBatch(addr);
    assert.equal(batch.length, MEMBERSHIP_TOKEN_IDS.length);
    assert.deepEqual(batch.map((c) => c.id), [1, 2]);
});

test("Property [membership cache]: BoundedTtlCache enforces maxEntries and TTL expiration", () => {
    const rng = makeRng(606);
    const maxEntries = 10;
    const ttlMs = 1000;
    const cache = new BoundedTtlCache(maxEntries, ttlMs);

    let now = 10_000;
    for (let i = 0; i < 200; i++) {
        const key = `k${randInt(rng, 0, 25)}`;
        cache.set(key, i, now);
        assert.ok(cache.size <= maxEntries);
        assert.equal(cache.get(key, now + ttlMs - 1), i);
        assert.equal(cache.get(key, now + ttlMs), undefined);
        now += randInt(rng, 1, 50);
    }
});

// ============================================================================
// 5. Commit 22f78fb + cart invariants: immutable cart math & invalid quantity guards
// ============================================================================
test("Property [22f78fb]: Cart operations are immutable, keep totals exact, and guard invalid quantities", () => {
    const rng = makeRng(707);
    let cart = [];

    for (let step = 0; step < 300; step++) {
        const product = products[randInt(rng, 0, products.length - 1)];
        const size = product.sizes ? product.sizes[randInt(rng, 0, product.sizes.length - 1)] : undefined;
        const snapshot = JSON.stringify(cart);
        const op = randInt(rng, 0, 3);

        let next;
        if (op === 0) {
            next = addItemToCart(cart, product, size);
        } else if (op === 1) {
            const qtyChoices = [-5, 0, 1, 2.9, 10, NaN, Infinity, -Infinity];
            const qty = qtyChoices[randInt(rng, 0, qtyChoices.length - 1)];
            next = updateCartItemQuantity(cart, product.id, qty, size);
        } else if (op === 2) {
            next = removeItemFromCart(cart, product.id, size);
        } else {
            next = addItemToCart(cart, product, size);
        }

        // Input cart was never mutated in place
        assert.equal(JSON.stringify(cart), snapshot);
        cart = next;

        // Every item has positive integer quantity and unique (product.id, size)
        const keys = new Set();
        let expectedItems = 0;
        let expectedPrice = 0;
        for (const item of cart) {
            const k = `${item.product.id}::${item.size ?? ""}`;
            assert.equal(keys.has(k), false, `Duplicate cart key: ${k}`);
            keys.add(k);
            assert.ok(Number.isInteger(item.quantity) && item.quantity > 0);
            expectedItems += item.quantity;
            expectedPrice += item.product.price * item.quantity;
        }
        assert.equal(calculateTotalItems(cart), expectedItems);
        assert.equal(calculateTotalPrice(cart), expectedPrice);
    }
});

// ============================================================================
// 6. ParticleNetwork spatial grid oracle equivalence
// ============================================================================
test("Property [ParticleNetwork]: findParticleConnections matches brute-force oracle with zero self/duplicate pairs", () => {
    const rng = makeRng(808);
    for (const n of [0, 1, 15, 80, 220]) {
        const particles = Array.from({ length: n }, () => ({
            x: rng() * 1200 - 200,
            y: rng() * 900 - 100,
        }));
        const maxDist = 150;

        const actual = new Map();
        const count = findParticleConnections(particles, maxDist, (i, j, d) => {
            assert.ok(i < j, `Expected i < j, got (${i}, ${j})`);
            const key = `${i}:${j}`;
            assert.equal(actual.has(key), false, `Duplicate edge ${key}`);
            actual.set(key, d);
        });
        assert.equal(count, actual.size);

        // Brute-force oracle
        const expected = new Map();
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const d = Math.hypot(dx, dy);
                if (d < maxDist) expected.set(`${i}:${j}`, d);
            }
        }

        assert.equal(actual.size, expected.size, `Edge count mismatch for N=${n}`);
        for (const [key, expDist] of expected) {
            assert.ok(actual.has(key), `Missing edge ${key} for N=${n}`);
            assert.ok(Math.abs(actual.get(key) - expDist) < 1e-9);
        }
    }
});

// ============================================================================
// 7. Commits 8bedb21 & 055e2e3 + POAP/Product data integrity
// ============================================================================
test("Property [POAP API & data]: parsePoapEventId, extractPoapImageUrl, and dataset invariants", () => {
    const rng = makeRng(909);
    for (let i = 0; i < 200; i++) {
        const id = randInt(rng, 1, 9_999_999);
        assert.equal(parsePoapEventId(String(id)), id);
    }
    for (const bad of [null, undefined, "", "0", "-1", "12.3", "abc", "12abc", "NaN", "Infinity"]) {
        assert.equal(parsePoapEventId(bad), null);
    }

    // HTML extraction
    for (let i = 0; i < 100; i++) {
        const uuid = `${randHex(rng, 8)}-${randHex(rng, 4)}-${randHex(rng, 4)}`.toLowerCase();
        const ext = ["png", "gif", "webp"][i % 3];
        const url = `https://assets.poap.xyz/${uuid}.${ext}`;
        const html = `<html><body><img src="${url}" /></body></html>`;
        assert.equal(extractPoapImageUrl(html), url);
    }
    assert.equal(extractPoapImageUrl("<html><body>no assets here</body></html>"), null);

    // POAP dataset partition invariant
    const years = getYears();
    const partitioned = years.flatMap((y) => getEventsByYear(y));
    assert.equal(partitioned.length, poapEvents.length);
    assert.equal(new Set(poapEvents.map((e) => e.id)).size, poapEvents.length);
    assert.equal(
        getTotalCollectors(),
        poapEvents.reduce((acc, e) => acc + e.collectors, 0)
    );

    // Products dataset & price formatting
    assert.equal(new Set(products.map((p) => p.id)).size, products.length);
    const allByCat = ["apparel", "accessories", "stickers", "bundle"].flatMap((c) => getProductsByCategory(c));
    assert.equal(allByCat.length, products.length);
    for (let i = 0; i < 100; i++) {
        const cents = randInt(rng, 0, 100_000);
        assert.match(formatPrice(cents), /^\$\d+\.\d{2}$/);
    }
});
