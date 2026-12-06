/**
 * Pure helpers for Easter Egg key sequences and wheel rotation math.
 */

export function advanceKeySequence(
    prev: readonly string[],
    key: string | undefined | null,
    secretCode: readonly string[]
): { next: string[]; matched: boolean } {
    if (!key || secretCode.length === 0) {
        return { next: prev.slice(), matched: false };
    }

    const normalized = key.toLowerCase();
    const maxLen = secretCode.length;
    const next = prev.length >= maxLen
        ? [...prev.slice(prev.length - maxLen + 1), normalized]
        : [...prev, normalized];

    if (next.length !== maxLen) {
        return { next, matched: false };
    }

    for (let i = 0; i < maxLen; i++) {
        if (next[i] !== secretCode[i]) {
            return { next, matched: false };
        }
    }

    return { next, matched: true };
}

/**
 * Computes wheel rotation (in radians) so that the center of `targetIndex`
 * lands directly under the top pointer (canvas angle -π/2) after `fullSpins`.
 */
export function computeWheelTargetRotation(
    sliceCount: number,
    targetIndex: number,
    fullSpins: number = 6
): number {
    if (sliceCount <= 0 || targetIndex < 0 || targetIndex >= sliceCount) {
        throw new Error("Invalid wheel slice configuration");
    }
    const sliceAngle = (2 * Math.PI) / sliceCount;
    const targetSliceCenter = targetIndex * sliceAngle + sliceAngle / 2;
    return fullSpins * 2 * Math.PI - targetSliceCenter - Math.PI / 2;
}

/**
 * Given a wheel rotation (in radians) and slice count, returns the index of the
 * slice currently underneath the top pointer (canvas angle -π/2).
 */
export function getSliceAtPointer(rotation: number, sliceCount: number): number {
    const twoPi = 2 * Math.PI;
    const sliceAngle = twoPi / sliceCount;
    // A wheel point at local angle θ appears at world angle θ + rotation.
    // The pointer is at world angle -π/2, so local angle = (-π/2 - rotation) mod 2π.
    const localAngle = (((-Math.PI / 2 - rotation) % twoPi) + twoPi) % twoPi;
    return Math.floor(localAngle / sliceAngle) % sliceCount;
}

export function lerpHexColor(a: string, b: string, t: number): string {
    const clamped = Math.max(0, Math.min(1, t));
    const r1 = parseInt(a.slice(1, 3), 16);
    const g1 = parseInt(a.slice(3, 5), 16);
    const b1 = parseInt(a.slice(5, 7), 16);
    const r2 = parseInt(b.slice(1, 3), 16);
    const g2 = parseInt(b.slice(3, 5), 16);
    const b2 = parseInt(b.slice(5, 7), 16);
    const r = Math.round(r1 + (r2 - r1) * clamped);
    const g = Math.round(g1 + (g2 - g1) * clamped);
    const bl = Math.round(b1 + (b2 - b1) * clamped);
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bl.toString(16).padStart(2, "0")}`;
}
