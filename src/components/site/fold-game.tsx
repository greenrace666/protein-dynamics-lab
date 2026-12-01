import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Undo2, RotateCcw, Trophy } from "lucide-react";
import { LEVELS, canPlace, contacts, energy, freeNeighbours, type Cell } from "@/lib/fold";
import { Button } from "@/components/ui/button";

const SIZE = 9,
  C = 40;

export function FoldGame() {
  const [lvl, setLvl] = useState(0);
  const level = LEVELS[lvl] ?? LEVELS[0];
  const start: Cell = { x: 4, y: 4 };
  const [path, setPath] = useState<Cell[]>([start]);
  const seq = level.seq;
  const done = path.length === seq.length;
  const e = energy(seq, path);
  const links = useMemo(() => contacts(seq, path), [seq, path]);
  const stuck = !done && freeNeighbours(path, SIZE) === 0;

  const place = (c: Cell) => {
    if (!done && canPlace(path, c)) setPath((p) => [...p, c]);
  };
  const choose = (k: number) => {
    setLvl(k);
    setPath([start]);
  };
  const last = path[path.length - 1];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="glass rounded-[2rem] p-3 sm:p-5">
        <svg
          viewBox={`0 0 ${SIZE * C} ${SIZE * C}`}
          className="mx-auto block w-full max-w-[520px] touch-manipulation"
          role="application"
          aria-label="Folding grid"
        >
          {Array.from({ length: SIZE * SIZE }, (_, k) => {
            const cell = { x: k % SIZE, y: Math.floor(k / SIZE) };
            const ok = !done && canPlace(path, cell) && path.length > 0;
            return (
              <rect
                key={k}
                x={cell.x * C + 2}
                y={cell.y * C + 2}
                width={C - 4}
                height={C - 4}
                rx={10}
                className={
                  ok
                    ? "cursor-pointer fill-primary/20 stroke-primary"
                    : "fill-muted/50 stroke-transparent"
                }
                strokeDasharray="4 3"
                onClick={() => place(cell)}
              />
            );
          })}
          {links.map(([a, b]) => {
            const p = path[a]!,
              q = path[b]!;
            return (
              <line
                key={`${a}-${b}`}
                x1={p.x * C + C / 2}
                y1={p.y * C + C / 2}
                x2={q.x * C + C / 2}
                y2={q.y * C + C / 2}
                className="stroke-accent"
                strokeWidth={4}
                strokeDasharray="3 5"
                strokeLinecap="round"
              />
            );
          })}
          <polyline
            points={path.map((c) => `${c.x * C + C / 2},${c.y * C + C / 2}`).join(" ")}
            fill="none"
            className="stroke-foreground"
            strokeWidth={5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {path.map((c, i) => (
            <motion.g
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ originX: `${c.x * C + C / 2}px`, originY: `${c.y * C + C / 2}px` }}
            >
              <circle
                cx={c.x * C + C / 2}
                cy={c.y * C + C / 2}
                r={14}
                className={
                  seq[i] === "H"
                    ? "fill-pop stroke-foreground"
                    : "fill-background stroke-foreground"
                }
                strokeWidth={2.5}
              />
              <text
                x={c.x * C + C / 2}
                y={c.y * C + C / 2 + 4}
                textAnchor="middle"
                className="pointer-events-none fill-foreground font-mono text-[11px] font-bold"
              >
                {seq[i]}
              </text>
            </motion.g>
          ))}
          {last && !done ? (
            <circle
              cx={last.x * C + C / 2}
              cy={last.y * C + C / 2}
              r={18}
              fill="none"
              className="stroke-primary"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          ) : null}
        </svg>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p))}
          >
            <Undo2 className="size-4" /> Undo
          </Button>
          <Button variant="outline" onClick={() => setPath([start])}>
            <RotateCcw className="size-4" /> Restart
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        <div className="glass rounded-3xl p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Level</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {LEVELS.map((l, k) => (
              <button
                key={l.name}
                type="button"
                onClick={() => choose(k)}
                className={`rounded-2xl border px-3 py-2 text-left text-sm ${k === lvl ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                <span className="block font-semibold">{l.name}</span>
                <span className="font-mono text-[10px] opacity-80">{l.seq.length} beads</span>
              </button>
            ))}
          </div>
        </div>
        <div className="glass rounded-3xl p-5" aria-live="polite">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Energy
              </p>
              <p className="font-display text-5xl font-bold">{e}</p>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              Best known
              <br />
              <span className="font-display text-2xl font-bold text-foreground">{level.best}</span>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Placed {path.length} / {seq.length}
          </p>
          {done ? (
            <p className="mt-3 flex items-center gap-2 rounded-2xl bg-accent px-3 py-2 font-semibold text-accent-foreground">
              <Trophy className="size-4" />{" "}
              {e <= level.best
                ? "Perfect fold — you found the native state!"
                : `Folded! Can you reach ${level.best}?`}
            </p>
          ) : stuck ? (
            <p className="mt-3 rounded-2xl bg-pop px-3 py-2 text-sm font-semibold text-pop-foreground">
              Dead end! Undo a few beads.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
