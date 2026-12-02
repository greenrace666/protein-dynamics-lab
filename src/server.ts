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

function markdownResponse(url: URL, accept: string | null): Response | undefined {
  const origin = url.origin;
  const own = new URL(url);

  if (/^\/md\/?$/.test(url.pathname)) {
    return new Response(llmsTxt(origin), { headers: MARKDOWN_HEADERS });
  }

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

  if (/\btext\/markdown\b/i.test(accept ?? "")) {
    const path = own.pathname.replace(/\/+$/, "") || "/";
    const pageSlug = MARKDOWN_PATHS.get(path);
    if (pageSlug !== undefined) {
      return new Response(pageMarkdown(pageSlug, origin), {
        headers: { ...MARKDOWN_HEADERS, vary: "Accept" },
      });
    }
  }
  return undefined;
}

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
