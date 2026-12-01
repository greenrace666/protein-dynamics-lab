/** 2D HP lattice protein-folding rules (H = water-hating, P = water-loving). */
export type Cell = { x: number; y: number };

export const LEVELS = [
  { name: "Warm-up", seq: "HPHPPHHPH", best: -2 },
  { name: "Hairpin", seq: "HHPPHPPHHPH", best: -4 },
  { name: "Mini core", seq: "PHPPHPHHHPHHP", best: -5 },
  { name: "Enzyme-ish", seq: "HPHPPHHPHPPHPH", best: -6 },
] as const;

export const key = (c: Cell) => `${c.x},${c.y}`;

export function isAdjacent(a: Cell, b: Cell) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
}

/** True when the path is a self-avoiding walk on the lattice. */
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

/** Energy = −1 for each pair of H residues that touch on the grid but are not chain neighbours. */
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

/** H–H contacts as pairs of residue indices, for drawing. */
export function contacts(seq: string, path: Cell[]) {
  const pos = new Map<string, number>();
  path.forEach((c, i) => pos.set(key(c), i));
  const out: [number, number][] = [];
  path.forEach((c, i) => {
    if (seq[i] !== "H") return;
    for (const d of [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
    ]) {
      const j = pos.get(key({ x: c.x + d.x, y: c.y + d.y }));
      if (j !== undefined && seq[j] === "H" && Math.abs(i - j) > 1) out.push([i, j]);
    }
  });
  return out;
}

export function canPlace(path: Cell[], next: Cell) {
  const last = path[path.length - 1];
  if (!last) return true;
  return isAdjacent(last, next) && !path.some((c) => c.x === next.x && c.y === next.y);
}

/** Number of free neighbours of the chain end; 0 before the chain is complete means a dead end. */
export function freeNeighbours(path: Cell[], size: number) {
  const last = path[path.length - 1];
  if (!last) return 4;
  return [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ]
    .map((d) => ({ x: last.x + d.x, y: last.y + d.y }))
    .filter((c) => c.x >= 0 && c.y >= 0 && c.x < size && c.y < size && canPlace(path, c)).length;
}
