import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Loader2, RotateCcw } from "lucide-react";

// Native Mol* (molstar) — no custom label rendering, no hand-rolled projection.
import { createPluginUI } from "molstar/lib/mol-plugin-ui";
import { renderReact18 } from "molstar/lib/mol-plugin-ui/react18";
import { DefaultPluginUISpec } from "molstar/lib/mol-plugin-ui/spec";
import { PluginConfig } from "molstar/lib/mol-plugin/config";
import type { PluginUIContext } from "molstar/lib/mol-plugin-ui/context";
import type { PluginUISpec } from "molstar/lib/mol-plugin-ui/spec";
import { MolScriptBuilder as MS } from "molstar/lib/mol-script/language/builder";
import type { Expression } from "molstar/lib/mol-script/language/expression";
import { StructureElement } from "molstar/lib/mol-model/structure";
import type { Structure } from "molstar/lib/mol-model/structure";
import { Color } from "molstar/lib/mol-util/color";
import { Vec3 } from "molstar/lib/mol-math/linear-algebra";
import { InteractionsRepresentationProvider } from "molstar/lib/mol-model-props/computed/representations/interactions";
import { InteractionsProvider } from "molstar/lib/mol-model-props/computed/interactions";
import { RuntimeContext } from "molstar/lib/mol-task";
import { ParamDefinition as PD } from "molstar/lib/mol-util/param-definition";
import { HydrogenBondsProvider } from "molstar/lib/mol-model-props/computed/interactions/hydrogen-bonds";
import { MetalCoordinationProvider } from "molstar/lib/mol-model-props/computed/interactions/metal";
import { chainUrl, preloadMolstarData } from "@/lib/molstar-preload";
import "molstar/build/viewer/molstar.css";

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

type Rgb = { r: number; g: number; b: number };

// Single coloured chain: only the catalytic domain (chain A) is shown.
const CHAIN = "A";
const METAL = { chain: CHAIN, num: 301 };
const METAL_GOLD = Color.fromRgb(255, 196, 64);

// Molstar clips geometry with near/far planes that follow the camera. When the
// camera zooms tightly onto a small selection, the far plane (cameraDistance +
// radius, with clipFar) pulls inside the scene and hides most of the structure;
// `minNear` (default 5) also cuts close geometry. Turn distance culling off and
// widen the clip slab (smaller `radius` => larger clip distance) so the whole
// chain stays visible, even when we dive into the active site.
export const CAMERA_CLIPPING = { far: false, minNear: 0.5, radius: 100 };

import type { Canvas3D } from "molstar/lib/mol-canvas3d/canvas3d";

// `reduceClipping` accepts a native Molstar `PluginContext`/`PluginUIContext`
// (`plugin.canvas3d`) as well as PDBe-style `{ plugin: { canvas3d } }` wrappers.
type ClippingPlugin = {
  canvas3d?: Canvas3D | null | undefined;
  plugin?: { canvas3d?: Canvas3D | null | undefined } | null | undefined;
};

function canvas3dOf(p: ClippingPlugin): Canvas3D | null | undefined {
  return p.canvas3d ?? p.plugin?.canvas3d;
}

export function reduceClipping(p: ClippingPlugin) {
  canvas3dOf(p)?.setProps({ cameraClipping: CAMERA_CLIPPING });
}

// Molstar frames a selection very tightly (minRadius 5 Å). A step focuses on a
// handful of atoms, so gently pull the camera back to keep the surrounding
// cartoon — and the native residue labels — in frame.
export function zoomOut(p: ClippingPlugin, factor = 2.3) {
  const canvas = canvas3dOf(p);
  const snapshot = canvas?.camera?.getSnapshot();
  if (!canvas?.requestCameraReset || !snapshot) return;
  const position = snapshot.position;
  const target = snapshot.target;
  const dx = (position[0] ?? 0) - (target[0] ?? 0);
  const dy = (position[1] ?? 0) - (target[1] ?? 0);
  const dz = (position[2] ?? 0) - (target[2] ?? 0);
  if (!dx && !dy && !dz) return;
  const newPosition = Vec3.clone(target);
  newPosition[0] = (target[0] ?? 0) + dx * factor;
  newPosition[1] = (target[1] ?? 0) + dy * factor;
  newPosition[2] = (target[2] ?? 0) + dz * factor;
  canvas.requestCameraReset({
    snapshot: { ...snapshot, position: newPosition },
    durationMs: 350,
  });
}

const toColor = (c: Rgb): Color => Color.fromRgb(c.r, c.g, c.b);

// Native Mol* selection: author chain + author residue number.
function residueExpression(chain: string, num: number): Expression {
  return MS.struct.generator.atomGroups({
    "chain-test": MS.core.rel.eq([MS.struct.atomProperty.macromolecular.auth_asym_id(), chain]),
    "residue-test": MS.core.rel.eq([MS.struct.atomProperty.macromolecular.auth_seq_id(), num]),
  });
}

function chainExpression(chains: string[]): Expression {
  return MS.struct.generator.atomGroups({
    "chain-test": MS.core.logic.or(
      chains.map((c) => MS.core.rel.eq([MS.struct.atomProperty.macromolecular.auth_asym_id(), c])),
    ),
  });
}

// Native Mol* 3D label (`StructureSelectionsLabel3D`, added by
// `StructureMeasurementManager.addLabel`). No DOM overlay, no custom projection.
const TOUR_LABEL_TAG = "tour-label";

// `applyStep` always starts a fresh transaction; PDBe-style plugins are gone.
type MolstarPlugin = PluginUIContext;

function getStructure(p: MolstarPlugin): Structure | undefined {
  return p.managers.structure.hierarchy.current.structures[0]?.cell.obj?.data;
}

async function removeByTag(p: MolstarPlugin, tag: string, refs: string[]) {
  // Prefer explicit refs we tracked…
  for (const ref of refs.splice(0)) {
    try {
      await p.build().delete(ref).commit();
    } catch {
      /* cell already gone */
    }
  }
  // …and sweep anything tagged, in case state moved under us.
  try {
    const cells = p.state.data.selectQ((q) => q.root.subtree().withTag(tag));
    for (const cell of cells) {
      try {
        await p.build().delete(cell).commit();
      } catch {
        /* ignore */
      }
    }
  } catch {
    /* ignore */
  }
}

const STEP_ARTIFACT_TAG = "tour-step";

export function MolstarViewer({ pdb = "6fe2", tour = TOUR }: { pdb?: string; tour?: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const plugin = useRef<MolstarPlugin | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("loading");
  const [active, setActive] = useState<string>(tour[0]?.id ?? "");
  const wrap = useRef<HTMLDivElement>(null);
  const zoomTimer = useRef<number | null>(null);
  const run = useRef(0);
  const stepRefs = useRef<string[]>([]);
  const structureRef = useRef<Structure | null>(null);
  const structureSelRef = useRef<string | null>(null);

  const focus = async (step: Step) => {
    setActive(step.id);
    const p = plugin.current;
    const structure = structureRef.current ?? (p ? getStructure(p) : undefined);
    const structureSel = structureSelRef.current;
    if (!p || !structure || !structureSel) return;
    const token = ++run.current;

    const keyResidues = [...step.residues];
    const metalInStep = keyResidues.some((r) => r.chain === METAL.chain && r.num === METAL.num);
    const metal = metalInStep ? [] : [METAL];
    const highlight = [...keyResidues, ...metal];

    // Clear the previous step's native artifacts (components + native labels).
    await removeByTag(p, STEP_ARTIFACT_TAG, stepRefs.current);
    await removeByTag(p, TOUR_LABEL_TAG, []);
    if (token !== run.current) return;

    const stepColor = toColor(step.color);

    // Ball-and-stick on the key residues, native components + uniform color.
    for (const r of keyResidues) {
      const comp = await p.builders.structure.tryCreateComponentFromExpression(
        structureSel,
        residueExpression(r.chain, r.num),
        `tour-res-${r.chain}-${r.num}`,
        { label: `${r.chain} ${r.num}`, tags: [STEP_ARTIFACT_TAG] },
      );
      if (token !== run.current) return;
      if (!comp) continue;
      stepRefs.current.push(comp.ref);
      const repr = await p.builders.structure.representation.addRepresentation(comp, {
        type: "ball-and-stick",
        color: "element-symbol",
        typeParams: { multipleBonds: "offset", aromaticBonds: true, metalCoordination: "dashed" },
      });
      if (repr) stepRefs.current.push(repr.ref);
    }

    // The catalytic zinc, gold, ball-and-stick.
    for (const m of metal) {
      const comp = await p.builders.structure.tryCreateComponentFromExpression(
        structureSel,
        residueExpression(m.chain, m.num),
        `tour-metal-${m.chain}-${m.num}`,
        { label: `${m.chain} ${m.num}`, tags: [STEP_ARTIFACT_TAG] },
      );
      if (token !== run.current) return;
      if (!comp) continue;
      stepRefs.current.push(comp.ref);
      const repr = await p.builders.structure.representation.addRepresentation(comp, {
        type: "ball-and-stick",
        color: "element-symbol",
        typeParams: { multipleBonds: "offset", aromaticBonds: true, metalCoordination: "dashed" },
      });
      if (repr) stepRefs.current.push(repr.ref);
    }

    // Native non-covalent bonds, scoped to the active site only:
    // hydrogen bonds + metal coordination, on a component holding just the
    // key residues + metal. Covalent bonds come from ball-and-stick.
    if (highlight.length) {
      const residueTests = highlight.map((r) =>
        MS.core.logic.and([
          MS.core.rel.eq([MS.struct.atomProperty.macromolecular.auth_asym_id(), r.chain]),
          MS.core.rel.eq([MS.struct.atomProperty.macromolecular.auth_seq_id(), r.num]),
        ]),
      );
      const activeSiteExpr: Expression = MS.struct.generator.atomGroups({
        "atom-test": MS.core.logic.or(residueTests),
      });
      let activeSite:
        | Awaited<ReturnType<typeof p.builders.structure.tryCreateComponentFromExpression>>
        | undefined;
      try {
        activeSite = await p.builders.structure.tryCreateComponentFromExpression(
          structureSel,
          activeSiteExpr,
          "tour-active-site",
          { label: "Active site", tags: [STEP_ARTIFACT_TAG] },
        );
      } catch {
        activeSite = undefined;
      }
      if (token !== run.current) return;
      if (activeSite) {
        stepRefs.current.push(activeSite.ref);
        const activeSiteData = activeSite.cell?.obj?.data;
        try {
          if (activeSiteData) {
            const off = { name: "off" as const, params: {} };
            const providers = {
              ionic: off,
              "pi-stacking": off,
              "cation-pi": off,
              "halogen-bonds": off,
              "hydrogen-bonds": {
                name: "on" as const,
                params: PD.getDefaultValues(HydrogenBondsProvider.params),
              },
              "weak-hydrogen-bonds": off,
              hydrophobic: off,
              "metal-coordination": {
                name: "on" as const,
                params: PD.getDefaultValues(MetalCoordinationProvider.params),
              },
            };
            // Native computed interactions, filtered to hydrogen-bonds + metal-coordination.
            await InteractionsProvider.attach(
              {
                runtime: RuntimeContext.Synchronous,
                assetManager: p.managers.asset,
                errorContext: p.errorContext,
              },
              activeSiteData.root,
              { providers: providers as never, bridges: { "water-bridges": off } },
              true,
            );
          }
          const repr = await p.builders.structure.representation.addRepresentation(activeSite, {
            type: InteractionsRepresentationProvider,
          });
          if (repr) stepRefs.current.push(repr.ref);
        } catch {
          /* non-covalent rendering is an enhancement; never block the view */
        }
      }
    }

    // Native Mol* 3D labels on every highlighted residue (and zinc).
    for (const r of highlight) {
      const loci = StructureElement.Loci.fromExpression(
        structureRef.current ?? structure,
        residueExpression(r.chain, r.num),
      );
      if (StructureElement.Loci.isEmpty(loci)) continue;
      const isMetal = r.chain === METAL.chain && r.num === METAL.num;
      const textColor = isMetal && !metalInStep ? METAL_GOLD : stepColor;
      const result = await p.managers.structure.measurement.addLabel(loci, {
        selectionTags: TOUR_LABEL_TAG,
        reprTags: TOUR_LABEL_TAG,
        labelParams: {
          textColor,
          borderColor: textColor,
          background: true,
          backgroundColor: Color.fromRgb(17, 23, 38),
          backgroundOpacity: 0.78,
          borderWidth: 0.1,
          textSize: 0.26,
          sizeFactor: 0.8,
          tether: true,
          tetherLength: 0.6,
          tetherBaseWidth: 0.35,
          attachment: "top-center",
        },
      });
      if (token !== run.current) return;
      if (result) {
        if (result.selection?.ref) stepRefs.current.push(result.selection.ref);
        if (result.representation?.ref) stepRefs.current.push(result.representation.ref);
      }
    }

    // Native Mol* camera focus on the first key residue.
    const focusLoci = StructureElement.Loci.fromExpression(
      structureRef.current ?? structure,
      residueExpression(keyResidues[0]?.chain ?? CHAIN, keyResidues[0]?.num ?? METAL.num),
    );
    if (!StructureElement.Loci.isEmpty(focusLoci)) p.managers.camera.focusLoci(focusLoci);

    // Let the focus animation settle before easing the camera back a little.
    reduceClipping(p);
    if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    zoomTimer.current = window.setTimeout(() => zoomOut(p, 2.2), 850);
  };

  useEffect(() => {
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, []);

  // Create the native viewer immediately on mount. The molstar chunk and the
  // PDB structure are preloaded ahead of time (see `@/lib/molstar-preload`),
  // so there is no scroll-then-wait gap; `wrap` is no longer gated on
  // IntersectionObserver. We still require `state === "loading"`.
  useEffect(() => {
    if (state !== "loading" || !ref.current) return;
    let cancelled = false;

    const init = async () => {
      const target = ref.current;
      if (!target) return;
      const dark = document.documentElement.classList.contains("dark");

      const spec: PluginUISpec = {
        ...DefaultPluginUISpec(),
        layout: {
          initial: { isExpanded: false, showControls: false, controlsDisplay: "reactive" },
        },
        components: {
          ...DefaultPluginUISpec().components,
          controls: { top: "none", bottom: "none", left: "none", right: "none" },
          remoteState: "none",
        },
        config: [
          [PluginConfig.Viewport.ShowExpand, false],
          [PluginConfig.Viewport.ShowControls, false],
          [PluginConfig.Viewport.ShowSettings, false],
          [PluginConfig.Viewport.ShowSelectionMode, false],
          [PluginConfig.Viewport.ShowAnimation, false],
          [PluginConfig.Viewport.ShowTrajectoryControls, false],
        ],
      };

      const p = await createPluginUI({ target, render: renderReact18, spec });
      if (cancelled) {
        p.dispose();
        return;
      }
      plugin.current = p;

      // Background matching the site theme.
      p.canvas3d?.setProps({
        renderer: {
          backgroundColor: dark ? Color.fromRgb(17, 23, 38) : Color.fromRgb(250, 247, 240),
        },
      });

      // Native structure loading: mmCIF → trajectory → model → structure.
      // The mmCIF was preloaded in parallel with this chunk; reuse it. Fall
      // back to Molstar's own downloader if the eager fetch failed.
      const data = await (async () => {
        try {
          const cif = await preloadMolstarData(pdb);
          if (cancelled) return null;
          return await p.builders.data.rawData(
            { data: cif, label: `${pdb} mmCIF` },
            { state: { isGhost: true } },
          );
        } catch {
          if (cancelled) return null;
          return await p.builders.data.download(
            { url: chainUrl(pdb), isBinary: false },
            { state: { isGhost: true } },
          );
        }
      })();
      if (cancelled || !data) return;
      const trajectory = await p.builders.structure.parseTrajectory(data, "mmcif");
      if (cancelled) return;
      const model = await p.builders.structure.createModel(trajectory, { modelIndex: 0 });
      if (cancelled) return;
      const structureSel = await p.builders.structure.createStructure(model, {
        name: "model",
        params: {},
      });
      if (cancelled) return;

      const structure = structureSel.cell?.obj?.data;
      structureRef.current = structure ?? null;
      structureSelRef.current = structureSel.ref;
      if (!structure) throw new Error("no structure");

      // Subject chain A: single native cartoon chain.
      const subject = await p.builders.structure.tryCreateComponentFromExpression(
        structureSel,
        chainExpression([CHAIN]),
        "subject-chain",
        { label: `Chain ${CHAIN}` },
      );
      if (subject) {
        await p.builders.structure.representation.addRepresentation(subject, { type: "cartoon" });
      }

      if (cancelled) return;
      reduceClipping(p);
      setState("ready");

      const first = tour[0];
      if (first) void focus(first);
    };

    init().catch(() => {
      if (!cancelled) setState("error");
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, pdb]);

  // Dispose the native plugin on unmount.
  useEffect(() => {
    return () => {
      const p = plugin.current;
      plugin.current = null;
      structureRef.current = null;
      structureSelRef.current = null;
      if (p) void p.dispose();
    };
  }, []);

  const step = tour.find((t) => t.id === active) ?? tour[0];
  return (
    <div ref={wrap} className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div
        className="glass relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/10]"
        data-lenis-prevent
      >
        <div ref={ref} className="absolute inset-0" />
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
          PDB {pdb.toUpperCase()} · single chain {CHAIN} · active site labelled
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 z-20 hidden rounded-full bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur sm:block">
          drag to rotate · scroll to zoom
        </div>
        <button
          type="button"
          onClick={() => plugin.current?.managers.camera.reset()}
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
