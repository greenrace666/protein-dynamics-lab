# Play section: embedding `foldit-org/foldit` as WebAssembly

**Date checked:** 2026-12-02 (and re-check at build time). Primary source:
DeepWiki for `foldit-org/foldit` (sections 1.1, 4.2, 4.3, 7.1), plus direct
inspection of the upstream repo. Build verified on this machine. **No browser
runtime test was performed.**

## Verdict (honest)

**Intended design — YES in principle.** `foldit-org/foldit` ("A new and
open-source Foldit engine, built in Rust", public, no project LICENSE file)
ships a first-class **WebAssembly shell, `foldit-web`** (`crates/foldit-web`):

- target `wasm32-unknown-unknown`, **nightly** Rust, `-Z build-std`, `wasm-bindgen
--target web`, `wasm-bindgen-rayon`, `wgpu`→`viso`, OPFS persistence;
- **not Emscripten**; renders to `<canvas id="foldit-canvas">`;
- build `cargo xtask build-web`, package `cargo xtask package-web` → static
  **`webview/dist`** (SolidJS UI + `pkg/foldit_web.js` + `foldit_web.wasm` +
  `coi-serviceworker.js` + game assets);
- JS lifecycle: `mod.default()` → `initThreadPool(navigator.hardwareConcurrency)`
  → `init()` → `new FolditApp()` → register `state_cb`/`response_cb` →
  `app.start(canvas)`; `mountCanvas(...)` wraps `app.start`. `foldit-gui` JSON
  wire protocol pushes per-tick deltas. (Docs say SolidJS vs React in places.)
- **No separate "embeddable widget" API is promised**; the packaged app is the
  integration. Standalone canvas mount is possible but you implement UI.

**Requires** (`foldit-web` needs `SharedArrayBuffer` → cross-origin isolation):

- `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy:
require-corp`, **or** shipped `coi-serviceworker.js` fallback;
- serve **same-origin**; Foldit uses **root-absolute** URLs
  (`/pkg/foldit_web.js`, `/coi-serviceworker.js`, `/game-assets/*`, `/plugins/*`,
  `/cacheServiceWorker.js`, `/foldit_logo.ico`, `/version.json`) → rewrite to
  subpath or re-map on server; Vite `base:'./'`, `/pkg/*` external;
- puzzle/level assets over HTTP (`assets/levels`, `assets/puzzle_setup`,
  `assets/view_presets`, `assets/residue_icons`, …; `game-assets` middleware is
  dev-only — production asset manifest not fully documented); no filesystem;
- GPU via `wgpu`; **no minimum WebGPU/WebGL version or browser matrix** in docs;
- COEP `require-corp` can block my other cross-origin assets (e.g. Foldit's
  Google Fonts); scoped to `/foldit/*`.

## THE BLOCKER: upstream `foldit-web` does not currently build for wasm32

On this machine (nightly 1.102, `wasm32-unknown-unknown`, `wasm-bindgen-cli
0.2.121` == `wasm-bindgen 0.2.121` in `Cargo.lock`, LIBCLANG + Bun + Pixi),
**`foldit-org/foldit` @ main `c3a37ab` FAILS to compile `-p foldit-web` for
wasm32-unknown-unknown.** No prebuilt artifact, no git tags, no release, no
`docs.yml` WASM deploy; `cargo xtask package-web` docs say it works but code
doesn't. Not a network/toolchain issue on my side; upstream `#[cfg]` breakage:

1. `foldit-plugin-sdk 0.2.1` (crates.io; `[patch.crates-io]` local-path is
   **commented out**): `pub mod export;` unconditional + `export.rs` `use
crate::abi::…`, but `pub mod abi` is `#[cfg(not(target_arch="wasm32"))]`
   → `E0432`. (`foldit-runner` uses `foldit-plugin-sdk = "0.2.1"`.)
2. `foldit-runner`: `orchestrator::core` sets `pending_keyed_queries` and reads
   `stream_plugins`, but those fields are `#[cfg(not(target_arch="wasm32"))]`;
   `plugin_id_for_stream` not wasm-gated → `E0560`/`E0609`.
3. `foldit-core`: ~31 `E0432/E0433/E0422/E0425/E0599` — wasm-gated modules
   (`runner_client`, `viz`, `app::score_coordinator`, `app::gesture`,
   `startup::{StartupPhase,StartupCamera,BringupState}`,
   `plugins::{locate_plugins_root,locate_plugin_ui_entrypoints}`,
   `foldit_runner::orchestrator::{BroadcastPayload,manifest}`, …) referenced
   from always-compiled code; missing methods on `App`
   (`advance_startup`, `startup_settled`, `arm_session_bringup`,
   `apply_deferred_viewport_actions`, …) and `Orchestrator::broadcast_to_plugins`.
4. **Separately**, `cargo xtask` (host) needs `libclang` + `clang` (iceoryx2 →
   bindgen). No sudo; satisfied via `pixi global install clang libclang` +
   `LIBCLANG_PATH`. We bypass `cargo xtask` and invoke `cargo +nightly build
-p foldit-web`, `wasm-bindgen`, `bun run build:web` directly.
5. **License**: repo itself has no `LICENSE`/`COPYING`; "open-source" in description
   only; no license mention in README. **Per user: license is clear / it can be
   used; user received mail from maintainers.** Not independently verified by me.

Partial scratch fixes I applied to make progress are saved in
`scripts/foldit-wasm.upstream-fixes.patch` (COMPLETE: root + `crates/foldit-plugin-sdk`
inner `export` wasm-gate; verified `git apply` on pristine clone; sdk `export` wasm-gate, runner
`pending_keyed_queries` + `plugin_id_for_stream`, local `[patch.crates-io]`).
**They are NOT sufficient** — `foldit-core` wasm32 still fails (3 above).

## Scoring / plugins caveat (from DeepWiki + source)

`foldit-core` keeps scoring on wasm32 but **score-query methods are
`#[cfg(not(target_arch="wasm32"))]`** calling native `foldit_runner::Orchestrator`.
`foldit-runner` uses **native interprocess sockets + iceoryx2 shared memory**;
**Rosetta / design / xtal / Python plugins run out-of-process** and no
browser-compatible worker/transport path is shown. **No in-browser Rosetta
scoring path is documented; full gameplay/scoring parity is unproven.** Treat as
experimental; show an honest banner; keep link-out + my own `<FoldGame/>`.

## What I built in this site

- `src/components/site/foldit-wasm-embed.tsx` — `<FolditWasmEmbed>`, **off
  unless `VITE_FEATURE_FOLDIT_WEB=true`**; probes `/foldit/index-web.html`
  (HEAD); **3s boot watchdog**; `onerror`; honest **"experimental, no
  in-browser scoring"** banner; **same-origin** iframe `/foldit/`;
  `allow="fullscreen; clipboard-write; webgl"`; **fallback** = `<FoldGame/>`
  - link to `foldit-org/foldit`. Not sandboxed (SharedArrayBuffer + SW need it).
- `src/routes/play.tsx` — keeps always-on `<FoldGame/>`; experimental
  `<FolditWasmEmbed>` only when flag set; link-out + note.
- `netlify.toml` — **`[[headers]] for="/foldit/*"`** COOP `same-origin` +
  COEP `require-corp`, scoped, doesn't touch rest of site.
- `scripts/vendor-foldit-wasm.sh` — reproducible clone→apply-patch→build→
  `wasm-bindgen`→`bun run build:web`→copy `webview/dist`→`public/foldit`→
  copy `assets`→`game-assets`→rewrite root-absolute URLs→subpath. **Currently
  fails at `cargo +nightly build` (see BLOCKER).**
- `scripts/foldit-wasm.upstream-fixes.patch` — partial upstream fixes.

## My own `<FoldGame/>` (current honest fallback)

`src/components/site/fold-game.tsx`, used on `/play`. Keep it. Per repo
`Master-Prompt…md` §14, also consider a `<ProtonFoldingGame>`. **No scoring
plugins / no Rosetta in browser.**

## To finish once upstream `foldit-web` wasm builds

1. `cargo install wasm-bindgen-cli@<locked version> --locked`
2. `scripts/vendor-foldit-wasm.sh` (or `cargo xtask package-web` in a checkout
   with libclang) → `public/foldit/`
3. `VITE_FEATURE_FOLDIT_WEB=true` (and on Netlify) + deploy; confirm
   `crossOriginIsolated===true` inside `/foldit/`; **browser-test** (not done);
   re-check **no-scoring** banner wording; confirm **license**.
4. Keep `<FoldGame/>` fallback + link-out + watchdog.

## References

- https://github.com/foldit-org/foldit (no LICENSE; `crates/foldit-web`;
  `foldit-core`; `foldit-runner`; `xtask`; `webview/`; `.gitmodules`)
- https://github.com/foldit-org/viso (submodule `crates/viso`, tag `v0.3.13`,
  `viso` crate; has own WASM GitHub Pages in its docs; NOT a standalone game)
- DeepWiki `foldit-org/foldit` §4.2 Web/WASM Shell, §1.1 Build, §4.3 wire, §7.1
- This repo `Master-Prompt…md` §14 FOLDIT on `/play`; `original.md`
