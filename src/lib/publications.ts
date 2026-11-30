export type Publication = {
  id: string;
  title: string;
  venue: string;
  year: number;
  doi: string;
  authors: string[];
  type: "Journal" | "Chapter" | "Preprint";
  topic: string;
};

export const publications: Publication[] = [
 {
  "id": "p0",
  "title": "Protonation and conformational states of a catalytically important histidine sidechain at constant pH",
  "venue": "Journal of Chemical Sciences",
  "year": 2026,
  "doi": "10.1007/s12039-026-02577-w",
  "authors": [
   "Dulal Mondal",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p1",
  "title": "Dynamics of the conformation dependent unbinding of an inhibitor of ribonuclease A",
  "venue": "Chemical Physics Impact",
  "year": 2026,
  "doi": "10.1016/j.chphi.2026.101070",
  "authors": [
   "Sudipti Priyadarsinee",
   "Swagata Dasgupta",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Inhibitors & binding"
 },
 {
  "id": "p2",
  "title": "Exploring the conformation-dependent reactivity and dynamics of a dinucleotide inhibitor of ribonuclease A",
  "venue": "Physical Chemistry Chemical Physics",
  "year": 2026,
  "doi": "10.1039/d5cp04621a",
  "authors": [
   "Sudipti Priyadarsinee",
   "Arunendu Das",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Inhibitors & binding"
 },
 {
  "id": "p3",
  "title": "Effect of Glycosylation on the Free Energy Landscape of the Catalytic Domain of Human Carbonic Anhydrase IX",
  "venue": "Preprint",
  "year": 2026,
  "doi": "10.64898/2026.08.25.747051",
  "authors": [
   "Ritwika Dey",
   "Dulal Mondal",
   "Debayan Chakraborty",
   "Srabani Taraphder"
  ],
  "type": "Preprint",
  "topic": "Glycosylation"
 },
 {
  "id": "p4",
  "title": "Enhanced Sampling and Conformation-Dependent pKa of Histidine Side Chains: A Case Study in Human Carbonic Anhydrase II",
  "venue": "Journal of Chemical Theory and Computation",
  "year": 2025,
  "doi": "10.1021/acs.jctc.5c00529",
  "authors": [
   "Dulal Mondal",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p5",
  "title": "Effect of Glycosylation on the Reorganization at the Active Site of Human Carbonic Anhydrase IX",
  "venue": "ChemPhysChem",
  "year": 2025,
  "doi": "10.1002/cphc.202500573",
  "authors": [
   "Ritwika Dey",
   "Kriti Shukla",
   "Arunendu Das",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Glycosylation"
 },
 {
  "id": "p6",
  "title": "Structure and non-reactive dynamics of the dimeric catalytic domain of human carbonic anhydrase IX",
  "venue": "Chemical Physics Impact",
  "year": 2024,
  "doi": "10.1016/j.chphi.2024.100625",
  "authors": [
   "Divya Rai",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p7",
  "title": "Molecular Modeling of Glycosylated Catalytic Domain of Human Carbonic Anhydrase IX",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2024,
  "doi": "10.1021/acs.jpcb.4c03514",
  "authors": [
   "Ritwika Dey",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Glycosylation"
 },
 {
  "id": "p8",
  "title": "Dynamics of an inhibitor at and away from an out-of-active site binding location in human carbonic anhydrase II",
  "venue": "Chemical Physics Impact",
  "year": 2023,
  "doi": "10.1016/j.chphi.2023.100329",
  "authors": [
   "Satyajit Khatua",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Inhibitors & binding"
 },
 {
  "id": "p9",
  "title": "pH-Dependent Structure and Dynamics of the Catalytic Domains of Human Carbonic Anhydrase II and IX",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2023,
  "doi": "10.1021/acs.jpcb.3c04721",
  "authors": [
   "Divya Rai",
   "Dulal Mondal",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p10",
  "title": "A Case Study on the Use of Binding Free Energies to Screen Inhibitors of Human Carbonic Anhydrase II",
  "venue": "ChemPhysChem",
  "year": 2023,
  "doi": "10.1002/cphc.202200770",
  "authors": [
   "Satyajit Khatua",
   "Tanusri De Bhowmik",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Inhibitors & binding"
 },
 {
  "id": "p11",
  "title": "In silico approaches to biomacromolecules through conformational dynamics and catalysis",
  "venue": "In silico Approaches to Macromolecular Chemistry",
  "year": 2023,
  "doi": "10.1016/b978-0-323-90995-2.00016-3",
  "authors": [
   "Divya Rai",
   "Satyajit Khatua",
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Chapter",
  "topic": "Liquids & theory"
 },
 {
  "id": "p12",
  "title": "In the footsteps of an inhibitor unbinding from the active site of human carbonic anhydrase II",
  "venue": "Journal of Biomolecular Structure and Dynamics",
  "year": 2022,
  "doi": "10.1080/07391102.2022.2048075",
  "authors": [
   "Satyajit Khatua",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Inhibitors & binding"
 },
 {
  "id": "p13",
  "title": "Nonlinear Reaction Coordinate of an Enzyme Catalyzed Proton Transfer Reaction",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2022,
  "doi": "10.1021/acs.jpcb.1c08760",
  "authors": [
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p14",
  "title": "Structure and Dynamics of the Isozymes II and IX of Human Carbonic Anhydrase",
  "venue": "ACS Omega",
  "year": 2022,
  "doi": "10.1021/acsomega.2c03356",
  "authors": [
   "Divya Rai",
   "Satyajit Khatua",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p15",
  "title": "Molecular modelling of two coordination states of Zn(II) ion at the active site of human carbonic anhydrase II",
  "venue": "Chemical Physics",
  "year": 2021,
  "doi": "10.1016/j.chemphys.2021.111281",
  "authors": [
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p16",
  "title": "Coordination Dynamics of Zinc Triggers the Rate Determining Proton Transfer in Human Carbonic Anhydrase II",
  "venue": "ChemPhysChem",
  "year": 2020,
  "doi": "10.1002/cphc.202000177",
  "authors": [
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p17",
  "title": "Novel thiazoline-phenothiazine based “push-pull” molecules as fluorescent probes for volatile acids detection",
  "venue": "Journal of Photochemistry and Photobiology A: Chemistry",
  "year": 2020,
  "doi": "10.1016/j.jphotochem.2020.112509",
  "authors": [
   "Shweta Chaudhary",
   "Madhubani Mukherjee",
   "Tanmoy K. Paul",
   "Srabani Taraphder",
   "Marilyn D. Milton"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p18",
  "title": "Orthogonal order parameters to model the reaction coordinate of an enzyme catalyzed reaction",
  "venue": "Journal of Molecular Graphics and Modelling",
  "year": 2019,
  "doi": "10.1016/j.jmgm.2019.03.023",
  "authors": [
   "Sanjib Paul",
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p19",
  "title": "Reaction Coordinate, Free Energy, and Rate of Intramolecular Proton Transfer in Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2018,
  "doi": "10.1021/acs.jpcb.7b10713",
  "authors": [
   "Sanjib Paul",
   "Tanmoy Kumar Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p20",
  "title": "Novel Phenothiazine‐ 5 ‐oxide Based Push‐Pull Molecules: Synthesis and Fine‐Tuning of Electronic, Optical and Thermal Properties",
  "venue": "ChemistrySelect",
  "year": 2018,
  "doi": "10.1002/slct.201800131",
  "authors": [
   "Shweta Chaudhary",
   "Madhubani Mukherjee",
   "Tanmoy K. Paul",
   "Swati Bishnoi",
   "Srabani Taraphder",
   "Marilyn D. Milton"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p21",
  "title": "Unfolding intermediates of the mutant His-107-Tyr of human carbonic anhydrase II",
  "venue": "Journal of Chemical Sciences",
  "year": 2017,
  "doi": "10.1007/s12039-017-1279-1",
  "authors": [
   "Srabani Taraphder",
   "Puspita Halder",
   "Tanmoy Kumar Paul",
   "Satyajit Khatua"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p22",
  "title": "Small Nonplanar Phenothiazine‐ 5 ‐oxide‐Based Molecules: Structural Characterization, Photophysical, Thermal and Computational Studies",
  "venue": "ChemistrySelect",
  "year": 2017,
  "doi": "10.1002/slct.201700279",
  "authors": [
   "Swati Bishnoi",
   "Marilyn Daisy Milton",
   "Tanmoy Kumar Paul",
   "Arun Kumar Pal",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p23",
  "title": "Functionalized single walled carbon nanotubes as template for water storage device",
  "venue": "Chemical Physics",
  "year": 2016,
  "doi": "10.1016/j.chemphys.2016.09.013",
  "authors": [
   "Sanjib Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Confined water"
 },
 {
  "id": "p24",
  "title": "Identification of putative unfolding intermediates of the mutant His‐107‐tyr of human carbonic anhydrase II in a multidimensional property space",
  "venue": "Proteins: Structure, Function, and Bioinformatics",
  "year": 2016,
  "doi": "10.1002/prot.24980",
  "authors": [
   "Puspita Halder",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p25",
  "title": "Coupling Protein Dynamics with Proton Transport in Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2016,
  "doi": "10.1021/acs.jpcb.6b02166",
  "authors": [
   "Srabani Taraphder",
   "C. Mark Maupin",
   "Jessica M. J. Swanson",
   "Gregory A. Voth"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p26",
  "title": "Determination of the Reaction Coordinate for a Key Conformational Fluctuation in Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2015,
  "doi": "10.1021/acs.jpcb.5b03655",
  "authors": [
   "Sanjib Paul",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p27",
  "title": "Free energies of proton transfer by polar amino acid sidechain analogues anchored to the outer wall of single walled carbon nanotubes",
  "venue": "Computational and Theoretical Chemistry",
  "year": 2014,
  "doi": "10.1016/j.comptc.2013.10.022",
  "authors": [
   "T.G. Abi",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p28",
  "title": "Structure and dynamics of water inside endohedrally functionalized carbon nanotubes",
  "venue": "The Journal of Chemical Physics",
  "year": 2014,
  "doi": "10.1063/1.4873695",
  "authors": [
   "Sanjib Paul",
   "T. G. Abi",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Confined water"
 },
 {
  "id": "p29",
  "title": "Proton affinity of polar amino acid sidechain analogues anchored to the outer wall of single walled carbon nanotubes",
  "venue": "Computational and Theoretical Chemistry",
  "year": 2013,
  "doi": "10.1016/j.comptc.2013.02.001",
  "authors": [
   "T.G. Abi",
   "Tarak Karmakar",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p30",
  "title": "Proton transfer reactions in carbon nanotubes endohedrally functionalized with selected polar amino acid sidechains",
  "venue": "Chemical Physics",
  "year": 2012,
  "doi": "10.1016/j.chemphys.2012.06.014",
  "authors": [
   "T.G. Abi",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p31",
  "title": "Modeling the structure and proton transfer pathways of the mutant His-107-Tyr of human carbonic anhydrase II",
  "venue": "Journal of Molecular Modeling",
  "year": 2012,
  "doi": "10.1007/s00894-012-1549-2",
  "authors": [
   "Puspita Halder",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p32",
  "title": "Chemical Rescue of Enzymes: Proton Transfer in Mutants of Human Carbonic Anhydrase II",
  "venue": "Journal of the American Chemical Society",
  "year": 2011,
  "doi": "10.1021/ja1097594",
  "authors": [
   "C. Mark Maupin",
   "Norberto Castillo",
   "Srabani Taraphder",
   "Chingkuang Tu",
   "Robert McKenna",
   "David N. Silverman",
   "Gregory A. Voth"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p33",
  "title": "Role of protein motions on proton transfer pathways in human carbonic anhydrase II",
  "venue": "Biochimica et Biophysica Acta (BBA) - Proteins and Proteomics",
  "year": 2010,
  "doi": "10.1016/j.bbapap.2009.09.004",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p34",
  "title": "Transition Path Sampling Study of the Conformational Fluctuation of His-64 in Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2009,
  "doi": "10.1021/jp9010982",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Enzyme dynamics"
 },
 {
  "id": "p35",
  "title": "Free energies of supercritical solvation from molecular dynamics simulation and integral equation studies",
  "venue": "Physica A: Statistical Mechanics and its Applications",
  "year": 2009,
  "doi": "10.1016/j.physa.2008.12.061",
  "authors": [
   "Tapas R. Kunor",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p36",
  "title": "Proton Affinities of Some Amino Acid Side Chains in a Restricted Environment",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2009,
  "doi": "10.1021/jp808606b",
  "authors": [
   "T. G. Abi",
   "Amit Anand",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p37",
  "title": "A Theoretical Study on the Detection of Proton Transfer Pathways in Some Mutants of Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2008,
  "doi": "10.1021/jp0757309",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p38",
  "title": "Identification of Proton-Transfer Pathways in Human Carbonic Anhydrase II",
  "venue": "The Journal of Physical Chemistry B",
  "year": 2007,
  "doi": "10.1021/jp073499t",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p39",
  "title": "Effect of electrostatic interactions on the formation of proton transfer pathways in human carbonic anhydrase II",
  "venue": "Journal of Chemical Sciences",
  "year": 2007,
  "doi": "10.1007/s12039-007-0068-7",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p40",
  "title": "Direct and indirect correlations in low density supercritical Lennard-Jones fluids",
  "venue": "Physica A: Statistical Mechanics and its Applications",
  "year": 2007,
  "doi": "10.1016/j.physa.2007.04.114",
  "authors": [
   "Tapas R. Kunor",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p41",
  "title": "Proton transfer pathways in the mutant His‐64–Ala of human carbonic anhydrase II",
  "venue": "Biopolymers",
  "year": 2006,
  "doi": "10.1002/bip.20516",
  "authors": [
   "Arijit Roy",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p42",
  "title": "Bridge functions near the liquid-vapor coexistence curve in binary Lennard-Jones mixtures",
  "venue": "Physical Review E",
  "year": 2006,
  "doi": "10.1103/physreve.74.011201",
  "authors": [
   "Tapas R. Kunor",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p43",
  "title": "Molecular dynamics study of the density and temperature dependence of bridge functions in normal and supercritical Lennard-Jones fluids",
  "venue": "Physical Review E",
  "year": 2005,
  "doi": "10.1103/physreve.72.031201",
  "authors": [
   "Tapas R. Kunor",
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 },
 {
  "id": "p44",
  "title": "Protein Side-Chain Motion and Hydration in Proton-Transfer Pathways. Results for Cytochrome P450cam",
  "venue": "Journal of the American Chemical Society",
  "year": 2003,
  "doi": "10.1021/ja016860c",
  "authors": [
   "Srabani Taraphder",
   "Gerhard Hummer"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p45",
  "title": "Dynamic proton transfer pathways in proteins: role of sidechain conformational fluctuations",
  "venue": "Physica A: Statistical Mechanics and its Applications",
  "year": 2003,
  "doi": "10.1016/s0378-4371(02)01430-9",
  "authors": [
   "Srabani Taraphder",
   "Gerhard Hummer"
  ],
  "type": "Journal",
  "topic": "Proton transfer"
 },
 {
  "id": "p46",
  "title": "A molecular theory for the rank dependence of orientational relaxation in Brownian dipolar lattice",
  "venue": "The Journal of Chemical Physics",
  "year": 1998,
  "doi": "10.1063/1.477106",
  "authors": [
   "Srabani Taraphder"
  ],
  "type": "Journal",
  "topic": "Liquids & theory"
 }
];
