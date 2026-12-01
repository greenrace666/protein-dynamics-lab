import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Loader2, RotateCcw } from "lucide-react";

type Step = {
  id: string;
  label: string;
  residues: { chain: string; num: number }[];
  text: string;
  color: { r: number; g: number; b: number };
};

export const TOUR: Step[] = [
  {
    id: "zn",
    label: "Zinc heart",
    residues: [
      { chain: "A", num: 301 },
      { chain: "A", num: 94 },
      { chain: "A", num: 96 },
      { chain: "A", num: 119 },
    ],
    color: { r: 255, g: 176, b: 32 },
    text: "A Zn²⁺ ion held by three histidines (94, 96, 119) activates a water molecule to attack CO₂. Its coordination fluctuations trigger the slow proton-transfer step.",
  },
  {
    id: "his64",
    label: "Proton shuttle",
    residues: [{ chain: "A", num: 64 }],
    color: { r: 255, g: 80, b: 110 },
    text: "His-64 flips between ‘in’ and ‘out’ to ferry protons away from the active site — the rate-limiting step we sample with transition path sampling.",
  },
  {
    id: "gate",
    label: "Gatekeepers",
    residues: [
      { chain: "A", num: 199 },
      { chain: "A", num: 200 },
      { chain: "A", num: 106 },
    ],
    color: { r: 40, g: 200, b: 190 },
    text: "Thr-199/Thr-200 and Glu-106 form a hydrogen-bond network that orients the zinc-bound water. In CA IX, the glycan chain can reach Glu-106 via H-bonds.",
  },
];

declare global {
  interface Window {
    PDBeMolstarPlugin?: new () => PdbePlugin;
  }
}
type PdbePlugin = {
  render: (el: HTMLElement, o: Record<string, unknown>) => Promise<void> | void;
  events: { loadComplete: { subscribe: (f: (ok: boolean) => void) => void } };
  visual: {
    select: (o: Record<string, unknown>) => Promise<void>;
    clearSelection: () => Promise<void>;
    reset: (o: Record<string, unknown>) => Promise<void>;
  };
  /** Underlying Molstar plugin instance (present in pdbe-molstar 3.x). */
  plugin?: {
    canvas3d?: {
      setProps: (props: {
        cameraClipping?: { far?: boolean; minNear?: number; radius?: number };
      }) => void;
    } | null;
  } | null;
};

// Molstar clips geometry with near/far planes that follow the camera. When the
// camera zooms tightly onto a small selection, `camera.radius` shrinks and the
// far plane (cameraDistance + radius, with clipFar) pulls inside the scene,
// hiding most of the structure; `minNear` (default 5) also cuts close geometry.
// Relax both so nothing is clipped.
export const REDUCED_CLIPPING = { far: false, minNear: 1 };
export function reduceClipping(p: PdbePlugin) {
  p.plugin?.canvas3d?.setProps({ cameraClipping: REDUCED_CLIPPING });
}

const JS = "https://cdn.jsdelivr.net/npm/pdbe-molstar@3.3.0/build/pdbe-molstar-plugin.js";
const CSS = "https://cdn.jsdelivr.net/npm/pdbe-molstar@3.3.0/build/pdbe-molstar.css";

function load() {
  if (window.PDBeMolstarPlugin) return Promise.resolve();
  if (!document.querySelector(`link[href="${CSS}"]`)) {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = CSS;
    document.head.appendChild(l);
  }
  return new Promise<void>((res, rej) => {
    const ex = document.querySelector<HTMLScriptElement>(`script[src="${JS}"]`);
    if (ex) {
      ex.addEventListener("load", () => res());
      return;
    }
    const s = document.createElement("script");
    s.src = JS;
    s.async = true;
    s.onload = () => res();
    s.onerror = () => rej(new Error("load"));
    document.body.appendChild(s);
  });
}

export function MolstarViewer({ pdb = "6fe2", tour = TOUR }: { pdb?: string; tour?: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const plugin = useRef<PdbePlugin | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [active, setActive] = useState<string>(tour[0]?.id ?? "");
  const wrap = useRef<HTMLDivElement>(null);

  const focus = async (step: Step) => {
    setActive(step.id);
    const p = plugin.current;
    if (!p) return;
    await p.visual.clearSelection();
    await p.visual.select({
      data: step.residues.map((r, k) => ({
        auth_asym_id: r.chain,
        auth_residue_number: r.num,
        color: step.color,
        sideChain: true,
        representation: "ball-and-stick",
        focus: k === 0,
      })),
      nonSelectedColor: { r: 190, g: 200, b: 210 },
    });
    // `focus` re-frames the camera on the selection; keep clipping relaxed.
    reduceClipping(p);
  };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          setState((s) => (s === "idle" ? "loading" : s));
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (state !== "loading" || !ref.current || !window) return;
    let cancelled = false;
    load()
      .then(() => {
        if (cancelled || !ref.current || !window.PDBeMolstarPlugin) return;
        const p = new window.PDBeMolstarPlugin();
        plugin.current = p;
        const dark = document.documentElement.classList.contains("dark");
        p.events.loadComplete.subscribe(() => {
          setState("ready");
          reduceClipping(p);
          const first = tour[0];
          if (first) void focus(first);
        });
        void p.render(ref.current, {
          moleculeId: pdb,
          hideControls: true,
          hideCanvasControls: ["expand", "selection", "animation", "controlToggle", "controlInfo"],
          bgColor: dark ? { r: 20, g: 26, b: 42 } : { r: 250, g: 247, b: 240 },
          sequencePanel: false,
          landscape: true,
          reactive: true,
          lighting: "plastic",
          visualStyle: "cartoon",
          alphafoldView: false,
          pdbeLink: false,
          subscribeEvents: false,
        });
      })
      .catch(() => setState("error"));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, pdb]);

  const step = tour.find((t) => t.id === active) ?? tour[0];
  return (
    <div ref={wrap} className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div
        className="glass relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/10]"
        data-lenis-prevent
      >
        <div ref={ref} className="absolute inset-0" />
        {state !== "ready" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            {state === "error" ? (
              <p>
                3D viewer could not load.{" "}
                <a
                  className="underline"
                  href={`https://www.rcsb.org/3d-view/${pdb}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open on RCSB
                </a>
              </p>
            ) : (
              <>
                <Loader2 className="size-6 animate-spin" />
                <p className="text-sm">Folding PDB {pdb.toUpperCase()} into view…</p>
              </>
            )}
          </div>
        ) : null}
        {step ? (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 10, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            className="pointer-events-none absolute left-3 top-3 max-w-[70%] rounded-2xl rounded-tl-none border-2 border-foreground bg-accent px-3 py-2 font-display text-sm font-semibold text-accent-foreground shadow-[3px_3px_0_0_var(--foreground)]"
          >
            {step.label}
          </motion.div>
        ) : null}
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur">
          PDB 6FE2 · human carbonic anhydrase IX · dashed lines = H-bonds
        </div>
        <button
          type="button"
          onClick={() => void plugin.current?.visual.reset({ camera: true })}
          className="absolute right-3 top-3 rounded-full bg-background/80 p-2 backdrop-blur"
          aria-label="Reset view"
        >
          <RotateCcw className="size-4" />
        </button>
      </div>
      <ol className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {tour.map((t, k) => (
          <li key={t.id} className="min-w-[78%] sm:min-w-[45%] lg:min-w-0">
            <button
              type="button"
              onClick={() => void focus(t)}
              aria-pressed={active === t.id}
              className={`glass h-full w-full rounded-3xl p-4 text-left transition hover:-translate-y-0.5 ${active === t.id ? "ring-2 ring-primary" : ""}`}
            >
              <div className="flex items-center gap-2 font-display font-bold">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {k + 1}
                </span>
                {t.label}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
