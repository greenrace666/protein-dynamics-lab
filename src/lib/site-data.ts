import srabani from "@/assets/srabani.webp";
import kriti from "@/assets/kriti.webp";
import dulal from "@/assets/dulal.webp";
import sudipti from "@/assets/sudipti.webp";
import nikil from "@/assets/nikil.webp";
import nidhi from "@/assets/nidhi.webp";
import akhilesh from "@/assets/akhilesh.webp";

export const LAB = {
  name: "Protein Dynamics Laboratory",
  short: "PDL",
  tagline: "Watching enzymes move, one rare event at a time.",
  institute: "Department of Chemistry, IIT Kharagpur",
  address:
    "Lab B103, Coral Building, Department of Chemistry, Indian Institute of Technology Kharagpur, West Bengal 721302, India",
  email: "srabani@chem.iitkgp.ac.in",
  mapQuery: "Department of Chemistry, IIT Kharagpur, West Bengal 721302",
  // Exact pin for J C Ghosh and P C Ray Twin Science Block (Department of Chemistry)
  mapLatLng: "22.3215337,87.3155912",
  mapLink: "https://maps.app.goo.gl/hVp2psUne3SXaXVXA",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/pi", label: "PI" },
  { to: "/team", label: "Team" },
  { to: "/publications", label: "Publications" },
  { to: "/teaching", label: "Teaching & Media" },
  { to: "/contact", label: "Contact & Join" },
  { to: "/play", label: "Play" },
] as const;

export type SocialKind = "linkedin" | "scholar" | "orcid" | "email" | "x" | "researchgate" | "web";
export type Social = { kind: SocialKind; href: string };

export type Member = {
  slug: string;
  name: string;
  role: "PhD Scholar" | "Postdoctoral Fellow";
  photo?: string;
  education: string[];
  project: string;
  highlights: string[];
  socials: Social[];
};

const scholarSearch = (n: string) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${n}" Taraphder`)}`;

export const MEMBERS: Member[] = [
  {
    slug: "nidhi-awasthi",
    name: "Dr. Nidhi Awasthi",
    role: "Postdoctoral Fellow",
    photo: nidhi,
    education: ["Ph.D. (Chemistry)", "Institutional Post-Doctoral Fellow, IIT Kanpur (2023)"],
    project: "Biomolecular simulations of enzyme dynamics",
    highlights: ["Postdoctoral research in computational chemistry"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/dr-nidhi-awasthi-23734a221" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=RckMAYQAAAAJ&hl=en" },
      { kind: "researchgate", href: "https://www.researchgate.net/profile/Nidhi-Awasthi-4" },
    ],
  },
  {
    slug: "akhilesh-jaiswar",
    name: "Dr. Akhilesh Jaiswar",
    role: "Postdoctoral Fellow",
    photo: akhilesh,
    education: ["Ph.D., Department of Chemical Sciences, IISER Kolkata (2020–2026)"],
    project: "Free-energy simulations of metal ions and biomolecules",
    highlights: ["Atomistic and free-energy simulations of Mg²⁺–RNA interactions"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/akhilesh-jaiswar-a6431a325" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=1porELUAAAAJ&hl=en" },
      { kind: "researchgate", href: "https://www.researchgate.net/profile/Akhilesh-Jaiswar" },
    ],
  },
  {
    slug: "dulal-mondal",
    name: "Dulal Mondal",
    role: "PhD Scholar",
    photo: dulal,
    education: ["Ph.D., Department of Chemistry, IIT Kharagpur (2021–present)"],
    project:
      "Protonation and conformation-dependent pKa of the proton-shuttle histidine (His-64) in human carbonic anhydrase",
    highlights: ["J. Chem. Theory Comput. 2025", "J. Chem. Sci. 2026", "J. Phys. Chem. B 2023"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/dulal-mondal-b84250242" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=zY21U4EAAAAJ&hl=en" },
      { kind: "researchgate", href: "https://www.researchgate.net/profile/Dulal-Mondal" },
    ],
  },
  {
    slug: "sudipti-priyadarshini",
    name: "Sudipti Priyadarshini",
    role: "PhD Scholar",
    photo: sudipti,
    education: ["Ph.D., Department of Chemistry, IIT Kharagpur"],
    project:
      "Conformation-dependent unbinding of inhibitors from ribonuclease A and dinucleotide reactivity",
    highlights: ["Chem. Phys. Impact 2026", "Phys. Chem. Chem. Phys. 2026"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/sudipti-priyadarsinee-8721941a0/" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=JxhphUYAAAAJ&hl=en" },
      {
        kind: "researchgate",
        href: "https://www.researchgate.net/profile/Sudipti-Priyadarsinee-2",
      },
    ],
  },
  {
    slug: "kriti-shukla",
    name: "Kriti Shukla",
    role: "PhD Scholar",
    photo: kriti,
    education: [
      "Ph.D., Department of Chemistry, IIT Kharagpur (2023–present)",
      "IIT-JAM Chemistry 2020",
      "UGC Junior Research Fellowship 2022",
      "INSPIRE Scholar 2017",
    ],
    project:
      "Effect of glycosylation on the active-site water network and proton shuttle of human carbonic anhydrase IX",
    highlights: ["ChemPhysChem 2025", "Teaching Assistant, NPTEL", "Child Scientist Award 2015"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/kriti-shukla-kgpian" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=tLeKSukAAAAJ&hl=en" },
      { kind: "researchgate", href: "https://www.researchgate.net/profile/Kriti-Shukla" },
    ],
  },
  {
    slug: "nikil-krishna",
    name: "Nikil Krishna",
    role: "PhD Scholar",
    photo: nikil,
    education: [
      "Direct Ph.D., Department of Chemistry, IIT Kharagpur (2026–present)",
      "Undergraduate research, SASTRA University, Thanjavur",
      "Summer intern, Chemical Engineering, IIT Dharwad",
      "GATE AIR 14",
    ],
    project: "Computational structural biology, protein engineering and drug design",
    highlights: ["Protein engineering & drug-discovery pipelines", "Python for structural biology"],
    socials: [
      { kind: "linkedin", href: "https://www.linkedin.com/in/nikil-krishna-0b2a5b1bb" },
      { kind: "scholar", href: "https://scholar.google.com/citations?user=zFdaclwAAAAJ&hl=en" },
      { kind: "web", href: "https://nikilkrishna.netlify.app" },
    ],
  },
];

export const PI = {
  name: "Prof. Srabani Taraphder",
  title: "Professor, Department of Chemistry, IIT Kharagpur",
  photo: srabani,
  email: "srabani@chem.iitkgp.ac.in",
  // Self-hosted copy of the IIT KGP bio-sketch. The institute server sends
  // X-Frame-Options: SAMEORIGIN / CSP frame-ancestors 'self', so an embedded
  // Google Docs viewer (or any iframe) cannot fetch it from our origin.
  cv: "/srabani-taraphder-cv.pdf",
  cvSource: "https://www.iitkgp.ac.in/assets/bio_sketch/OTYwMjM=.pdf",
  summary:
    "Her group simulates rare dynamics of enzyme-catalysed reactions, aiming at a direct comparison of reaction free energies and kinetics between experiment and simulation. The group was the first in India to use transition path sampling, and combines it with machine learning to connect microsecond proton-transfer events to the fluctuating coordination of the catalytic Zn(II) ion in human carbonic anhydrase.",
  stats: [
    { value: "140+", label: "publications" },
    { value: "4,800+", label: "citations" },
    { value: "35", label: "h-index" },
    { value: "100+", label: "invited talks" },
  ],
  timeline: [
    {
      year: "1990",
      title: "B.Sc. Chemistry (Hons.)",
      place: "Presidency College, University of Calcutta",
    },
    { year: "1992", title: "M.S. Chemistry", place: "Indian Institute of Science, Bangalore" },
    {
      year: "1996",
      title: "Ph.D. Physical Chemistry (with Prof. Biman Bagchi)",
      place: "IISc Bangalore — molecular relaxation in dipolar liquids",
    },
    {
      year: "1995–96",
      title: "Visiting Fellow",
      place: "Harish-Chandra Research Institute, Allahabad",
    },
    { year: "1996–98", title: "Visiting Lecturer", place: "IIT Kharagpur" },
    { year: "1998–2007", title: "Assistant Professor", place: "IIT Kharagpur" },
    {
      year: "2000–01",
      title: "Visiting Fellow",
      place: "Laboratory of Chemical Physics, NIDDK, NIH, USA (with Gerhard Hummer)",
    },
    { year: "2007–11", title: "Associate Professor", place: "IIT Kharagpur" },
    {
      year: "2009–10",
      title: "IUSSTF Fellow & Visiting Scientist",
      place: "Henry Eyring Center for Theoretical Chemistry, University of Utah",
    },
    { year: "2011–now", title: "Professor", place: "Department of Chemistry, IIT Kharagpur" },
  ],
  awards: [
    "Professor A. K. Chandra Memorial Award (2024)",
    "INSA Teachers Award",
    "IUSSTF Fellowship (2009)",
    "Best Researcher Award, Global Physics Awards (2025)",
  ],
  interests: [
    "Rare-event simulation & transition path sampling",
    "Enzyme catalysis & proton transfer",
    "Free-energy landscapes & Markov state models",
    "Machine learning for reaction coordinates",
    "Glycosylation & protein dynamics",
    "Liquid-state theory",
  ],
  links: [
    {
      kind: "web" as const,
      label: "IIT KGP profile",
      href: "http://www.chemistry.iitkgp.ac.in/professor/srabani",
    },
    {
      kind: "scholar" as const,
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=fqJs-PYAAAAJ&hl=en",
    },
    {
      kind: "linkedin" as const,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/srabani-taraphder-b15b0944",
    },
    { kind: "email" as const, label: "Email", href: "mailto:srabani@chem.iitkgp.ac.in" },
  ],
};

export const COURSES = [
  {
    title: "Introduction to Molecular Thermodynamics",
    blurb:
      "Statistical mechanics applied to simple, real-world problems: from molecular models of solids, liquids and gases to their thermodynamic properties.",
    nptel: "https://nptel.ac.in/courses/104105088",
    playlist: "PLj_Alq7xw30nGQzJLOkdAEkVUq-8NA8V3",
  },
  {
    title: "Elementary Thermodynamics for All",
    blurb:
      "A friendly first course in the laws of thermodynamics for learners from any background.",
    nptel: "https://www.youtube.com/playlist?list=PL237gzZYZw7GIbvz4wqzftlxCoapT6swt",
    playlist: "PL237gzZYZw7GIbvz4wqzftlxCoapT6swt",
  },
];
