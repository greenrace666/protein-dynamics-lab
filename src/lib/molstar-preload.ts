import type { HeadLink } from "@/lib/image-preload";

export const MOLSTAR_PDB = "6fe2";

const MOLSTAR_DATA_ORIGIN = "https://www.ebi.ac.uk";

const molstarDataUrl = (id: string = MOLSTAR_PDB): string =>
  `${MOLSTAR_DATA_ORIGIN}/pdbe/model-server/v1/${id.toLowerCase()}/atoms?encoding=mmcif`;

export const chainUrl = molstarDataUrl;

type CacheEntry = { promise: Promise<string>; data?: string };
const dataCache = new Map<string, CacheEntry>();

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
  entry.promise.catch(() => {});
  dataCache.set(url, entry);
  return entry.promise;
}

function cachedMolstarData(pdb: string = MOLSTAR_PDB): string | undefined {
  return dataCache.get(molstarDataUrl(pdb))?.data;
}

type MolstarModule = typeof import("@/components/site/molstar-viewer");
let chunkPromise: Promise<MolstarModule> | null = null;

export function preloadMolstar(pdb: string = MOLSTAR_PDB): Promise<MolstarModule> {
  if (typeof window !== "undefined") void preloadMolstarData(pdb).catch(() => {});
  chunkPromise ??= import("@/components/site/molstar-viewer");
  return chunkPromise;
}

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
