export interface ParticlePoint {
    x: number;
    y: number;
}

export type ConnectionVisitor = (i: number, j: number, distance: number) => void;

const SPATIAL_GRID_THRESHOLD = 160;

/**
 * Neighbor search for 2D particle networks.
 * Visits every unordered pair (i < j) with Euclidean distance < maxDistance
 * exactly once, avoiding self-pairs and unnecessary Math.sqrt calls.
 * Uses a zero-allocation distSq scan for small N and a spatial hash grid for larger N.
 */
export function findParticleConnections(
    particles: readonly ParticlePoint[],
    maxDistance: number,
    onConnection: ConnectionVisitor
): number {
    const count = particles.length;
    if (count < 2 || maxDistance <= 0) return 0;

    const maxDistSq = maxDistance * maxDistance;
    let connections = 0;

    if (count <= SPATIAL_GRID_THRESHOLD) {
        for (let i = 0; i < count; i++) {
            const pi = particles[i];
            const px = pi.x;
            const py = pi.y;
            for (let j = i + 1; j < count; j++) {
                const pj = particles[j];
                const dx = px - pj.x;
                const dy = py - pj.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < maxDistSq) {
                    onConnection(i, j, Math.sqrt(distSq));
                    connections++;
                }
            }
        }
        return connections;
    }

    const invCell = 1 / maxDistance;
    const buckets = new Map<number, number[]>();
    const cellKey = (cx: number, cy: number) => ((cx + 32768) << 16) | ((cy + 32768) & 0xffff);

    for (let i = 0; i < count; i++) {
        const p = particles[i];
        const key = cellKey(Math.floor(p.x * invCell), Math.floor(p.y * invCell));
        let bucket = buckets.get(key);
        if (!bucket) {
            bucket = [];
            buckets.set(key, bucket);
        }
        bucket.push(i);
    }

    const neighborOffsets: readonly [number, number][] = [
        [1, 0],
        [-1, 1],
        [0, 1],
        [1, 1],
    ];

    for (const [key, bucket] of buckets) {
        const cx = (key >> 16) - 32768;
        const cy = (key & 0xffff) - 32768;
        const len = bucket.length;

        for (let a = 0; a < len; a++) {
            const i = bucket[a];
            const pi = particles[i];
            for (let b = a + 1; b < len; b++) {
                const j = bucket[b];
                const pj = particles[j];
                const dx = pi.x - pj.x;
                const dy = pi.y - pj.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < maxDistSq) {
                    onConnection(i < j ? i : j, i < j ? j : i, Math.sqrt(distSq));
                    connections++;
                }
            }
        }

        for (let n = 0; n < neighborOffsets.length; n++) {
            const [ox, oy] = neighborOffsets[n];
            const neighbor = buckets.get(cellKey(cx + ox, cy + oy));
            if (!neighbor) continue;
            const nLen = neighbor.length;
            for (let a = 0; a < len; a++) {
                const i = bucket[a];
                const pi = particles[i];
                for (let b = 0; b < nLen; b++) {
                    const j = neighbor[b];
                    const pj = particles[j];
                    const dx = pi.x - pj.x;
                    const dy = pi.y - pj.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < maxDistSq) {
                        onConnection(i < j ? i : j, i < j ? j : i, Math.sqrt(distSq));
                        connections++;
                    }
                }
            }
        }
    }

    return connections;
}
