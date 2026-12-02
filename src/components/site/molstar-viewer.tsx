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
type Column<T> = { value: (row: number) => T };
type StructureData = {
  units: Array<{
    elements: ArrayLike<number>;
    model: {
      atomicHierarchy: {
        atoms: { auth_atom_id: Column<string>; auth_comp_id: Column<string> };
        residues: { auth_seq_id: Column<number> };
        chains: { auth_asym_id: Column<string> };
        residueAtomSegments: { index: ArrayLike<number> };
        chainAtomSegments: { index: ArrayLike<number> };
      };
    };
    conformation: { position: (element: number, out: number[]) => unknown };
  }>;
};
type RepCell = {
  transform?: { ref?: string };
  params?: { values?: { type?: { name?: string; params?: Record<string, unknown> } } };
  obj?: { data?: StructureData };
};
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
      camera?: {
        getSnapshot: () => {
          position: [number, number, number];
          target: [number, number, number];
          [key: string]: unknown;
        } | null;
        project: (out: number[], point: [number, number, number]) => number[];
      } | null;
      requestCameraReset?: (opts: { snapshot: unknown; durationMs?: number }) => void;
    } | null;
    managers?: {
      structure: {
        hierarchy: {
          current: {
            structures: Array<{ components: Array<{ cell?: RepCell }> }>;
          };
        };
      };
    };
  } | null;
};

type Rgb = { r: number; g: number; b: number };
type LabelSpec = { key: string; chain: string; num: number; color: Rgb };
type LabelPoint = LabelSpec & { text: string; x: number; y: number; z: number };

// One catalytic domain (chain A) is the subject; the other three chains stay in
// the frame as faint ghosts so the tetramer reads as context, not clutter.
const CHAIN = "A";
const GHOST_CHAINS = ["B", "C", "D"];
const METAL = { chain: CHAIN, num: 301 };
const chainUrl = (id: string) =>
  `https://www.ebi.ac.uk/pdbe/model-server/v1/${id.toLowerCase()}/atoms?encoding=mmcif`;

// Molstar clips geometry with near/far planes that follow the camera. When the
// camera zooms tightly onto a small selection, the far plane (cameraDistance +
// radius, with clipFar) pulls inside the scene and hides most of the structure;
// `minNear` (default 5) also cuts close geometry. Turn distance culling off and
// widen the clip slab (smaller `radius` => larger clip distance) so the whole
// chain stays visible, even when we dive into the active site.
export const CAMERA_CLIPPING = { far: false, minNear: 0.5, radius: 45 };
export function reduceClipping(p: PdbePlugin) {
  p.plugin?.canvas3d?.setProps({ cameraClipping: CAMERA_CLIPPING });
}

// Molstar frames a selection very tightly (minRadius 5 Å). A step focuses on a
// handful of atoms, so gently pull the camera back to keep the surrounding
// cartoon — and the residue labels — in frame.
export function zoomOut(p: PdbePlugin, factor = 2.3) {
  const canvas = p.plugin?.canvas3d;
  const camera = canvas?.camera;
  const snapshot = camera?.getSnapshot();
  if (!canvas?.requestCameraReset || !snapshot) return;
  const { position, target } = snapshot;
  const dx = position[0] - target[0];
  const dy = position[1] - target[1];
  const dz = position[2] - target[2];
  if (!dx && !dy && !dz) return;
  canvas.requestCameraReset({
    snapshot: {
      ...snapshot,
      position: [target[0] + dx * factor, target[1] + dy * factor, target[2] + dz * factor] as [
        number,
        number,
        number,
      ],
    },
    durationMs: 350,
  });
}

// Molstar's own label representation writes depth, so labels disappear behind
// the cartoon and stack on top of one another. We draw the callouts as HTML
// instead, projected from the atom positions, so they stay crisp and readable.
export function labelScreenOffsets(n: number): [number, number][] {
  const spread: [number, number][] = [
    [-74, -66],
    [74, -66],
    [-108, -110],
    [108, -110],
  ];
  if (n === 0) return [];
  if (n === 1) return [[0, -72]];
  return Array.from({ length: n }, (_, i) => spread[i % spread.length] ?? [0, -72]);
}

function resolveLabelPoints(p: PdbePlugin, specs: LabelSpec[]): LabelPoint[] {
  const components =
    p.plugin?.managers?.structure.hierarchy.current.structures[0]?.components ?? [];
  const points: LabelPoint[] = [];

  for (const spec of specs) {
    let resolved = false;
    for (const component of components) {
      if (resolved) break;
      for (const unit of component.cell?.obj?.data?.units ?? []) {
        const ah = unit.model.atomicHierarchy;
        let chosen = -1;
        let fallback = -1;
        let comp = "";
        for (let i = 0; i < unit.elements.length; i++) {
          const el = unit.elements[i];
          if (el === undefined) continue;
          const ri = ah.residueAtomSegments.index[el];
          const ci = ah.chainAtomSegments.index[el];
          if (ri === undefined || ci === undefined) continue;
          if (ah.residues.auth_seq_id.value(ri) !== spec.num) continue;
          if (ah.chains.auth_asym_id.value(ci) !== spec.chain) continue;
          fallback = el;
          comp = ah.atoms.auth_comp_id.value(el);
          if (ah.atoms.auth_atom_id.value(el) === "CA" || comp === "ZN") {
            chosen = el;
            break;
          }
        }
        const el = chosen >= 0 ? chosen : fallback;
        if (el < 0) continue;
        if (!comp) comp = ah.atoms.auth_comp_id.value(el);
        const pos = [0, 0, 0];
        unit.conformation.position(el, pos);
        points.push({
          ...spec,
          text: `${comp} ${spec.num}`,
          x: pos[0] ?? 0,
          y: pos[1] ?? 0,
          z: pos[2] ?? 0,
        });
        resolved = true;
        break;
      }
    }
  }
  return points;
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
  const [labels, setLabels] = useState<LabelPoint[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const zoomTimer = useRef<number | null>(null);
  const labelTimer = useRef<number | null>(null);
  const run = useRef(0);
  const inView = useRef(false);
  const labelNodes = useRef(new Map<string, HTMLDivElement>());
  const lineNodes = useRef(new Map<string, SVGLineElement>());
  const dotNodes = useRef(new Map<string, SVGCircleElement>());

  const focus = async (step: Step) => {
    setActive(step.id);
    const p = plugin.current;
    if (!p) return;
    const token = ++run.current;
    const dark = document.documentElement.classList.contains("dark");
    const metalGold = { r: 255, g: 196, b: 64 };

    // `focus` re-frames the camera on the first key residue; the other residues
    // are drawn as ball-and-stick so the active site reads clearly.
    const atoms: Record<string, unknown>[] = step.residues.map((r, k) => ({
      auth_asym_id: r.chain,
      auth_residue_number: r.num,
      color: step.color,
      sideChain: true,
      representation: "ball-and-stick",
      focus: k === 0,
    }));
    const metalInStep = step.residues.some((r) => r.chain === METAL.chain && r.num === METAL.num);
    if (!metalInStep) {
      atoms.push({
        auth_asym_id: METAL.chain,
        auth_residue_number: METAL.num,
        representation: "ball-and-stick",
        representationColor: metalGold,
      });
    }

    // Chain A keeps its own cartoon colours; the remaining chains are overpainted
    // a flat ghost tone, so the subject chain stands out without hiding the assembly.
    const ghostColor = dark ? { r: 34, g: 44, b: 58 } : { r: 240, g: 242, b: 238 };
    const ghosts = GHOST_CHAINS.map((chain) => ({
      auth_asym_id: chain,
      color: ghostColor,
    }));

    await p.visual.clearSelection();
    if (token !== run.current) return;
    await p.visual.select({
      data: [...ghosts, ...atoms],
    });
    if (token !== run.current) return;

    // Let the focus animation settle before easing the camera back a little.
    reduceClipping(p);
    if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    zoomTimer.current = window.setTimeout(() => zoomOut(p, 2.2), 850);

    // Callouts are drawn as HTML over the canvas, so they can never be hidden
    // behind the ribbon or pile up on one another.
    const labelSpecs: LabelSpec[] = [
      ...step.residues.map((r) => ({
        ...r,
        key: `${r.chain}:${r.num}`,
        color: step.color,
      })),
      ...(metalInStep ? [] : [{ key: `${METAL.chain}:${METAL.num}`, ...METAL, color: metalGold }]),
    ];
    // The structure hierarchy is still being built when loadComplete fires, so
    // resolve atom positions once the components exist (retrying briefly).
    const placeLabels = (attempt: number) => {
      if (token !== run.current) return;
      const points = resolveLabelPoints(p, labelSpecs);
      if (points.length > 0) {
        setLabels(points);
        return;
      }
      if (attempt < 40) {
        if (labelTimer.current) window.clearTimeout(labelTimer.current);
        labelTimer.current = window.setTimeout(() => placeLabels(attempt + 1), 150);
      }
    };
    placeLabels(0);
  };

  useEffect(() => {
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
      if (labelTimer.current) window.clearTimeout(labelTimer.current);
    };
  }, []);

  // Only tick projections while the viewer is on screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => (inView.current = e[0]?.isIntersecting ?? false), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Project each labelled residue to screen space every frame so the callouts
  // follow the structure while it is rotated or zoomed.
  useEffect(() => {
    if (state !== "ready") return;
    let raf = 0;
    const out = [0, 0, 0, 0];
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView.current) return;
      const el = ref.current;
      const camera = plugin.current?.plugin?.canvas3d?.camera;
      if (!el || !camera || labels.length === 0) return;
      const width = el.clientWidth;
      const height = el.clientHeight;
      // Molstar projects into backing-store pixels; convert to CSS pixels so the
      // callouts line up on HiDPI screens.
      const canvas = el.querySelector("canvas");
      const scale = canvas && canvas.clientWidth > 0 ? canvas.width / canvas.clientWidth : 1;
      const compact = width < 480;
      const offsets = labelScreenOffsets(labels.length);
      labels.forEach((label, i) => {
        const node = labelNodes.current.get(label.key);
        if (!node) return;
        const projected = camera.project(out, [label.x, label.y, label.z]);
        const px = (projected[0] ?? 0) / scale;
        const py = (projected[1] ?? 0) / scale;
        const w = projected[3] ?? 1;
        const onScreen = w > 0 && px > -40 && px < width + 40 && py > -40 && py < height + 40;
        node.style.visibility = onScreen ? "visible" : "hidden";
        lineNodes.current
          .get(label.key)
          ?.style.setProperty("visibility", onScreen ? "visible" : "hidden");
        dotNodes.current
          .get(label.key)
          ?.style.setProperty("visibility", onScreen ? "visible" : "hidden");
        if (!onScreen) return;
        // Keep the whole pill inside the frame, and out from under the reset
        // control in the top-right corner.
        const halfW = node.offsetWidth / 2 || 34;
        const halfH = node.offsetHeight / 2 || 12;
        const offset = offsets[i] ?? [0, -72];
        let lx = px + offset[0] * (compact ? 0.62 : 1);
        let ly = py + offset[1] * (compact ? 0.82 : 1);
        lx = Math.min(width - halfW - 8, Math.max(halfW + 8, lx));
        ly = Math.min(height - halfH - 8, Math.max(halfH + 8, ly));
        if (lx + halfW > width - 64 && ly - halfH < 64) {
          ly = Math.min(height - halfH - 8, 64 + halfH);
        }
        node.style.left = `${lx}px`;
        node.style.top = `${ly}px`;
        const line = lineNodes.current.get(label.key);
        if (line) {
          line.setAttribute("x1", String(px));
          line.setAttribute("y1", String(py));
          line.setAttribute("x2", String(lx));
          line.setAttribute("y2", String(ly));
        }
        dotNodes.current.get(label.key)?.setAttribute("cx", String(px));
        dotNodes.current.get(label.key)?.setAttribute("cy", String(py));
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, labels]);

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
          customData: { url: chainUrl(pdb), format: "mmcif" },
          hideControls: true,
          hideCanvasControls: ["expand", "selection", "animation", "controlToggle", "controlInfo"],
          bgColor: dark ? { r: 17, g: 23, b: 38 } : { r: 250, g: 247, b: 240 },
          sequencePanel: false,
          landscape: true,
          reactive: true,
          lighting: "glossy",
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
        <div className="pointer-events-none absolute inset-0 z-10">
          <svg className="absolute inset-0 z-10 h-full w-full overflow-visible">
            {labels.map((l) => (
              <g key={l.key}>
                <line
                  ref={(node) => {
                    if (node) lineNodes.current.set(l.key, node);
                    else lineNodes.current.delete(l.key);
                  }}
                  className="invisible"
                  stroke={`rgba(${l.color.r},${l.color.g},${l.color.b},0.75)`}
                  strokeWidth={1.25}
                  strokeLinecap="round"
                />
                <circle
                  ref={(node) => {
                    if (node) dotNodes.current.set(l.key, node);
                    else dotNodes.current.delete(l.key);
                  }}
                  className="invisible"
                  r={2.6}
                  fill={`rgb(${l.color.r} ${l.color.g} ${l.color.b})`}
                />
              </g>
            ))}
          </svg>
          {labels.map((l) => (
            <div
              key={l.key}
              ref={(node) => {
                if (node) labelNodes.current.set(l.key, node);
                else labelNodes.current.delete(l.key);
              }}
              className="invisible absolute left-0 top-0 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-foreground/15 bg-background/85 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wide text-foreground shadow-sm backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[10px]"
            >
              <span
                className="size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: `rgb(${l.color.r} ${l.color.g} ${l.color.b})` }}
              />
              {l.text}
            </div>
          ))}
        </div>
        {state !== "ready" ? (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 text-muted-foreground">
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
            className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[70%] items-center gap-2 rounded-2xl rounded-tl-none border-2 border-foreground bg-accent px-3 py-2 font-display text-sm font-semibold text-accent-foreground shadow-[3px_3px_0_0_var(--foreground)]"
          >
            <span
              className="size-2.5 shrink-0 rounded-full ring-2 ring-accent-foreground/30"
              style={{ backgroundColor: `rgb(${step.color.r} ${step.color.g} ${step.color.b})` }}
            />
            {step.label}
          </motion.div>
        ) : null}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur">
          PDB {pdb.toUpperCase()} · chain {CHAIN} highlighted · others ghosted
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 z-20 hidden rounded-full bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur sm:block">
          drag to rotate · scroll to zoom
        </div>
        <button
          type="button"
          onClick={() => void plugin.current?.visual.reset({ camera: true })}
          className="absolute right-3 top-3 z-20 rounded-full bg-background/80 p-2 backdrop-blur"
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
