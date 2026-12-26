/**
 * Builds the site's mountain-ridge shape from real altitudes.
 * Everything is deterministic, so server and client output always match.
 */
export type RidgePoint = { x: number; y: number };

const jitter = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value) - 0.5;
};

/** Adds small rocky breaks between two points. */
function roughen(a: RidgePoint, b: RidgePoint, seed: number, roughness: number, steps = 5): RidgePoint[] {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / (steps + 1);
    return {
      x: a.x + (b.x - a.x) * t + jitter(seed + i) * 6,
      y: a.y + (b.y - a.y) * t + jitter(seed + i + 50) * roughness,
    };
  });
}

export function ridgePath(peaks: RidgePoint[], width: number, height: number, valley: number, roughness = 12) {
  const nodes: RidgePoint[] = [{ x: 0, y: valley - 4 }];
  peaks.forEach((peak, i) => {
    nodes.push(peak);
    const next = peaks[i + 1];
    nodes.push(
      next
        ? { x: (peak.x + next.x) / 2 + jitter(i + 9) * 24, y: valley + jitter(i + 3) * 12 }
        : { x: width, y: valley - 2 },
    );
  });
  const points = nodes.flatMap((node, i) =>
    i === 0 ? [node] : [...roughen(nodes[i - 1], node, i * 17, roughness), node],
  );
  const line = points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ");
  return `M 0 ${height} L ${line} L ${width} ${height} Z`;
}
