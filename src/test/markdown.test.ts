import { describe, expect, it } from "vitest";
import { MD_PAGES, isPageSlug, llmsTxt, pageMarkdown } from "@/lib/markdown";

const ORIGIN = "https://example.test";

describe("page markdown", () => {
  it("covers every nav page with a slug", () => {
    expect(MD_PAGES.map((p) => p.slug)).toEqual([
      "",
      "research",
      "pi",
      "team",
      "publications",
      "teaching",
      "contact",
      "play",
    ]);
  });

  it("builds a front-matter document for every page", () => {
    for (const { slug, path } of MD_PAGES) {
      const md = pageMarkdown(slug, ORIGIN);
      expect(md.startsWith("---\n")).toBe(true);
      expect(md).toContain(`source: ${ORIGIN}${path}`);
      expect(md).toContain("## About Protein Dynamics Laboratory");
      expect(md.length).toBeGreaterThan(400);
    }
  });

  it("puts the real facts on the right pages", () => {
    expect(pageMarkdown("publications", ORIGIN)).toContain(
      "https://doi.org/10.1021/acs.jctc.5c00529",
    );
    expect(pageMarkdown("team", ORIGIN)).toContain("Dr. Nidhi Awasthi");
    expect(pageMarkdown("contact", ORIGIN)).toContain("srabani@chem.iitkgp.ac.in");
    expect(pageMarkdown("research", ORIGIN)).toContain("Transition path sampling");
    expect(pageMarkdown("pi", ORIGIN)).toContain("Prof. Srabani Taraphder");
  });

  it("recognises only real slugs", () => {
    expect(isPageSlug("team")).toBe(true);
    expect(isPageSlug("nope")).toBe(false);
  });
});

describe("llms index", () => {
  it("links each page's .md form with a real origin", () => {
    const txt = llmsTxt(ORIGIN);
    expect(txt).toContain(`[Research](${ORIGIN}/research.md)`);
    expect(txt).toContain(`[Home](${ORIGIN}/index.md)`);
    expect(txt).not.toContain(`${ORIGIN}.md`);
  });
});
