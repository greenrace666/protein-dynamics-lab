import type { HeadLink } from "@/lib/image-preload";

export type PageHeadOptions = {
  /** Extra `<head>` links, e.g. `<link rel="preload" as="image">` for this page. */
  links?: HeadLink[];
};

export function pageHead(title: string, description: string, opts: PageHeadOptions = {}) {
  const full = `${title} · Protein Dynamics Laboratory, IIT Kharagpur`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [...(opts.links ?? [])],
  };
}
