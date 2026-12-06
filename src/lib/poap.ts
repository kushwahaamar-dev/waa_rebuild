const POSITIVE_INT_RE = /^[1-9]\d*$/;
const PRIMARY_POAP_ASSET_RE = /https:\/\/assets\.poap\.xyz\/[a-f0-9-]+\.(?:gif|png|webp)/i;
const FALLBACK_POAP_ASSET_RE = /https:\/\/assets\.poap\.xyz\/[^"'\s<>\\]+\.(?:gif|png|webp)/i;

export function parsePoapEventId(raw: string | null | undefined): number | null {
    if (!raw || !POSITIVE_INT_RE.test(raw)) {
        return null;
    }
    const id = Number(raw);
    if (!Number.isSafeInteger(id) || id <= 0) {
        return null;
    }
    return id;
}

export function extractPoapImageUrl(html: string): string | null {
    const primary = PRIMARY_POAP_ASSET_RE.exec(html);
    if (primary) {
        return primary[0];
    }
    const fallback = FALLBACK_POAP_ASSET_RE.exec(html);
    if (fallback) {
        return fallback[0].replace(/\\"/g, "");
    }
    return null;
}
