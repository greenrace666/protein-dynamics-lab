export type HeadLink = {
  rel?: string;
  href?: string;
  as?: string;
  type?: string;
  crossOrigin?: "anonymous" | "use-credentials" | "";
  fetchPriority?: "high" | "low" | "auto";
  [key: string]: unknown;
};

export type ImagePreloadLink = HeadLink & {
  rel: "preload";
  as: "image";
  href: string;
};

function imageType(href: string): string | undefined {
  const path = href.split(/[?#]/)[0] ?? href;
  if (/\.webp$/i.test(path)) return "image/webp";
  if (/\.avif$/i.test(path)) return "image/avif";
  if (/\.png$/i.test(path)) return "image/png";
  if (/\.jpe?g$/i.test(path)) return "image/jpeg";
  if (/\.svg$/i.test(path)) return "image/svg+xml";
  if (/\.gif$/i.test(path)) return "image/gif";
  return undefined;
}

export type ImagePreloadOptions = {
  type?: string;
  crossOrigin?: "anonymous" | "use-credentials";
  fetchPriority?: "high" | "low" | "auto";
};

function preloadImage(href: string, opts: ImagePreloadOptions = {}): ImagePreloadLink {
  const type = opts.type ?? imageType(href);
  const link: ImagePreloadLink = {
    rel: "preload",
    as: "image",
    href,
    fetchPriority: opts.fetchPriority ?? "high",
  };
  if (type !== undefined) link.type = type;
  if (opts.crossOrigin !== undefined) link.crossOrigin = opts.crossOrigin;
  return link;
}

export function preloadImages(
  hrefs: ReadonlyArray<string | undefined | null>,
  opts: ImagePreloadOptions = {},
): ImagePreloadLink[] {
  const seen = new Set<string>();
  const out: ImagePreloadLink[] = [];
  for (const href of hrefs) {
    if (!href || seen.has(href)) continue;
    seen.add(href);
    out.push(preloadImage(href, opts));
  }
  return out;
}
