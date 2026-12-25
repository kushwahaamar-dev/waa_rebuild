import { NextRequest, NextResponse } from "next/server";
import { isValidEthAddress, normalizeEthAddress } from "@/lib/membership";

const REDEMPTION_KEY_PREFIX = "waa:redemption:";

// The read client makes one attempt and gives up after 1.5 s, instead of
// waiting out the default retries (about 4.3 s of backoff) when the store is
// unreachable. The signal is a function so every request gets a fresh timer.
// POST keeps the default client: a timeout there could abort a write the
// server already applied.
const READ_TIMEOUT_MS = 1500;

async function getReadClient() {
    const { createClient } = await import("@vercel/kv");
    return createClient({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
        retry: { retries: 0 },
        signal: () => AbortSignal.timeout(READ_TIMEOUT_MS),
    });
}

// In-memory store for development (resets on restart)
const devRedemptions = new Set<string>();

// Check if wallet has already redeemed
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const rawAddress = searchParams.get("address");

    if (!rawAddress) {
        return NextResponse.json({ error: "Address required" }, { status: 400 });
    }

    if (!isValidEthAddress(rawAddress)) {
        return NextResponse.json({ error: "Invalid Ethereum address" }, { status: 400 });
    }

    const address = normalizeEthAddress(rawAddress);

    try {
        let hasRedeemed = false;

        if (process.env.KV_REST_API_URL) {
            const kv = await getReadClient();
            hasRedeemed = (await kv.exists(`${REDEMPTION_KEY_PREFIX}${address}`)) > 0;
        } else {
            hasRedeemed = devRedemptions.has(address);
        }

        return NextResponse.json({ hasRedeemed, address });
    } catch (error) {
        console.error("Error checking redemption:", error);
        return NextResponse.json({ hasRedeemed: false, address });
    }
}

// Mark wallet as redeemed (idempotent)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const rawAddress = body?.address;

        if (!rawAddress) {
            return NextResponse.json({ error: "Address required" }, { status: 400 });
        }

        if (!isValidEthAddress(rawAddress)) {
            return NextResponse.json({ error: "Invalid Ethereum address" }, { status: 400 });
        }

        const normalizedAddress = normalizeEthAddress(rawAddress);
        let alreadyRedeemed = false;

        if (process.env.KV_REST_API_URL) {
            const { kv } = await import("@vercel/kv");
            const key = `${REDEMPTION_KEY_PREFIX}${normalizedAddress}`;
            const created = await kv.set(
                key,
                {
                    redeemedAt: new Date().toISOString(),
                    address: normalizedAddress,
                },
                { nx: true }
            );
            alreadyRedeemed = created === null;
        } else {
            alreadyRedeemed = devRedemptions.has(normalizedAddress);
            devRedemptions.add(normalizedAddress);
        }

        return NextResponse.json({
            success: true,
            alreadyRedeemed,
            address: normalizedAddress,
        });
    } catch (error) {
        console.error("Error marking redemption:", error);
        return NextResponse.json({ error: "Failed to mark redemption" }, { status: 500 });
    }
}
