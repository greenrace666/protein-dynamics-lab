# Protein Dynamics Laboratory — website plan

## Visual direction
"Molecular depth": layered glass panels floating over an interactive animated background of drifting atoms and bonds that react to the cursor/touch (inspired by mrc.iisc, but our own). Deep ink-blue dark mode and warm paper light mode, one vivid accent (enzyme teal) plus a playful secondary (amber). Small hand-drawn cartoon markers (arrows, speech bubbles, a mascot "proton") used only to steer attention. Smooth inertial scrolling, motion-driven reveals, reduced-motion respected.

## Menu (8 items)
1. Home
2. Research
3. PI — Dr. Srabani Taraphder
4. Team
5. Publications
6. Teaching & Media (NPTEL playlists, talks)
7. Contact & Join
8. Play — Foldit (last)

## Pages
**Home**
- Auto-sliding group photo carousel with 3D parallax: cut-out people in front, large lab name text between layers, background behind; tilt follows cursor/gyroscope.
- Mol* viewer of PDB 6FE2 zoomed on the catalytic site, hydrogen bonds shown, with floating cartoon callouts explaining residues and what the lab studies there; guided "tour" buttons.
- Snippet cards from every page: research themes, latest papers, PI highlight, team strip, NPTEL video, map.

**Research** — interactive visual cards per theme (e.g. proton transfer, enzyme dynamics, free-energy landscapes), each with figures from Dr. Taraphder's papers, short captions, step-through animations and optional live Mol* scenes.

**PI** — floating cut-out portrait with depth, timeline of education and positions, awards, research interests, embedded CV PDF (IIT KGP bio-sketch), NPTEL YouTube playlists, profile links (Google Scholar, ORCID, IIT KGP, LinkedIn).

**Team** — cards with cut-out photos, education, current project, email, and social icons; grouped PhD / Postdoc / Alumni.

**Publications** — searchable, filterable list (year, type, topic) with journal/DOI/Scholar logos and links, styled like the qsmlab reference.

**Teaching & Media** — NPTEL courses, YouTube embeds, talks, news.

**Contact & Join** — address, B103 Coral building map, email, and a clear guide that prospective PhD/postdoc candidates should apply through IIT Kharagpur's official admission routes (with links and steps), not through openings on this site.

**Play — Foldit** — see feasibility below.

## AI-native features
- Floating "Ask the lab" assistant and a contextual menu on selected text (explain, summarise, find related paper), answering from site content via the Lovable AI Gateway.
- Command-K site search across people, papers and research.
- Bot/LLM readable: server-rendered pages, per-page titles and descriptions, structured data (organization, person, scholarly article), sitemap, robots and llms.txt.

## Widgets
YouTube, Google Maps, X/LinkedIn/Scholar links, PDF embed, Mol* viewers.

## Content research
Gather facts from the IIT KGP bio-sketch PDF, IIT KGP department pages, Google Scholar/PubMed/ORCID, NPTEL, and members' public profiles. Anything not found is marked for you to fill in, never invented.

## Foldit feasibility
First step: inspect the foldit-org/foldit repository. It is a desktop game; if no web build exists, embedding it directly in a page is not possible. Fallback: a "Play Foldit" page with a launch/download card, short how-to-play guide, video and a small in-browser protein-folding mini-game of our own built on the same idea.

## What I need from you
Lab logo, group photos (cut-out people + backgrounds), cut-out PI portrait, member photos, and social links where known.

## Technical details
- TanStack Start, shadcn/ui, motion, TypeScript, bun for lint/format/typecheck.
- Mol* (molstar) loaded client-only; 6FE2 from RCSB; scripted camera focus on active-site residues, H-bond interactions, HTML overlay markers projected from 3D coordinates.
- Background: lightweight canvas particle network; parallax via motion scroll/pointer values.
- Content stored as typed data files (people, publications, research) so pages, search and AI share one source; no database needed at first.
- AI assistant via a server function calling the AI Gateway with site content as context.
- Mobile: single-column stacking, touch-friendly carousels, Mol* with tap markers, tested at portrait widths.
