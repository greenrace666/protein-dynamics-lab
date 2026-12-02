import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Loader2, MapPin, PlayCircle } from "lucide-react";
import { lazy, Suspense } from "react";
import { HeroCarousel, HERO_SLIDES } from "@/components/site/hero-carousel";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { TeamCarousel } from "@/components/site/team-carousel";
import { THEMES } from "@/lib/research";
import { publications } from "@/lib/publications";
import { PI, COURSES, LAB, MEMBERS } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { preloadImages } from "@/lib/image-preload";
import { preloadMolstar, molstarPreloadLinks, MOLSTAR_PDB } from "@/lib/molstar-preload";
import { ClientOnly } from "@tanstack/react-router";
import groupPhoto from "@/assets/group.webp";

// Load the heavy Mol* chunk + PDB structure in parallel with everything else,
// awaited by React.lazy below instead of triggered only after scroll-into-view.
const MolstarViewer = lazy(() =>
  preloadMolstar().then((m) => ({ default: m.MolstarViewer })),
);

/** Non-empty loading shell while the preloaded Mol* chunk + PDB resolve. */
function MolstarFallback() {
  return (
    <div className="glass flex aspect-[16/10] items-center justify-center gap-3 rounded-[2rem] text-muted-foreground">
      <Loader2 className="size-6 animate-spin" />
      <p className="text-sm">Folding PDB {MOLSTAR_PDB.toUpperCase()} into view…</p>
    </div>
  );
}

// Warm the molstar chunk + structure data immediately on the client.
if (typeof window !== "undefined") void preloadMolstar().catch(() => {});

/** Every image rendered on `/`, discovered in the initial HTML. */
function homeImagePreloads() {
  // LCP hero image + group photo first, then everything else; de-duplicated.
  return preloadImages([
    ...HERO_SLIDES.map((s) => s.bg),
    groupPhoto,
    PI.photo,
    ...MEMBERS.map((m) => m.photo),
    ...THEMES.map((t) => t.steps[0]?.fig),
  ]);
}

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Prof. Srabani Taraphder's Protein Dynamics Laboratory at IIT Kharagpur simulates enzyme dynamics, proton transfer and rare events in proteins.",
      {
        links: [...homeImagePreloads(), ...molstarPreloadLinks(MOLSTAR_PDB)],
      },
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
        <ClientOnly fallback={<MolstarFallback />}>
          <Suspense fallback={<MolstarFallback />}>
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
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold">{t.title}</h3>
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
            width={751}
            height={900}
            loading="eager"
            decoding="async"
            className="animate-floaty w-full drop-shadow-2xl"
          />
          <Doodle className="absolute -right-2 top-6">the PI</Doodle>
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
        <TeamCarousel />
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
    </>
  );
}
