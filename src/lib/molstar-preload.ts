/**
 * Mol* (molstar) preloading.
 *
 * The 3D viewer is the heaviest interactive asset on the home page: a large
 * JS chunk (`molstar`, code-split behind `React.lazy`) *plus* a remote mmCIF
 * structure downloaded at runtime. Both are preloaded eagerly so the viewer
 * can render without a scroll-then-wait gap:
 *
 *   1. **JS chunk** — `preloadMolstar()` kicks off `import("@/components/site/molstar-viewer")`
 *      immediately (and is what `React.lazy` awaits), instead of waiting for
 *      first render + an IntersectionObserver. Emit `<link rel="modulepreload">`
 *      where the built chunk URL is known; in Vite/TanStack Start the early
 *      dynamic `import()` achieves the same warm fetch + parse.
 *   2. **Structure data** — `preloadMolstarData()` fetches the mmCIF once,
 *      in parallel with the chunk, caches the promise + resolved text in
 *      memory, and the viewer reuses it (no second network request). A
 *      `<link rel="preload" as="fetch" crossorigin="anonymous">` +
 *      `<link rel="preconnect">` for the PDBe origin warms the connection and
 *      HTTP cache for the same URL (see `molstarPreloadLinks()`).
 */

import type { HeadLink } from "@/lib/image-preload";

/** PDB id rendered by the home-page viewer (human carbonic anhydrase IX). */
export const MOLSTAR_PDB = "6fe2";

/** Origin serving mmCIF structure data (EMBL-EBI PDBe ModelServer). */
export const MOLSTAR_DATA_ORIGIN = "https://www.ebi.ac.uk";

/** mmCIF download URL — single chain A model, no hydrogens added. */
export const molstarDataUrl = (id: string = MOLSTAR_PDB): string =>
  `${MOLSTAR_DATA_ORIGIN}/pdbe/model-server/v1/${id.toLowerCase()}/atoms?encoding=mmcif`;

/** Backwards-compatible alias matching molstar-viewer's original name. */
export const chainUrl = molstarDataUrl;

type CacheEntry = { promise: Promise<string>; data?: string };
const dataCache = new Map<string, CacheEntry>();

/**
 * Fetch + cache mmCIF text for `pdb`. Safe to call repeatedly; concurrent
 * callers share one in-flight request. Client-only (uses `fetch`); callers
 * must not invoke during SSR.
 */
export function preloadMolstarData(pdb: string = MOLSTAR_PDB): Promise<string> {
  const url = molstarDataUrl(pdb);
  const existing = dataCache.get(url);
  if (existing) return existing.promise;

  const entry: CacheEntry = { promise: Promise.resolve("") };
  entry.promise = fetch(url, { mode: "cors", credentials: "omit" })
    .then((res) => {
      if (!res.ok) throw new Error(`molstar data ${res.status} for ${url}`);
      return res.text();
    })
    .then((text) => {
      entry.data = text;
      return text;
    });
  // Never let a preload rejection become an unhandled rejection; the viewer
  // falls back to Molstar's own downloader on failure.
  entry.promise.catch(() => {});
  dataCache.set(url, entry);
  return entry.promise;
}

/** Read cached mmCIF synchronously if a previous `preloadMolstarData` resolved. */
export function cachedMolstarData(pdb: string = MOLSTAR_PDB): string | undefined {
  return dataCache.get(molstarDataUrl(pdb))?.data;
}

type MolstarModule = typeof import("@/components/site/molstar-viewer");
let chunkPromise: Promise<MolstarModule> | null = null;

/** Start loading the molstar chunk + structure data; resolves to the module. */
export function preloadMolstar(pdb: string = MOLSTAR_PDB): Promise<MolstarModule> {
  if (typeof window !== "undefined") void preloadMolstarData(pdb).catch(() => {});
  chunkPromise ??= import("@/components/site/molstar-viewer");
  return chunkPromise;
}

/** `<head>` links that pre-warm the molstar viewer + structure download. */
export function molstarPreloadLinks(pdb: string = MOLSTAR_PDB): HeadLink[] {
  return [
    { rel: "preconnect", href: MOLSTAR_DATA_ORIGIN, crossOrigin: "anonymous" },
    { rel: "dns-prefetch", href: MOLSTAR_DATA_ORIGIN },
    {
      rel: "preload",
      as: "fetch",
      href: molstarDataUrl(pdb),
      crossOrigin: "anonymous",
      fetchPriority: "high",
    },
  ];
}
