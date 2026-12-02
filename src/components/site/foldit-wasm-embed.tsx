import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * EXPERIMENTAL: embed the full `foldit-org/foldit` game compiled to WebAssembly.
 *
 * foldit-org/foldit ships a first-class WASM shell (`crates/foldit-web`,
 * `cargo xtask package-web` -> `webview/dist`, mounts `<canvas id="foldit-canvas">`,
 * `FolditApp`, `mod.default()` -> `initThreadPool` -> `init()` -> `new FolditApp`
 * -> `app.start(canvas)`, `coi-serviceworker.js` fallback for SharedArrayBuffer).
 *
 * IMPORTANT / HONEST STATUS (see docs/play-foldit.md):
 *  - Upstream `foldit-org/foldit` @ main currently does NOT compile `foldit-web`
 *    for `wasm32-unknown-unknown` (foldit-core/foldit-runner `#[cfg]` breakage);
 *    no prebuilt artifact ships. The vendored artifact must be produced by
 *    scripts/vendor-foldit-wasm.sh into `public/foldit/` once upstream builds.
 *  - Foldit's out-of-process scoring plugins (Rosetta, design, xtal, Python) are
 *    NOT shown to run in the browser; full in-browser scoring parity is unproven.
 *  - `foldit-org/foldit` ships no project LICENSE; confirm redistribution rights.
 *
 * This component is OFF unless `VITE_FEATURE_FOLDIT_WEB=true`. It probes for the
 * self-hosted artifact, applies a boot watchdog, and degrades honestly to a
 * link-out + the always-on lightweight fallback (never a fake/failed game).
 */

const FOLDIT_BASE = "/foldit";
const FOLDIT_ENTRY = `${FOLDIT_BASE}/index-web.html`;
const BOOT_TIMEOUT_MS = 3000;

type Status = "probing" | "ready" | "unavailable";

export function FolditWasmEmbed({
  fallback,
  children,
}: {
  /** rendered inside the section regardless, e.g. extra notes */
  children?: ReactNode;
  /** shown when WASM artifact is missing or fails to boot */
  fallback?: ReactNode;
}) {
  const [status, setStatus] = useState<Status>("probing");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Probe the self-hosted artifact before mounting an iframe at all.
    fetch(FOLDIT_ENTRY, { method: "HEAD" })
      .then((r) => {
        if (!cancelled) setStatus(r.ok ? "ready" : "unavailable");
      })
      .catch(() => {
        if (!cancelled) setStatus("unavailable");
      });
    return () => {
      cancelled = true;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (status !== "ready") return;
    // Boot watchdog: if the iframe doesn't fire `load`, fall back honestly.
    timer.current = setTimeout(() => setStatus("unavailable"), BOOT_TIMEOUT_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [status]);

  if (status === "unavailable") {
    return (
      <div className="glass rounded-3xl p-5 text-sm">
        <p className="mb-2 font-semibold">Full Foldit (WASM) isn't available here.</p>
        <p className="mb-3 text-muted-foreground">
          The self-hosted WebAssembly build wasn't found or didn't boot.{" "}
          <a
            className="underline"
            href="https://github.com/foldit-org/foldit"
            target="_blank"
            rel="noopener noreferrer"
          >
            foldit-org/foldit
          </a>{" "}
          can be embedded via <code>foldit-web</code> once a working artifact is vendored — see
          docs/play-foldit.md. In the meantime, try the lightweight game below.
        </p>
        {fallback}
      </div>
    );
  }

  if (status === "probing") {
    return (
      <div className="glass rounded-3xl p-5 text-sm text-muted-foreground">
        Checking for the Foldit WebAssembly build…
      </div>
    );
  }

  return (
    <div>
      <p className="mb-2 rounded-2xl bg-amber-500/15 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
        <strong>Experimental.</strong> Full Foldit compiled to WebAssembly (self-hosted). In-browser
        scoring plugins are not available; this is unproven full-gameplay parity. Cross-origin
        isolation (COOP/COEP) is required for its threaded engine.
      </p>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border bg-[#111]">
        <iframe
          src={FOLDIT_ENTRY}
          title="Foldit (WebAssembly)"
          className="h-full w-full border-0"
          loading="lazy"
          onLoad={() => {
            if (timer.current) clearTimeout(timer.current);
          }}
          onError={() => setStatus("unavailable")}
          // first-party, self-hosted; not sandboxed so SharedArrayBuffer + service worker work
          allow="fullscreen; clipboard-write; webgl"
          allowFullScreen
        />
      </div>
      {children}
    </div>
  );
}
