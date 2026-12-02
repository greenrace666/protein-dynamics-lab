export type Citation = {
  match: string;
  title: string;
  venue: string;
  year: number;
  doi: string;
};

export const CITATIONS = {
  mechanism: {
    match: "protonation and conformational states",
    title:
      "Protonation and conformational states of a catalytically important histidine sidechain at constant pH",
    venue: "J. Chem. Sci.",
    year: 2026,
    doi: "10.1007/s12039-026-02577-w",
  },
  landscape: {
    match: "enhanced sampling and conformation-dependent pka",
    title:
      "Enhanced Sampling and Conformation-Dependent pKa of Histidine Side Chains: A Case Study in Human Carbonic Anhydrase II",
    venue: "J. Chem. Theory Comput.",
    year: 2025,
    doi: "10.1021/acs.jctc.5c00529",
  },
  glycosylation: {
    match: "free energy landscape of the catalytic domain of human carbonic anhydrase ix",
    title:
      "Effect of Glycosylation on the Free Energy Landscape of the Catalytic Domain of Human Carbonic Anhydrase IX",
    venue: "bioRxiv",
    year: 2026,
    doi: "10.64898/2026.08.25.747051",
  },
  water: {
    match: "reorganization at the active site of human carbonic anhydrase ix",
    title:
      "Effect of Glycosylation on the Reorganization at the Active Site of Human Carbonic Anhydrase IX",
    venue: "ChemPhysChem",
    year: 2025,
    doi: "10.1002/cphc.202500573",
  },
} satisfies Record<string, Citation>;

export function resolveCitation(
  c: Citation,
  corpus: readonly { title: string; venue: string; year: number; doi: string }[],
): Citation {
  const key = c.match.toLowerCase();
  const hit = corpus.find((p) => p.title.toLowerCase().includes(key));
  return hit ? { ...c, title: hit.title, venue: hit.venue, year: hit.year, doi: hit.doi } : c;
}
