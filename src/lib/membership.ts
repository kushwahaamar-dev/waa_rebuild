export const WAA_MEMBERSHIP_CONTRACT = "0x9b931844FbaA55Bd8E709909468DA0aD2be26052" as const;

const ZERO = BigInt(0);
const ONE = BigInt(1);
const MAX_UINT256 = (ONE << BigInt(256)) - ONE;

// Token ID 2 is the primary WAA Membership token; Token ID 1 is fallback.
export const MEMBERSHIP_TOKEN_IDS: readonly bigint[] = [BigInt(2), BigInt(1)];

export const BASE_RPC_URL = "https://mainnet.base.org";

const ETH_ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
const BALANCE_OF_SELECTOR = "0x00fdd58e";

export function isValidEthAddress(value: unknown): value is string {
    return typeof value === "string" && ETH_ADDRESS_RE.test(value);
}

export function normalizeEthAddress(address: string): string {
    return address.toLowerCase();
}

export function encodeBalanceOfCalldata(address: string, tokenId: bigint): string {
    if (!isValidEthAddress(address)) {
        throw new Error("Invalid Ethereum address");
    }
    if (tokenId < ZERO || tokenId > MAX_UINT256) {
        throw new Error("Token ID out of uint256 range");
    }
    const paddedAddress = address.slice(2).toLowerCase().padStart(64, "0");
    const paddedTokenId = tokenId.toString(16).padStart(64, "0");
    return `${BALANCE_OF_SELECTOR}${paddedAddress}${paddedTokenId}`;
}

export function parseHexBalance(hex: unknown): bigint {
    if (typeof hex !== "string" || !/^0x[0-9a-fA-F]+$/.test(hex)) {
        return ZERO;
    }
    return BigInt(hex);
}

export interface JsonRpcCall {
    jsonrpc: "2.0";
    id: number;
    method: "eth_call";
    params: [{ to: string; data: string }, "latest"];
}

export interface JsonRpcResult {
    id?: number;
    result?: string;
    error?: unknown;
}

export interface MembershipCheckResult {
    isMember: boolean;
    balance?: number;
    tokenId?: number;
    address: string;
}

export function buildMembershipRpcBatch(
    address: string,
    tokenIds: readonly bigint[] = MEMBERSHIP_TOKEN_IDS,
    contract: string = WAA_MEMBERSHIP_CONTRACT
): JsonRpcCall[] {
    return tokenIds.map((tokenId, idx) => ({
        jsonrpc: "2.0",
        id: idx + 1,
        method: "eth_call",
        params: [
            {
                to: contract,
                data: encodeBalanceOfCalldata(address, tokenId),
            },
            "latest",
        ],
    }));
}

export function resolveMembershipFromBatch(
    address: string,
    responses: readonly JsonRpcResult[],
    tokenIds: readonly bigint[] = MEMBERSHIP_TOKEN_IDS
): MembershipCheckResult {
    const byId = new Map<number, JsonRpcResult>();
    for (let i = 0; i < responses.length; i++) {
        const res = responses[i];
        const id = typeof res.id === "number" ? res.id : i + 1;
        byId.set(id, res);
    }

    for (let i = 0; i < tokenIds.length; i++) {
        const res = byId.get(i + 1);
        const balance = parseHexBalance(res?.result);
        if (balance > ZERO) {
            return {
                isMember: true,
                balance: balance > BigInt(Number.MAX_SAFE_INTEGER)
                    ? Number.MAX_SAFE_INTEGER
                    : Number(balance),
                tokenId: Number(tokenIds[i]),
                address,
            };
        }
    }

    return { isMember: false, address };
}

interface CacheEntry<T> {
    value: T;
    expiresAt: number;
}

export class BoundedTtlCache<K, V> {
    private readonly store = new Map<K, CacheEntry<V>>();
    private readonly maxEntries: number;
    private readonly ttlMs: number;

    constructor(maxEntries: number, ttlMs: number) {
        this.maxEntries = maxEntries;
        this.ttlMs = ttlMs;
    }

    get(key: K, now: number = Date.now()): V | undefined {
        const entry = this.store.get(key);
        if (!entry) return undefined;
        if (now >= entry.expiresAt) {
            this.store.delete(key);
            return undefined;
        }
        // Refresh LRU order
        this.store.delete(key);
        this.store.set(key, entry);
        return entry.value;
    }

    set(key: K, value: V, now: number = Date.now()): void {
        if (this.store.has(key)) {
            this.store.delete(key);
        } else if (this.store.size >= this.maxEntries) {
            const oldestKey = this.store.keys().next().value;
            if (oldestKey !== undefined) {
                this.store.delete(oldestKey);
            }
        }
        this.store.set(key, { value, expiresAt: now + this.ttlMs });
    }

    get size(): number {
        return this.store.size;
    }

    clear(): void {
        this.store.clear();
    }
}
