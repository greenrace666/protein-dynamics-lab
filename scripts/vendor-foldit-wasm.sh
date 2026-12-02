#!/usr/bin/env bash
# EXPERIMENTAL: build foldit-org/foldit's WebAssembly shell (foldit-web) and
# vendor the packaged static site into public/foldit/ so /play can embed it.
#
# ⚠️ CURRENTLY BLOCKED UPSTREAM (see docs/play-foldit.md):
#   foldit-org/foldit @ main does NOT compile `foldit-web` for
#   wasm32-unknown-unknown in this environment. This script applies partial
#   local fixes (scripts/foldit-wasm.upstream-fixes.patch) but the wasm build
#   still fails in foldit-core/foldit-runner `#[cfg(target_arch="wasm32")]`.
#   Re-run after upstream fixes its wasm32 build; nothing is vendored unless
#   `cargo ... build` + `wasm-bindgen` + `bun run build:web` all succeed.
#
# Requirements on the build machine:
#   - Rust nightly + `rustup target add wasm32-unknown-unknown --toolchain nightly`
#     + `rustup component add rust-src --toolchain nightly`
#   - `cargo install wasm-bindgen-cli@<version matching foldit Cargo.lock wasm-bindgen>`
#   - Bun (for webview `bun install` + `bun run build:web`)
#   - Pixi (Foldit provisions native plugins; NOT needed for the WASM engine itself)
#   - clang + libclang (for Foldit's `iceoryx2`/bindgen when building `xtask`;
#     we bypass `cargo xtask` and invoke the steps directly)
set -euo pipefail

FOLDIT_REPO="${FOLDIT_REPO:-https://github.com/foldit-org/foldit}"
FOLDIT_REF="${FOLDIT_REF:-main}"
WORK="${WORK:-/tmp/opencode/foldit-vendor}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/public/foldit"
SUBPATH="${FOLDIT_SUBPATH:-/foldit}"          # where it will be served
PATCH="$(cd "$(dirname "$0")" && pwd)/foldit-wasm.upstream-fixes.patch"

WASM_RUSTFLAGS="-C target-feature=+atomics,+bulk-memory,+mutable-globals \
  -C link-arg=--shared-memory -C link-arg=--import-memory -C link-arg=--max-memory=1073741824 \
  -C link-arg=--export=__wasm_init_tls -C link-arg=--export=__tls_size -C link-arg=--export=__tls_align \
  -C link-arg=--export=__tls_base -C link-arg=--export=__heap_base -C link-arg=--export=__data_end"

echo "→ cloning $FOLDIT_REPO@$FOLDIT_REF (recursive submodules)"
rm -rf "$WORK"
git clone --recurse-submodules --branch "$FOLDIT_REF" "$FOLDIT_REPO" "$WORK"

echo "→ applying partial upstream wasm fixes: $PATCH"
git -C "$WORK" apply "$PATCH" || echo "  (patch did not apply cleanly; continuing)" >&2

echo "→ webview deps"
( cd "$WORK/webview" && bun install )

echo "→ building foldit-web for wasm32-unknown-unknown (nightly, build-std)"
export RUSTFLAGS="$WASM_RUSTFLAGS"
export LIBCLANG_PATH="${LIBCLANG_PATH:-}"
( cd "$WORK" && cargo +nightly build \
    --target wasm32-unknown-unknown -p foldit-web \
    -Z build-std=panic_abort,std,alloc --release )

WASM_BINDGEN_VER="$(rg -m1 'name = "wasm-bindgen"' -A1 "$WORK/Cargo.lock" | rg -o '[0-9]+\.[0-9]+\.[0-9]+' || true)"
echo "→ wasm-bindgen (Cargo.lock wasm-bindgen=${WASM_BINDGEN_VER:-unknown}; CLI must match)"
wasm-bindgen --target web --out-dir "$WORK/webview/public/pkg" \
    "$WORK/target/wasm32-unknown-unknown/release/foldit_web.wasm"

echo "→ webview static build (SolidJS + WASM)"
( cd "$WORK/webview" && FOLDIT_TARGET=wasm bun run build:web )

echo "→ vendoring puzzle/level assets + rewriting root-absolute URLs for $SUBPATH"
DIST="$WORK/webview/dist"
if [ -d "$WORK/assets" ]; then
  mkdir -p "$DIST/game-assets"
  cp -R "$WORK/assets/." "$DIST/game-assets/"
fi
if [ -d "$WORK/plugins" ]; then
  mkdir -p "$DIST/plugins"
  # only static UI/assets; native plugin binaries are NOT used in the browser
  cp -R "$WORK/plugins/." "$DIST/plugins/" 2>/dev/null || true
fi

shopt -s globstar nullglob
for f in "$DIST"/**/*.{html,js,mjs,css}; do
  [ -f "$f" ] || continue
  # rewrite Foldit's root-absolute URLs to our served subpath
  sd '/pkg/foldit_web.js' "$SUBPATH/pkg/foldit_web.js" "$f" 2>/dev/null || true
  sd '/coi-serviceworker.js' "$SUBPATH/coi-serviceworker.js" "$f" 2>/dev/null || true
  sd '/cacheServiceWorker.js' "$SUBPATH/cacheServiceWorker.js" "$f" 2>/dev/null || true
  sd '/game-assets/' "$SUBPATH/game-assets/" "$f" 2>/dev/null || true
  sd '/plugins/' "$SUBPATH/plugins/" "$f" 2>/dev/null || true
  sd '/foldit_logo.ico' "$SUBPATH/foldit_logo.ico" "$f" 2>/dev/null || true
  sd '/version.json' "$SUBPATH/version.json" "$f" 2>/dev/null || true
done

rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$DIST/." "$DEST/"
echo "✓ vendored Foldit WASM -> $DEST"
echo "  Serve $SUBPATH with COOP=same-origin + COEP=require-corp (see netlify.toml)."
echo "  coi-serviceworker.js fallback ships inside $DEST."
