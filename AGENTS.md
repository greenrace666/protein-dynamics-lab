<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules (Protein Dynamics Laboratory site)

- Site content (people, PI, courses) lives in src/lib/site-data.ts, publications in src/lib/publications.ts, research stories in src/lib/research.ts — pages, ⌘K search and the AI assistant all read these, so edit data there, not in pages.
- Mol* is loaded at runtime from the pdbe-molstar CDN inside a client-only lazy component (src/components/site/molstar-viewer.tsx); never import molstar on the server.
- The AI assistant goes through src/lib/ai.functions.ts → ai.server.ts with the AI Gateway SDK; site facts are injected as context, so it never needs a database.
- Folding game rules live in src/lib/fold.ts (pure TS, tested in src/test/fold.test.ts); the component only draws them.
- Background atoms canvas, Lenis smooth scroll and the AI button are mounted once in __root.tsx.
