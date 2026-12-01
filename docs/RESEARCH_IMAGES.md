# Research figures — what images are needed

Per your request, we are **not cropping the WATOC/conference posters** to fill research
figures. We tried to download the actual papers to pull figures from them, but:

- Most journals are **paywalled** here: `pubs.acs.org`, `onlinelibrary.wiley.com`,
  `sciencedirect`/`linkinghub.elsevier.com`, `link.springer.com` return **403/login**.
- **One paper is open access** and downloadable:
  - **Effect of Glycosylation on the Free Energy Landscape of the Catalytic Domain of
    Human Carbonic Anhydrase IX** — DOI `10.64898/2026.08.25.747051` (bioRxiv, 22 pp),
    PDF `https://www.biorxiv.org/content/10.64898/2026.08.25.747051v1.full.pdf`

So per your offer ("provide me the DOI and images you need, I'll get them to you"),
below is the exact list. Drop replacement images at the paths in `src/assets/` with the
same filenames (or tell us the right DOI/figure and we'll extract from the paper).

**Already working, no action needed**

- **Inhibitors that come and go**: full **PDB structure images** (not paper, not cropped):
  - PDB `6FE2` — `https://cdn.rcsb.org/images/structures/pdb/6fe2_assembly-1.jpeg`
  - PDB `7RSA` — `https://cdn.rcsb.org/images/structures/pdb/7rsa_assembly-1.jpeg`
    (fixed URL; see `rcsb()` in `src/lib/research.ts`)
- **Whole conference posters** embedded uncropped on `/research` ("Full conference
  posters"): `poster.webp`, `poster2.webp`, `poster3.webp`. Not cropped. Separate from
  the research-figure slots.
- A live **Mol\* 3D view of PDB 6FE2** on Home + `/research` (fetched from RCSB at
  runtime). Not a poster crop.

## Research figure slots (currently temporary poster crops — pending your images)

File location: `src/assets/`. Content source should be the **specific publication**,
not a conference poster. Caption text lives in `src/lib/research.ts` (`THEMES`).

| Slot (file)        | Theme                                 | Current caption                                                    | Recommended specific paper (DOI)                                                                                                                                                                                                                                                                                                                                      | Suggested figure to pull                                                     |
| ------------------ | ------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `fig-his64.jpg`    | Proton transfer in carbonic anhydrase | His-64 swings between 'in' and 'out' to shuttle protons.           | `10.1007/s12039-026-02577-w` (J. Chem. Sci. 2026, "Protonation and conformational states of a catalytically important histidine sidechain…") **or** `10.1021/acs.jpcb.1c08760` (JPCB 2021, "Nonlinear Reaction Coordinate of an Enzyme Catalysed Proton Transfer Reaction")                                                                                           | His-64 'in'/'out' conformations / active-site structure panel                |
| `fig-fluct.jpg`    | Proton transfer in carbonic anhydrase | Its side-chain angle χ₁ hops between two states over nanoseconds.  | `10.1002/cphc.202000177` (ChemPhysChem 2020, "Coordination Dynamics of Zinc Triggers the Rate Determining Proton Transfer in Human Carbonic Anhydrase II") **or** `10.1021/acs.jpcb.7b10713` (JPCB 2018, "Reaction Coordinate, Free Energy, and Rate of Intramolecular Proton Transfer…")                                                                             | χ₁ / dihedral time-series or 2-state potential                               |
| `fig-fes.jpg`      | Proton transfer in carbonic anhydrase | Free-energy maps and Markov states give the populations and rates. | `10.1021/acs.jpcb.7b10713` (JPCB 2018) **or** `10.1002/cphc.202000177` **or** `10.1021/acs.jctc.5c00529` (JCTC 2025, "Enhanced Sampling and Conformation-Dependent pKa…")                                                                                                                                                                                             | Free-energy surface / kinetic macrostate diagram                             |
| `fig-glycan.jpg`   | Sugar coats on a cancer enzyme        | Accelerated MD reveals rare back-folded glycan conformations.      | `10.64898/2026.08.25.747051` (**open** bioRxiv 2026, CA IX glycosylation free-energy landscape) **or** `10.1021/acs.jpcb.4c03514` (JPCB 2024, "Molecular Modeling of Glycosylated Catalytic Domain of Human Carbonic Anhydrase IX") **or** `10.1002/cphc.202500573` (ChemPhysChem 2025, "Effect of Glycosylation on the Reorganization at the Active Site…")          | Glycan conformation ensemble / clustered snapshot panel                      |
| `fig-rare.jpg`     | Sugar coats on a cancer enzyme        | The sugar tip reaches Glu-106 near the active site by H-bonds.     | `10.1002/cphc.202500573` **or** `10.1021/acs.jpcb.4c03514` **or** `10.64898/2026.08.25.747051`                                                                                                                                                                                                                                                                        | Snapshot of terminal glycan sugar H-bonding to Glu-106                       |
| `fig-hbonds.jpg`   | Sugar coats on a cancer enzyme        | Counting H-bonded contacts for each glycan state.                  | `10.1002/cphc.202500573` **or** `10.1021/acs.jpcb.4c03514`                                                                                                                                                                                                                                                                                                            | H-bond count / contact table or plot per glycan state                        |
| `fig-water.jpg`    | Water wires at the active site        | Long-lived zinc-bound water and the active-site water density.     | **Water-network paper needed.** `topic: "Confined water"` in `publications.ts` currently only lists carbon-nanotube papers (`10.1063/1.4873695`, `10.1016/j.chemphys.2016.09.013`), **not** CA active-site water. The current caption's source ("Only one long-lived zinc-bound water (Zn-wat)…") matches your **poster1**, not a citable paper in `publications.ts`. | Active-site water density / Zn-water structure panel — **please supply DOI** |
| `fig-glywater.jpg` | Water wires at the active site        | An extended glycan reshapes the water network that feeds His-64.   | `10.64898/2026.08.25.747051` (CA IX glycosylation; water-network reorganisation) **or** `10.1002/cphc.202500573` **or** `10.1002/cphc.2025…` Kriti ChemPhysChem 2025 (see `Kriti Shukla` entry)                                                                                                                                                                       | Water network with vs without extended glycan panel                          |

## Confined-water theme note

The **"Water wires at the active site"** theme is titled _Confined water_ but its two
figures are **carbonic-anhydrase active-site water** (`fig-water`, `fig-glywater`),
while `publications.ts` `topic: "Confined water"` only contains **carbon-nanotube**
papers (`10.1063/1.4873695`, `10.1016/j.chemphys.2016.09.013`). Please supply the
**correct CA water-network DOI** or the right nanotube-water paper, and confirm which
is intended for those two figures.

## Status

- Nothing committed yet. Currently the 8 `fig-*.jpg` are **temporary crops from
  poster1** to keep the page rendering; they should be **removed/replaced** with real
  publication figures you provide (not poster crops).
- `fig-*` captions would stay; only the image files change.
