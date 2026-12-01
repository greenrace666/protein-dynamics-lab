import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { motion } from "motion/react";
import { Search, ExternalLink, GraduationCap } from "lucide-react";
import { publications } from "@/lib/publications";
import { SectionTitle } from "@/components/site/reveal";
import { Input } from "@/components/ui/input";
import { pageHead } from "@/lib/seo";

type S = { q?: string; topic?: string; type?: string };

export const Route = createFileRoute("/publications")({
  validateSearch: (search: Record<string, unknown>): S => {
    const out: S = {};
    if (typeof search["q"] === "string" && search["q"]) out.q = search["q"];
    if (typeof search["topic"] === "string") out.topic = search["topic"];
    if (typeof search["type"] === "string") out.type = search["type"];
    return out;
  },
  head: () =>
    pageHead(
      "Publications",
      "Searchable list of publications by Prof. Srabani Taraphder's group on enzyme dynamics, proton transfer and liquids.",
    ),
  component: Pubs,
});

const TOPICS = ["All", ...Array.from(new Set(publications.map((p) => p.topic)))];
const TYPES = ["All", "Journal", "Chapter", "Preprint"];
const LOGO: Record<string, string> = {
  "The Journal of Physical Chemistry B": "ACS",
  "Journal of the American Chemical Society": "ACS",
  "ACS Omega": "ACS",
  "Journal of Chemical Theory and Computation": "ACS",
  ChemPhysChem: "Wiley",
  ChemistrySelect: "Wiley",
  Biopolymers: "Wiley",
};

function Pubs() {
  const search = Route.useSearch();
  const q = search.q ?? "",
    topic = search.topic ?? "All",
    type = search.type ?? "All";
  const navigate = Route.useNavigate();
  const set = (patch: Partial<S>) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });
  const list = useMemo(() => {
    const t = q.toLowerCase();
    return publications.filter(
      (p) =>
        (topic === "All" || p.topic === topic) &&
        (type === "All" || p.type === type) &&
        (!t || `${p.title} ${p.venue} ${p.authors.join(" ")} ${p.year}`.toLowerCase().includes(t)),
    );
  }, [q, topic, type]);
  const years = Array.from(new Set(list.map((p) => p.year)));

  return (
    <div className="mx-auto max-w-5xl px-5 pt-32">
      <SectionTitle
        kicker="Publications"
        title="Papers & preprints"
        sub={`${publications.length} works from the group, newest first.`}
      />
      <div className="glass sticky top-24 z-20 mb-10 space-y-3 rounded-3xl p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder="Search title, author, journal, year…"
            className="pl-9"
            aria-label="Search publications"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ topic: t })}
              className={`rounded-full px-3 py-1 text-xs font-medium ${topic === t ? "bg-primary text-primary-foreground" : "bg-muted"}`}
            >
              {t}
            </button>
          ))}
          <span className="mx-1 w-px bg-border" />
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ type: t })}
              className={`rounded-full px-3 py-1 text-xs font-medium ${type === t ? "bg-foreground text-background" : "bg-muted"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {list.length} result{list.length === 1 ? "" : "s"}
        </p>
      </div>
      {years.map((y) => (
        <section key={y} className="mb-10 grid gap-4 md:grid-cols-[100px_1fr]">
          <h2 className="font-display text-4xl font-bold text-primary md:sticky md:top-56 md:self-start">
            {y}
          </h2>
          <div className="space-y-3">
            {list
              .filter((p) => p.year === y)
              .map((p) => (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-4"
                >
                  <h3 className="font-sans text-base font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.authors.map((a, i) => (
                      <span
                        key={a + i}
                        className={a.includes("Taraphder") ? "font-semibold text-foreground" : ""}
                      >
                        {a}
                        {i < p.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
                      {LOGO[p.venue] ? `${LOGO[p.venue]} · ` : ""}
                      <em>{p.venue}</em>
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5">{p.topic}</span>
                    <a
                      href={`https://doi.org/${p.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 hover:bg-primary hover:text-primary-foreground"
                    >
                      <ExternalLink className="size-3" /> DOI
                    </a>
                    <a
                      href={`https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 hover:bg-primary hover:text-primary-foreground"
                    >
                      <GraduationCap className="size-3" /> Scholar
                    </a>
                  </div>
                </motion.article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
