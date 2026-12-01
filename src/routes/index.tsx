import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, PlayCircle } from "lucide-react";
import { lazy, Suspense } from "react";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { THEMES } from "@/lib/research";
import { publications } from "@/lib/publications";
import { MEMBERS, PI, COURSES, LAB } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { ClientOnly } from "@tanstack/react-router";

const MolstarViewer = lazy(() =>
  import("@/components/site/molstar-viewer").then((m) => ({ default: m.MolstarViewer })),
);

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Prof. Srabani Taraphder's Protein Dynamics Laboratory at IIT Kharagpur simulates enzyme dynamics, proton transfer and rare events in proteins.",
    ),
  component: Index,
});

function Index() {
  const course = COURSES[0];
  return (
    <>
      <HeroCarousel />

      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionTitle
          kicker="Live in 3D"
          title="Step inside an enzyme's active site"
          sub="Spin, zoom and tap the tour. This is human carbonic anhydrase IX (PDB 6FE2), a cancer-linked enzyme our group studies."
        />
        <ClientOnly fallback={<div className="glass aspect-[16/10] rounded-[2rem]" />}>
          <Suspense fallback={<div className="glass aspect-[16/10] rounded-[2rem]" />}>
            <MolstarViewer />
          </Suspense>
        </ClientOnly>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle kicker="Research" title="Four questions we keep asking" />
        <div className="grid gap-5 sm:grid-cols-2">
          {THEMES.map((t, k) => (
            <Reveal key={t.id} delay={k * 0.08}>
              <Link
                to="/research"
                hash={t.id}
                className="glass group block overflow-hidden rounded-[2rem] transition hover:-translate-y-1"
              >
                <div className="aspect-[16/8] overflow-hidden bg-background">
                  <img
                    src={t.steps[0]?.fig}
                    alt={t.steps[0]?.caption ?? ""}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold">
                    {t.emoji} {t.title}
                  </h3>
                  <p className="mt-1 text-muted-foreground">{t.hook}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-6 -z-10 rounded-full bg-primary/30 blur-3xl" />
          <img
            src={PI.photo}
            alt={PI.name}
            loading="lazy"
            className="animate-floaty w-full drop-shadow-2xl"
          />
          <Doodle className="absolute -right-2 top-6">the PI ✦</Doodle>
        </Reveal>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Principal investigator
          </p>
          <h2 className="mt-2 text-4xl font-bold sm:text-5xl">{PI.name}</h2>
          <p className="mt-4 text-muted-foreground">{PI.summary}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PI.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-3 text-center">
                <div className="font-display text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
          <Link to="/pi" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
            Meet the PI <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle kicker="Team" title="The people behind the simulations" />
        </div>
        <div className="flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:justify-center">
          {MEMBERS.map((m) => (
            <Link
              key={m.slug}
              to="/team"
              hash={m.slug}
              className="glass group relative w-52 shrink-0 snap-start overflow-hidden rounded-[2rem] pt-4"
            >
              <div className="mx-auto flex h-48 items-end justify-center">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    loading="lazy"
                    className="max-h-full transition duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  />
                ) : (
                  <div className="mb-6 flex size-28 items-center justify-center rounded-full bg-primary font-display text-3xl font-bold text-primary-foreground">
                    {m.name
                      .replace("Dr. ", "")
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                )}
              </div>
              <div className="border-t border-border p-4">
                <p className="font-display font-bold">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="glass rounded-[2rem] p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">Latest papers</h2>
            <Link to="/publications" className="text-sm font-semibold text-primary">
              All {publications.length} →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {publications.slice(0, 5).map((p) => (
              <li key={p.id} className="py-3">
                <a
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium hover:text-primary"
                >
                  {p.title}
                </a>
                <p className="text-xs text-muted-foreground">
                  {p.venue} · {p.year}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid gap-6">
          {course?.playlist ? (
            <Reveal className="glass overflow-hidden rounded-[2rem]">
              <div className="aspect-video bg-muted">
                <iframe
                  className="h-full w-full"
                  loading="lazy"
                  src={`https://www.youtube-nocookie.com/embed/videoseries?list=${course.playlist}`}
                  title={course.title}
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center gap-2 p-4 text-sm">
                <PlayCircle className="size-4 text-pop" /> NPTEL · {course.title}
              </div>
            </Reveal>
          ) : null}
          <Reveal className="glass flex items-start gap-3 rounded-[2rem] p-5">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-semibold">Find us</p>
              <p className="text-sm text-muted-foreground">{LAB.address}</p>
              <Link to="/contact" className="mt-2 inline-block text-sm font-semibold text-primary">
                Map & joining info →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] border-2 border-foreground bg-accent p-8 text-accent-foreground shadow-[6px_6px_0_0_var(--foreground)] sm:p-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Fold a protein yourself 🧩</h2>
          <p className="mt-2 max-w-xl">
            Bury the water-hating beads in our little folding puzzle and find the lowest energy.
          </p>
          <Link
            to="/play"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-semibold text-background"
          >
            Play now <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
