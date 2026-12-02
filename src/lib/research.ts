import his64 from "@/assets/fig-his64.webp";
import fluct from "@/assets/fig-fluct.webp";
import fes from "@/assets/fig-fes.webp";
import water from "@/assets/fig-water.webp";
import glycan from "@/assets/fig-glycan.webp";
import glywater from "@/assets/fig-glywater.webp";
import rare from "@/assets/fig-rare.webp";
import hbonds from "@/assets/fig-hbonds.webp";
import { CITATIONS, type Citation } from "@/lib/citations";

export type Theme = {
  id: string;
  title: string;
  hook: string;
  steps: { fig: string; caption: string; citation: Citation | null }[];
  points: string[];
  topic: string;
};

const rcsb = (id: string) =>
  `https://cdn.rcsb.org/images/structures/pdb/${id.toLowerCase()}_assembly-1.jpeg`;

export const THEMES: Theme[] = [
  {
    id: "proton",
    title: "Proton transfer in carbonic anhydrase",
    hook: "How does a single histidine ferry protons a million times a second?",
    steps: [
      {
        fig: his64,
        caption: "His-64 swings between ‘in’ and ‘out’ to shuttle protons.",
        citation: CITATIONS.mechanism,
      },
      {
        fig: fluct,
        caption: "Its side-chain angle χ₁ hops between two states over nanoseconds.",
        citation: CITATIONS.landscape,
      },
      {
        fig: fes,
        caption: "Free-energy maps and Markov states give the populations and rates.",
        citation: CITATIONS.landscape,
      },
    ],
    points: [
      "Transition path sampling of rare events",
      "Reaction coordinates from machine learning",
      "Zn(II) coordination triggers the rate-limiting step",
    ],
    topic: "Proton transfer",
  },
  {
    id: "glycan",
    title: "Sugar coats on a cancer enzyme",
    hook: "Glycosylation of CA IX quietly rewires its active site.",
    steps: [
      {
        fig: glycan,
        caption: "Accelerated MD reveals rare back-folded glycan conformations.",
        citation: CITATIONS.glycosylation,
      },
      {
        fig: rare,
        caption: "The sugar tip reaches Glu-106 near the active site by H-bonds.",
        citation: CITATIONS.glycosylation,
      },
      {
        fig: hbonds,
        caption: "Counting H-bonded contacts for each glycan state.",
        citation: CITATIONS.glycosylation,
      },
    ],
    points: [
      "Glycan chains explore the protein surface",
      "Dimerisation changes the dynamics",
      "Links to tumour pH regulation",
    ],
    topic: "Glycosylation",
  },
  {
    id: "water",
    title: "Water wires at the active site",
    hook: "Protons travel along chains of water — we map those wires.",
    steps: [
      {
        fig: water,
        caption: "Long-lived zinc-bound water and the active-site water density.",
        citation: CITATIONS.glycosylation,
      },
      {
        fig: glywater,
        caption: "An extended glycan reshapes the water network that feeds His-64.",
        citation: CITATIONS.water,
      },
    ],
    points: [
      "Identifying proton-transfer pathways",
      "Hydrogen-bond network analysis",
      "Confined water in nanotubes as a model",
    ],
    topic: "Confined water",
  },
  {
    id: "inhibitor",
    title: "Inhibitors that come and go",
    hook: "Drug design needs to know not just how drugs bind, but how they leave.",
    steps: [
      {
        fig: rcsb("6fe2"),
        caption: "Human carbonic anhydrase IX (PDB 6FE2), a target in hypoxic tumours.",
        citation: null,
      },
      {
        fig: rcsb("7rsa"),
        caption: "Ribonuclease A, used to study conformation-dependent unbinding.",
        citation: null,
      },
    ],
    points: [
      "Binding free energies to screen inhibitors",
      "Unbinding pathways and out-of-site binding",
      "pH-dependent structure of CA II and CA IX",
    ],
    topic: "Inhibitors & binding",
  },
];
