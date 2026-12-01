/** A paper cited by a research figure, addressable without importing the whole corpus. */
export type Citation = {
  /** Lower-case substring used to find the matching entry in `publications`. */
  match: string;
  title: string;
  venue: string;
  year: number;
  doi: string;
};

/**
 * The paper each research figure was taken from. `match` is resolved against the
 * real entry in `publications.ts` (see `resolveCitation`), so a DOI or title only
 * lives here once.
 */
export const CITATIONS = {
  /** His-64 'in'/'out' conformations and the catalytic mechanism. */
  mechanism: {
    match: "protonation and conformational states",
    title:
      "Protonation and conformational states of a catalytically important histidine sidechain at constant pH",
    venue: "J. Chem. Sci.",
    year: 2026,
    doi: "10.1007/s12039-026-02577-w",
  },
  /** χ₁ fluctuations and the free-energy landscape of His-64 rotation. */
  landscape: {
    match: "enhanced sampling and conformation-dependent pka",
    title:
      "Enhanced Sampling and Conformation-Dependent pKa of Histidine Side Chains: A Case Study in Human Carbonic Anhydrase II",
    venue: "J. Chem. Theory Comput.",
    year: 2025,
    doi: "10.1021/acs.jctc.5c00529",
  },
  /** Glycan conformations, rare back-folded states and Glu-106 H-bonds. */
  glycosylation: {
    match: "free energy landscape of the catalytic domain of human carbonic anhydrase ix",
    title:
      "Effect of Glycosylation on the Free Energy Landscape of the Catalytic Domain of Human Carbonic Anhydrase IX",
    venue: "bioRxiv",
    year: 2026,
    doi: "10.64898/2026.08.25.747051",
  },
  /** Active-site water network with and without an extended glycan. */
  water: {
    match: "reorganization at the active site of human carbonic anhydrase ix",
    title:
      "Effect of Glycosylation on the Reorganization at the Active Site of Human Carbonic Anhydrase IX",
    venue: "ChemPhysChem",
    year: 2025,
    doi: "10.1002/cphc.202500573",
  },
} satisfies Record<string, Citation>;

/**
 * Replace the placeholder citation with the matching entry from `publications`
 * (so the venue, year and DOI shown on the site always agree with the
 * publications page). Falls back to the placeholder if nothing matches.
 */
export function resolveCitation(
  c: Citation,
  corpus: readonly { title: string; venue: string; year: number; doi: string }[],
): Citation {
  const key = c.match.toLowerCase();
  const hit = corpus.find((p) => p.title.toLowerCase().includes(key));
  return hit ? { ...c, title: hit.title, venue: hit.venue, year: hit.year, doi: hit.doi } : c;
}
