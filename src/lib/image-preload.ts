/**
 * Image-delivery helpers.
 *
 * The app ships self-hosted, build-time-hashed images (`src/assets`, emitted
 * under `/assets` with immutable names). The single biggest win for "no empty
 * placeholder on first paint" is to let the browser discover and fetch every
 * image *in the initial HTML*, before any JS runs and before CSS is applied:
 *
 *   - `<link rel="preload" as="image" …>` in the document `<head>`
 *     (returned from each route's `head().links`), and
 *   - `loading="eager"` + `decoding="async"` on every `<img>`, never `lazy`.
 *
 * These helpers produce router `head().links` entries. TanStack Start
 * serializes `rel` / `as` / `href` / `type` / `crossOrigin` / `fetchPriority`
 * into emitted `<link>` tags (and can relay them as HTTP `Link` / 103 Early
 * Hints for the same URLs).
 */

/** A `head().links` entry (TanStack renders it as a `<link>`; `links` is `unknown`). */
export type HeadLink = {
  rel?: string;
  href?: string;
  as?: string;
  type?: string;
  crossOrigin?: "anonymous" | "use-credentials" | "";
  fetchPriority?: "high" | "low" | "auto";
  [key: string]: unknown;
};

/** Shape of `<link rel="preload" as="image">`. */
export type ImagePreloadLink = HeadLink & {
  rel: "preload";
  as: "image";
  href: string;
};

/** MIME type inferred from a URL's file extension (query/hash tolerated). */
export function imageType(href: string): string | undefined {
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
  /** MIME type; inferred from the extension when omitted. */
  type?: string;
  /** Match the `<img>` request mode. Omitted = same-origin / no-cors default. */
  crossOrigin?: "anonymous" | "use-credentials";
  /** `high` for LCP/above-the-fold; `low` for offscreen; `auto` otherwise. */
  fetchPriority?: "high" | "low" | "auto";
};

/** Build a single `<link rel="preload" as="image">` head entry. */
export function preloadImage(href: string, opts: ImagePreloadOptions = {}): ImagePreloadLink {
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

/**
 * Build preload entries for many images, skipping `undefined`/empty and
 * de-duplicating repeated URLs (e.g. a marquee that renders cards twice).
 */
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
