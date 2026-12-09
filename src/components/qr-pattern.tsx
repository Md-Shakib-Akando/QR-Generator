/** Decorative, deterministic QR-like pattern (not scannable). Uses currentColor. */
const N = 25;

function isFinder(x: number, y: number) {
  const corners: [number, number][] = [[0, 0], [N - 7, 0], [0, N - 7]];
  for (const [cx, cy] of corners) {
    const fx = x - cx, fy = y - cy;
    if (fx >= 0 && fx < 7 && fy >= 0 && fy < 7) {
      return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5);
    }
    if (fx >= -1 && fx <= 7 && fy >= -1 && fy <= 7) return false; // quiet ring
  }
  return null;
}

const CELLS: [number, number][] = [];
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const f = isFinder(x, y);
    const on = f ?? (x === 6 || y === 6 ? (x + y) % 2 === 0 : (x * 13 + y * 7 + ((x * y) % 11)) % 5 < 2);
    if (on) CELLS.push([x, y]);
  }
}

export function QrPattern({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className={className} shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d={CELLS.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("")} />
    </svg>
  );
}
