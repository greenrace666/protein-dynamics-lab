# Protein Dynamics Laboratory — IIT Kharagpur

Interactive website for the Protein Dynamics Laboratory of **Prof. Srabani Taraphder**,
Department of Chemistry, IIT Kharagpur.

The site is a TanStack Start application: eight routed pages, a 3D Mol\* view of the
catalytic site of PDB **6FE2**, publication figures, a self-advancing team strip, and a
Markdown form of every page that can be handed directly to an AI assistant.

## Stack

- [TanStack Start](https://tanstack.com/start) + TanStack Router, React 19, TypeScript
- [shadcn/ui](https://ui.shadcn.com/) components with Tailwind CSS v4
- [Motion](https://motion.dev/) for animation, [Lenis](https://lenis.darkroom.engineering/) for smooth scroll
- [PDBe Mol\*](https://www.ebi.ac.uk/pdbe/pdbe-molstar) for the structure viewer
- [Bun](https://bun.sh/) for install, dev, build, typecheck, lint, format and tests

## Commands

All tooling goes through Bun:

```sh
bun install        # install dependencies
bun run dev        # local dev server
bun run check      # TypeScript, no emit
bun run lint       # ESLint
bun run format     # Prettier
bun run test       # Vitest
bun run build      # production build
bun run preview    # serve the built Cloudflare worker locally
```

## Routes

| Route           | Contents                                                                                |
| --------------- | --------------------------------------------------------------------------------------- |
| `/`             | Hero filmstrip, live 6FE2 active-site tour, research grid, team carousel, latest papers |
| `/research`     | Figure-first research stories with paper citations and full posters                     |
| `/pi`           | PI profile, career, awards, NPTEL playlists, embedded CV                                |
| `/team`         | Postdoctoral fellows and PhD scholars, with projects, education and links               |
| `/publications` | Searchable, year-grouped publication list with DOI links                                |
| `/teaching`     | NPTEL courses, lab news, IIT Kharagpur and ACS links                                    |
| `/contact`      | Address, map, and IIT KGP PhD/postdoc admission instructions                            |
| `/play`         | In-browser protein-folding mini-game                                                    |

## Content

The site is data-driven; pages and their Markdown mirrors read from the same sources:

- `src/lib/site-data.ts` — lab identity, navigation, members, PI, courses
- `src/lib/publications.ts` — publications
- `src/lib/research.ts` — research themes, figures and captions
- `src/lib/citations.ts` — the paper behind each research figure
- `src/lib/markdown.ts` — Markdown form of every page

## Bots, LLMs and "Open in chat"

There is no in-site "Ask the lab" assistant. Each page can be read or handed to an
outside assistant instead:

- `/llms.txt` — the Markdown index for LLM crawlers
- `/<page>.md` and `/md/<page>` — Markdown for any page (for example `/research.md`)
- `Accept: text/markdown` on any page URL — same page selected by content type
- `/sitemap.xml` — sitemap of the eight public pages
- the header's **Open in chat** menu sends the current page, as Markdown, to ChatGPT,
  Claude, Perplexity or T3 Chat; the copy button copies the same Markdown

## 3D structure view

`src/components/site/molstar-viewer.tsx` loads PDB 6FE2 from the PDBe model server,
highlights chain A and renders the other three chains as faint ghosts, relaxes Mol\*
camera clipping, and projects HTML callouts for the active-site residues and the zinc
ion. The tour steps and their copy live in `TOUR` in the same file.

## Tests

`src/test/fold.test.ts`, `src/test/molstar-clipping.test.ts`,
`src/test/markdown.test.ts` and `src/test/app-routing.test.tsx` cover the folding
rules, the Mol\* clipping fix, the Markdown/LLM contract and client-side routing.
