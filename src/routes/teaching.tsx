import { createFileRoute } from "@tanstack/react-router";
import { Play, Youtube, Newspaper } from "lucide-react";
import { COURSES } from "@/lib/site-data";
import { Reveal, SectionTitle } from "@/components/site/reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/teaching")({
  head: () =>
    pageHead(
      "Teaching & Media",
      "NPTEL courses on thermodynamics by Prof. Srabani Taraphder, talks, news and lab media.",
    ),
  component: Teaching,
});

const NEWS = [
  {
    d: "2026",
    t: "Dulal Mondal's paper on the protonation of the catalytic histidine published in J. Chem. Sci.",
  },
  {
    d: "2026",
    t: "Sudipti Priyadarsinee publishes inhibitor-unbinding work in Chem. Phys. Impact and PCCP.",
  },
  {
    d: "2025",
    t: "Ritwika Dey and Kriti Shukla present CA IX glycosylation work at WATOC 2025, Oslo.",
  },
  { d: "2025", t: "ChemPhysChem paper on glycosylation and active-site reorganisation in CA IX." },
  { d: "2025", t: "JCTC paper on enhanced sampling and conformation-dependent pKa of histidine." },
  { d: "2024", t: "Prof. Taraphder receives the Professor A. K. Chandra Memorial Award." },
];

function Teaching() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <SectionTitle
        kicker="Teaching & Media"
        title="Learn thermodynamics with us"
        sub="Free NPTEL courses, plus what's new in the lab."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {COURSES.map((c) => (
          <Reveal key={c.title} className="glass overflow-hidden rounded-[2rem]">
            {c.playlist ? (
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  loading="lazy"
                  src={`https://www.youtube-nocookie.com/embed/videoseries?list=${c.playlist}`}
                  title={c.title}
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <a
                href={c.nptel}
                target="_blank"
                rel="noreferrer"
                className="grid aspect-video place-items-center bg-linear-to-br from-accent/50 to-pop/30"
              >
                <Play className="size-12 text-primary" />
              </a>
            )}
            <div className="p-5">
              <h2 className="text-xl font-bold">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={c.nptel} target="_blank" rel="noreferrer" className="text-primary">
                  NPTEL course page →
                </a>
                {c.playlist ? (
                  <a
                    href={`https://www.youtube.com/playlist?list=${c.playlist}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-pop"
                  >
                    <Youtube className="size-4" /> YouTube playlist
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <section className="mt-20">
        <h2 className="mb-6 flex items-center gap-2 text-3xl font-bold">
          <Newspaper className="size-7 text-primary" /> Lab news
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((n, k) => (
            <Reveal key={n.t} delay={k * 0.05} className="glass rounded-3xl p-5">
              <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-xs text-accent-foreground">
                {n.d}
              </span>
              <p className="mt-3">{n.t}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mt-20 grid gap-6 md:grid-cols-2">
        <Reveal className="glass rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">IIT Kharagpur</h2>
          <p className="mt-2 text-muted-foreground">
            India's first IIT, founded in 1951. The Department of Chemistry hosts the lab, and
            simulations run on the institute's PARAM Shakti supercomputer.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <a
              className="text-primary"
              href="https://www.iitkgp.ac.in"
              target="_blank"
              rel="noreferrer"
            >
              iitkgp.ac.in →
            </a>
            <a
              className="text-primary"
              href="https://x.com/IITKgp"
              target="_blank"
              rel="noreferrer"
            >
              @IITKgp on X →
            </a>
            <a
              className="text-primary"
              href="https://www.linkedin.com/school/indian-institute-of-technology-kharagpur"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn →
            </a>
          </div>
        </Reveal>
        <Reveal className="glass rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">ACS talk</h2>
          <p className="mt-2 text-muted-foreground">
            Prof. Taraphder's talk on rare dynamics of enzyme-catalysed reactions, combining
            transition path sampling with machine learning.
          </p>
          <a
            className="mt-4 inline-block text-sm font-semibold text-primary"
            href="https://acs.digitellinc.com/b/sp/srabani-taraphder-285360"
            target="_blank"
            rel="noreferrer"
          >
            Watch on ACS →
          </a>
        </Reveal>
      </section>
    </div>
  );
}
