import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { MD_PAGES, pageMarkdown, llmsTxt, MARKDOWN_HEADERS } from "./lib/markdown";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

const MARKDOWN_PATHS = new Map(MD_PAGES.map((p) => [p.path, p.slug]));

/**
 * The Markdown form of a URL, when the request asks for one. Every page is also
 * published as Markdown, two ways:
 *
 *  - `/research.md` (and `/md/research`) — an explicit suffix path;
 *  - `Accept: text/markdown` on `/research` — same URL, chosen by content type.
 *
 * These are answered here, ahead of the router, for two reasons a page route cannot
 * cover on its own:
 *
 *  - a page route's GET handler runs as middleware ahead of SSR; to fall through to the
 *    HTML render it must call `next()`, and returning nothing (`undefined`) throws a 500
 *    ("forgot to return a response"). That is easy to get wrong on every route.
 *  - the SSR terminal itself answers `Accept: text/markdown` with a 406 ("Only HTML
 *    requests are supported here"), so negotiation has to happen before it.
 *
 * One wrapper here keeps one HTML page and one Markdown page per URL, with no
 * viewer-visible branching inside the route components.
 */
function markdownResponse(url: URL, accept: string | null): Response | undefined {
  const origin = url.origin;
  const own = new URL(url);

  // `/md` — the Markdown index (same text as /llms.txt).
  if (/^\/md\/?$/.test(url.pathname)) {
    return new Response(llmsTxt(origin), { headers: MARKDOWN_HEADERS });
  }

  // `/md/<page>` and `/<page>.md` → the page's Markdown. A trailing slash is ignored.
  const pagePath = /^\/md\/([a-z0-9-]+)\/?$/.exec(url.pathname);
  const dotPath = /^\/([a-z0-9-]+)\.md$/.exec(url.pathname);
  const rawSlug = pagePath ? pagePath[1] : dotPath ? dotPath[1] : null;
  const slug = rawSlug === "index" ? "" : rawSlug;
  if (slug !== null) {
    const known = MD_PAGES.find((p) => p.slug === slug);
    if (known) return new Response(pageMarkdown(known.slug, origin), { headers: MARKDOWN_HEADERS });
    return new Response(
      `# Not found\n\n${MD_PAGES.filter((p) => p.slug)
        .map((p) => `- /md/${p.slug === "" ? "index" : p.slug}`)
        .join("\n")}\n`,
      {
        status: 404,
        headers: MARKDOWN_HEADERS,
      },
    );
  }

  // `Accept: text/markdown` on a page URL (trailing slash optional, query ignored).
  if (/\btext\/markdown\b/i.test(accept ?? "")) {
    const path = own.pathname.replace(/\/+$/, "") || "/";
    const pageSlug = MARKDOWN_PATHS.get(path);
    // Never answer a static asset or the `.md` endpoints above with page Markdown.
    if (pageSlug !== undefined) {
      return new Response(pageMarkdown(pageSlug, origin), {
        headers: { ...MARKDOWN_HEADERS, vary: "Accept" },
      });
    }
  }
  return undefined;
}

/** `/sitemap.xml` — the public pages, matching the Markdown index. */
function sitemapResponse(url: URL): Response | undefined {
  if (url.pathname !== "/sitemap.xml") return undefined;
  const origin = url.origin;
  const entries = MD_PAGES.map((page) => {
    const loc = `${origin}${page.path === "/" ? "/" : page.path}`;
    return `  <url><loc>${loc}</loc></url>`;
  }).join("\n");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const sitemap = sitemapResponse(url);
      if (sitemap) return sitemap;
      const markdown = markdownResponse(url, request.headers.get("accept"));
      if (markdown) return markdown;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
