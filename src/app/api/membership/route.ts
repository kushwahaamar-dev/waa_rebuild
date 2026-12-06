import { NextRequest, NextResponse } from "next/server";
import {
    BASE_RPC_URL,
    BoundedTtlCache,
    MEMBERSHIP_TOKEN_IDS,
    type JsonRpcResult,
    type MembershipCheckResult,
    buildMembershipRpcBatch,
    isValidEthAddress,
    normalizeEthAddress,
    resolveMembershipFromBatch,
} from "@/lib/membership";

const membershipCache = new BoundedTtlCache<string, MembershipCheckResult>(500, 60_000);
const inFlightChecks = new Map<string, Promise<MembershipCheckResult>>();

async function fetchMembershipFromRpc(address: string): Promise<MembershipCheckResult> {
    const batch = buildMembershipRpcBatch(address, MEMBERSHIP_TOKEN_IDS);
    const response = await fetch(BASE_RPC_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(batch),
    });

    if (!response.ok) {
        throw new Error(`Base RPC HTTP ${response.status}`);
    }

    const payload = await response.json();
    const results: JsonRpcResult[] = Array.isArray(payload) ? payload : [payload];
    return resolveMembershipFromBatch(address, results, MEMBERSHIP_TOKEN_IDS);
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get("address");

    if (!address) {
        return NextResponse.json({ error: "Address required" }, { status: 400 });
    }

    if (!isValidEthAddress(address)) {
        return NextResponse.json({ error: "Invalid Ethereum address" }, { status: 400 });
    }

    const cacheKey = normalizeEthAddress(address);
    const cached = membershipCache.get(cacheKey);
    if (cached) {
        return NextResponse.json({ ...cached, address });
    }

    try {
        let pending = inFlightChecks.get(cacheKey);
        if (!pending) {
            pending = fetchMembershipFromRpc(address)
                .then((result) => {
                    membershipCache.set(cacheKey, result);
                    return result;
                })
                .finally(() => {
                    inFlightChecks.delete(cacheKey);
                });
            inFlightChecks.set(cacheKey, pending);
        }

        const result = await pending;
        return NextResponse.json({ ...result, address });
    } catch (error) {
        console.error("Error checking membership:", error);
        return NextResponse.json({ error: "Failed to check membership" }, { status: 500 });
    }
}
