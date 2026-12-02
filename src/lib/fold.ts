export type Cell = { x: number; y: number };

const key = (c: Cell) => `${c.x},${c.y}`;

function isAdjacent(a: Cell, b: Cell) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
}

export function isValidPath(path: Cell[]) {
  const seen = new Set<string>();
  for (let i = 0; i < path.length; i++) {
    const c = path[i]!;
    if (seen.has(key(c))) return false;
    seen.add(key(c));
    const prev = path[i - 1];
    if (prev && !isAdjacent(prev, c)) return false;
  }
  return true;
}

export function energy(seq: string, path: Cell[]) {
  const pos = new Map<string, number>();
  path.forEach((c, i) => pos.set(key(c), i));
  let e = 0;
  path.forEach((c, i) => {
    if (seq[i] !== "H") return;
    for (const d of [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
    ]) {
      const j = pos.get(key({ x: c.x + d.x, y: c.y + d.y }));
      if (j !== undefined && seq[j] === "H" && Math.abs(i - j) > 1) e -= 1;
    }
  });
  return e;
}

export function canPlace(path: Cell[], next: Cell) {
  const last = path[path.length - 1];
  if (!last) return true;
  return isAdjacent(last, next) && !path.some((c) => c.x === next.x && c.y === next.y);
}
