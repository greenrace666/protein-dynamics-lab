/**
 * Markdown views of every page, built from the same data the React routes render.
 *
 * One builder per page keeps the page's prose, headings and links in step with the
 * site itself — a fact only ever lives in `site-data.ts`, `research.ts` or
 * `publications.ts`, and both the page and its Markdown read it from there.
 *
 * Consumers:
 *  - `src/server.ts` serves these at `/md/<page>` and `/<page>.md`.
 *  - The same wrapper exposes the text from a page's own URL when a client asks for
 *    `Accept: text/markdown`, so a chatbot can fetch any page as Markdown.
 *  - "Open in chat" hands this text to an outside assistant as its prompt.
 */
import { LAB, MEMBERS, PI, COURSES } from "@/lib/site-data";
import { THEMES } from "@/lib/research";
import { publications } from "@/lib/publications";
import { resolveCitation } from "@/lib/citations";

export type PageSlug =
  "" | "research" | "pi" | "team" | "publications" | "teaching" | "contact" | "play";

/** Pages that have a Markdown form, in nav order. */
export const MD_PAGES: { slug: PageSlug; path: string; label: string }[] = [
  { slug: "", path: "/", label: "Home" },
  { slug: "research", path: "/research", label: "Research" },
  { slug: "pi", path: "/pi", label: "PI" },
  { slug: "team", path: "/team", label: "Team" },
  { slug: "publications", path: "/publications", label: "Publications" },
  { slug: "teaching", path: "/teaching", label: "Teaching & Media" },
  { slug: "contact", path: "/contact", label: "Contact & Join" },
  { slug: "play", path: "/play", label: "Play" },
];

export function isPageSlug(s: string): s is PageSlug {
  return MD_PAGES.some((p) => p.slug === s);
}

const labelFor = (slug: PageSlug) => MD_PAGES.find((p) => p.slug === slug)?.label ?? "Home";

const abs = (origin: string, path: string) => `${origin}${path === "/" ? "/" : path}`;

function frontMatter(slug: PageSlug, origin: string) {
  const path = MD_PAGES.find((p) => p.slug === slug)?.path ?? "/";
  return [
    "---",
    `title: "${LAB.name} — ${labelFor(slug)}"`,
    `source: ${abs(origin, path)}`,
    "---",
    "",
  ].join("\n");
}

/** The lab identity block appended to every page. */
function footer(origin: string) {
  return [
    "---",
    "",
    `## About ${LAB.name}`,
    "",
    LAB.tagline,
    "",
    `- **Address:** ${LAB.address}`,
    `- **Email:** ${LAB.email}`,
    `- **Homepage:** ${origin}`,
    `- **Markdown index:** ${origin}/llms.txt`,
    "",
  ].join("\n");
}

function home(origin: string) {
  const course = COURSES[0];
  const lines: string[] = [
    "# Protein Dynamics Laboratory",
    "",
    `> ${LAB.tagline}`,
    "",
    `We are the research group of **${PI.name}** in the Department of Chemistry, IIT Kharagpur. We simulate the rare events that let enzymes work: protons hopping along water wires, a single histidine switching conformation a million times a second, sugar coats rewiring an active site, and inhibitors slipping in and out of a binding pocket.`,
    "",
    "## What we study",
    "",
  ];
  for (const t of THEMES) {
    lines.push(`### ${t.title}`, "", t.hook, "");
    for (const p of t.points) lines.push(`- ${p}`);
    lines.push("");
  }
  lines.push(
    "## Live in 3D",
    "",
    "The homepage embeds an interactive Mol* view of human carbonic anhydrase IX (PDB [6FE2](https://www.rcsb.org/structure/6FE2)), one of the enzymes our group studies, with markers on its catalytic zinc site and proton-shuttle network.",
    "",
    "## The PI",
    "",
    `**${PI.name}** — ${PI.title}.`,
    "",
    PI.summary,
    "",
    "| Metric | Value |",
    "| --- | --- |",
    ...PI.stats.map((s) => `| ${s.label} | ${s.value} |`),
    "",
    `Read more: [Prof. Taraphder's profile](${origin}/pi)`,
    "",
    "## Team",
    "",
    `The lab currently has ${MEMBERS.filter((m) => m.role === "Postdoctoral Fellow").length} postdoctoral fellows and ${MEMBERS.filter((m) => m.role === "PhD Scholar").length} PhD scholars.`,
    "",
    ...MEMBERS.map((m) => `- **${m.name}** (${m.role}) — ${m.project}`),
    "",
    "## Latest papers",
    "",
    ...publications
      .slice(0, 5)
      .map((p) => `- ${p.year} — [${p.title}](https://doi.org/${p.doi}) — *${p.venue}*`),
    "",
    `All ${publications.length} publications: [${origin}/publications](${origin}/publications)`,
    "",
  );
  if (course) {
    lines.push(
      "## Teaching",
      "",
      `Prof. Taraphder teaches free NPTEL courses, including *${course.title}* — ${course.blurb}`,
      "",
      `- [${course.title}](${course.nptel})`,
      "",
    );
  }
  lines.push(
    "## Find us",
    "",
    LAB.address,
    "",
    `- [Map](${LAB.mapLink})`,
    `- [Contact & how to join](${origin}/contact)`,
    "",
  );
  return lines.join("\n");
}

function research() {
  const lines: string[] = [
    "# Research — enzymes in motion, explained in pictures",
    "",
    "Our workflow: **structure** from the Protein Data Bank → **simulate** with classical and accelerated molecular dynamics → sample **rare events** with transition path sampling → build **free-energy landscapes** and Markov state models → learn **reaction coordinates** with machine learning.",
    "",
  ];
  for (const theme of THEMES) {
    lines.push(`## ${theme.title}`, "", theme.hook, "");
    for (const point of theme.points) lines.push(`- ${point}`);
    for (const step of theme.steps) {
      const c = step.citation ? resolveCitation(step.citation, publications) : null;
      lines.push("", `### ${step.caption}`, "");
      lines.push(
        c
          ? `From [${c.title}](https://doi.org/${c.doi}) — ${c.venue} ${c.year}.`
          : "Structure image from the RCSB PDB.",
      );
    }
    const papers = publications.filter((p) => p.topic === theme.topic).slice(0, 3);
    if (papers.length) {
      lines.push("", "**Read more**", "");
      for (const p of papers) lines.push(`- ${p.year} — [${p.title}](https://doi.org/${p.doi})`);
    }
    lines.push("");
  }
  lines.push("## Conference posters", "");
  lines.push(
    "- *WATOC 2025, Oslo* — Effect of glycosylation on the conformational dynamics of the catalytic domain of human carbonic anhydrase IX.",
    "- *The enzyme mechanism of human carbonic anhydrase II* — Tanmoy Kumar Paul & Srabani Taraphder.",
    "- *Long-range hydrogen transfer in proteins* — L. Roy & S. Taraphder.",
    "",
  );
  return lines.join("\n");
}

function pi() {
  return [
    `# ${PI.name}`,
    "",
    `*${PI.title}*`,
    "",
    PI.summary,
    "",
    "| Metric | Value |",
    "| --- | --- |",
    ...PI.stats.map((s) => `| ${s.label} | ${s.value} |`),
    "",
    "## Career",
    "",
    "| Years | Role | Place |",
    "| --- | --- | --- |",
    ...PI.timeline.map((t) => `| ${t.year} | ${t.title} | ${t.place} |`),
    "",
    "## Honours",
    "",
    ...PI.awards.map((a) => `- ${a}`),
    "",
    "## Research interests",
    "",
    ...PI.interests.map((i) => `- ${i}`),
    "",
    "## NPTEL courses",
    "",
    ...COURSES.flatMap((c) => [
      `### ${c.title}`,
      "",
      c.blurb,
      "",
      `- [NPTEL course page](${c.nptel})`,
      ...(c.playlist
        ? [`- [YouTube playlist](https://www.youtube.com/playlist?list=${c.playlist})`]
        : []),
      "",
    ]),
    "## CV",
    "",
    `- [Download the bio-sketch (PDF)](${PI.cv})`,
    `- [Original on the IIT Kharagpur site](${PI.cvSource})`,
    "",
    "## Links",
    "",
    ...PI.links.map((l) => `- [${l.label}](${l.href})`),
    "",
  ].join("\n");
}

function team() {
  const lines: string[] = [
    "# Team — meet the lab",
    "",
    "Chemists and physicists who simulate enzymes. Prospective members: see the Contact & Join page.",
    "",
    "## Group leader",
    "",
    `### ${PI.name}`,
    "",
    `*${PI.title}*`,
    "",
  ];
  for (const role of ["Postdoctoral Fellow", "PhD Scholar"] as const) {
    lines.push(`## ${role === "PhD Scholar" ? "PhD scholars" : "Postdoctoral fellows"}`, "");
    for (const m of MEMBERS.filter((m) => m.role === role)) {
      lines.push(`### ${m.name}`, "", `**Project:** ${m.project}`, "", "**Education**", "");
      for (const e of m.education) lines.push(`- ${e}`);
      if (m.highlights.length) {
        lines.push("", "**Highlights**", "");
        for (const h of m.highlights) lines.push(`- ${h}`);
      }
      if (m.socials.length) {
        lines.push("", "**Links:** " + m.socials.map((s) => `[${s.kind}](${s.href})`).join(" · "));
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}

function pubs() {
  const lines: string[] = [
    "# Publications",
    "",
    `${publications.length} works from the group, newest first. Each links to its DOI.`,
    "",
  ];
  let year = 0;
  for (const p of publications) {
    if (p.year !== year) {
      year = p.year;
      lines.push(`## ${year}`, "");
    }
    const authors = p.authors.map((a) => (a.includes("Taraphder") ? `**${a}**` : a)).join(", ");
    lines.push(
      `- **${p.title}** — ${authors}. *${p.venue}* (${p.year}), ${p.type.toLowerCase()}. DOI: [${p.doi}](https://doi.org/${p.doi}) · topic: ${p.topic}`,
    );
  }
  lines.push("");
  return lines.join("\n");
}

const NEWS = [
  "2026 — Dulal Mondal's paper on the protonation of the catalytic histidine published in J. Chem. Sci.",
  "2026 — Sudipti Priyadarsinee publishes inhibitor-unbinding work in Chem. Phys. Impact and PCCP.",
  "2025 — Ritwika Dey and Kriti Shukla present CA IX glycosylation work at WATOC 2025, Oslo.",
  "2025 — ChemPhysChem paper on glycosylation and active-site reorganisation in CA IX.",
  "2025 — JCTC paper on enhanced sampling and conformation-dependent pKa of histidine.",
  "2024 — Prof. Taraphder receives the Professor A. K. Chandra Memorial Award.",
];

function teaching() {
  return [
    "# Teaching & Media",
    "",
    "Free NPTEL courses taught by Prof. Taraphder, plus news from the lab.",
    "",
    "## NPTEL courses",
    "",
    ...COURSES.flatMap((c) => [
      `### ${c.title}`,
      "",
      c.blurb,
      "",
      `- [NPTEL course page](${c.nptel})`,
      ...(c.playlist
        ? [`- [YouTube playlist](https://www.youtube.com/playlist?list=${c.playlist})`]
        : []),
      "",
    ]),
    "## Lab news",
    "",
    ...NEWS.map((n) => `- ${n}`),
    "",
    "## IIT Kharagpur",
    "",
    "India's first IIT, founded in 1951. The Department of Chemistry hosts the lab, and simulations run on the institute's PARAM Shakti supercomputer.",
    "",
    "- [iitkgp.ac.in](https://www.iitkgp.ac.in)",
    "- [IIT Kharagpur on X](https://x.com/IITKgp)",
    "- [IIT Kharagpur on LinkedIn](https://www.linkedin.com/school/indian-institute-of-technology-kharagpur)",
    "",
    "## ACS talk",
    "",
    "Prof. Taraphder's talk on rare dynamics of enzyme-catalysed reactions, combining transition path sampling with machine learning.",
    "",
    "- [Watch on ACS](https://acs.digitellinc.com/b/sp/srabani-taraphder-285360)",
    "",
  ].join("\n");
}

function contact() {
  return [
    "# Contact & Join",
    "",
    "## Visit us",
    "",
    `**${LAB.address}**`,
    "",
    `- **Email:** ${LAB.email}`,
    `- [Open in Google Maps](${LAB.mapLink})`,
    `- [Coordinates](https://www.google.com/maps?q=${LAB.mapLatLng})`,
    "",
    "## PhD students",
    "",
    "Prospective PhD students join through IIT Kharagpur's official admissions process, not through a standing opening on this site.",
    "",
    "1. Check eligibility: M.Sc. in Chemistry or a related field with a valid national fellowship or test (CSIR/UGC-NET JRF, GATE, INSPIRE, etc.).",
    "2. Apply online through the IIT Kharagpur Rolling PhD Admissions, choosing the Department of Chemistry: https://erp.iitkgp.ac.in/SoapRegistration/",
    "3. Shortlisted candidates take the department's written test and/or interview.",
    "",
    "## Postdoctoral fellows",
    "",
    "1. Look at IIT Kharagpur's Institute Post-Doctoral Fellowship calls, or national schemes such as the ANRF National Post-Doctoral Fellowship.",
    "2. Email Prof. Taraphder with your CV and a short research statement before applying.",
    "3. Apply through the scheme's official process with the lab as host.",
    "",
    `Contact: ${LAB.email}`,
    "",
  ].join("\n");
}

function play() {
  return [
    "# Play: fold a protein",
    "",
    "A small in-browser folding puzzle. Proteins fold so their water-hating parts hide together in the middle.",
    "",
    "1. Tap a glowing square next to the last bead to grow the chain.",
    "2. Red H beads hate water. Make them touch — each new contact scores −1.",
    "3. Lower energy is better. Match the best-known score to win.",
    "",
  ].join("\n");
}

/** Build the full Markdown document for one page. */
export function pageMarkdown(slug: PageSlug, origin: string): string {
  const body = (() => {
    switch (slug) {
      case "research":
        return research();
      case "pi":
        return pi();
      case "team":
        return team();
      case "publications":
        return pubs();
      case "teaching":
        return teaching();
      case "contact":
        return contact();
      case "play":
        return play();
      default:
        return home(origin);
    }
  })();
  return `${frontMatter(slug, origin)}\n${body}\n${footer(origin)}`;
}

const pageSummary = (slug: PageSlug) => {
  switch (slug) {
    case "research":
      return "Proton transfer in carbonic anhydrase, glycosylation of CA IX, active-site water networks and inhibitor unbinding.";
    case "pi":
      return "Prof. Srabani Taraphder — education, career, awards, research interests and NPTEL courses.";
    case "team":
      return "PhD scholars and postdoctoral fellows, with projects, education and links.";
    case "publications":
      return "List of papers, chapters and preprints with DOIs.";
    case "teaching":
      return "NPTEL thermodynamics courses and lab news.";
    case "contact":
      return "Address, map, and how to join via IIT Kharagpur admissions.";
    case "play":
      return "Protein folding mini-game.";
    default:
      return "Overview, 3D view of carbonic anhydrase IX (PDB 6FE2), team and latest papers.";
  }
};

/** Minimal `llms.txt`: summary plus links, as llmstxt.org defines. Under 2,000 words. */
export function llmsTxt(origin: string): string {
  const lines = [
    `# ${LAB.name}, IIT Kharagpur`,
    "",
    `> Research group of ${PI.name} (Department of Chemistry, IIT Kharagpur) simulating enzyme dynamics, proton transfer, rare events and glycosylation in human carbonic anhydrases.`,
    "",
    `${LAB.address}. Email: ${LAB.email}`,
    "",
    "Every page is available as Markdown: append `.md` to any page URL, or send `Accept: text/markdown`.",
    "",
    "## Pages",
    "",
  ];
  for (const p of MD_PAGES) {
    // Home's path is the bare origin, whose Markdown form is `/index.md`.
    const pageUrl = p.path === "/" ? `${origin}/index.md` : `${abs(origin, p.path)}.md`;
    lines.push(`- [${p.label}](${pageUrl}): ${pageSummary(p.slug)}`);
  }
  lines.push("", "## Optional", "");
  lines.push("- [Markdown index](/md): every page's Markdown in one place.");
  lines.push("");
  return lines.join("\n");
}

/** Markdown response headers shared by every exporter. */
export const MARKDOWN_HEADERS = {
  "content-type": "text/markdown; charset=utf-8",
  "cache-control": "public, max-age=300",
} as const;
