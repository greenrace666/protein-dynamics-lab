# Bun — always use Bun

This project uses **Bun 1.4+**. Never use `npm`, `npx`, `yarn`, `pnpm`, or `node`. Use `bunx`, not `npx`.

## Bun subcommands

- Install: `bun install`
- Add / remove: `bun add <pkg>` · `bun add -d <pkg>` · `bun remove <pkg>`
- Run scripts: `bun run <script>`
- Run a file: `bun <file>`
- Run a package binary: `bunx <bin>`
- Typecheck (`tsc --noEmit`): `bun check` · `bun run check`
- Lint (`eslint .`): `bun lint` · `bun run lint`
- Format (`prettier --write .`): `bun run format` · `bun fmt`
- Test: `bun run test` (vitest + jsdom; native `bun test` is not used)
- Build: `bun run build`

Always use **bun** for typecheck, lint, format, and test.
