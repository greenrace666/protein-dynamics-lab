import his64 from "@/assets/fig-his64.jpg";
import fluct from "@/assets/fig-fluct.jpg";
import fes from "@/assets/fig-fes.jpg";
import water from "@/assets/fig-water.jpg";
import glycan from "@/assets/fig-glycan.jpg";
import glywater from "@/assets/fig-glywater.jpg";
import rare from "@/assets/fig-rare.jpg";
import hbonds from "@/assets/fig-hbonds.jpg";

export type Theme = {
  id: string;
  emoji: string;
  title: string;
  hook: string;
  steps: { fig: string; caption: string; credit: string }[];
  points: string[];
  topic: string;
};

const poster = "Dey, Shukla & Taraphder — WATOC 2025 poster";
const rcsb = (id: string) => `https://cdn.rcsb.org/images/structures/${id.slice(1, 3)}/${id}/${id}_assembly-1.jpeg`;

export const THEMES: Theme[] = [
  {
    id: "proton",
    emoji: "🚚",
    title: "Proton transfer in carbonic anhydrase",
    hook: "How does a single histidine ferry protons a million times a second?",
    steps: [
      { fig: his64, caption: "His-64 swings between ‘in’ and ‘out’ to shuttle protons.", credit: poster },
      { fig: fluct, caption: "Its side-chain angle χ₁ hops between two states over nanoseconds.", credit: poster },
      { fig: fes, caption: "Free-energy maps and Markov states give the populations and rates.", credit: poster },
    ],
    points: ["Transition path sampling of rare events", "Reaction coordinates from machine learning", "Zn(II) coordination triggers the rate-limiting step"],
    topic: "Proton transfer",
  },
  {
    id: "glycan",
    emoji: "🍬",
    title: "Sugar coats on a cancer enzyme",
    hook: "Glycosylation of CA IX quietly rewires its active site.",
    steps: [
      { fig: glycan, caption: "Accelerated MD reveals rare back-folded glycan conformations.", credit: poster },
      { fig: rare, caption: "The sugar tip reaches Glu-106 near the active site by H-bonds.", credit: poster },
      { fig: hbonds, caption: "Counting H-bonded contacts for each glycan state.", credit: poster },
    ],
    points: ["Glycan chains explore the protein surface", "Dimerisation changes the dynamics", "Links to tumour pH regulation"],
    topic: "Glycosylation",
  },
  {
    id: "water",
    emoji: "💧",
    title: "Water wires at the active site",
    hook: "Protons travel along chains of water — we map those wires.",
    steps: [
      { fig: water, caption: "Long-lived zinc-bound water and the active-site water density.", credit: poster },
      { fig: glywater, caption: "An extended glycan reshapes the water network that feeds His-64.", credit: poster },
    ],
    points: ["Identifying proton-transfer pathways", "Hydrogen-bond network analysis", "Confined water in nanotubes as a model"],
    topic: "Confined water",
  },
  {
    id: "inhibitor",
    emoji: "🔑",
    title: "Inhibitors that come and go",
    hook: "Drug design needs to know not just how drugs bind, but how they leave.",
    steps: [
      { fig: rcsb("6fe2"), caption: "Human carbonic anhydrase IX (PDB 6FE2), a target in hypoxic tumours.", credit: "RCSB PDB" },
      { fig: rcsb("7rsa"), caption: "Ribonuclease A, used to study conformation-dependent unbinding.", credit: "RCSB PDB" },
    ],
    points: ["Binding free energies to screen inhibitors", "Unbinding pathways and out-of-site binding", "pH-dependent structure of CA II and CA IX"],
    topic: "Inhibitors & binding",
  },
];
