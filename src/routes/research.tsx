import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { THEMES, type Theme } from "@/lib/research";
import { publications } from "@/lib/publications";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { pageHead } from "@/lib/seo";
import poster from "@/assets/poster.webp.asset.json";

const MolstarViewer = lazy(() =>
  import("@/components/site/molstar-viewer").then((m) => ({ default: m.MolstarViewer })),
);

export const Route = createFileRoute("/research")({
  head: () =>
    pageHead(
      "Research",
      "Visual tour of our research: proton transfer in carbonic anhydrase, glycosylation of CA IX, active-site water networks and inhibitor unbinding.",
    ),
  component: Research,
});

const PIPE = [
  { e: "🧬", t: "Structure", d: "Crystal structure from the PDB" },
  { e: "⚙️", t: "Simulate", d: "Classical & accelerated MD" },
  { e: "🎯", t: "Rare events", d: "Transition path sampling" },
  { e: "🗺️", t: "Landscape", d: "Free energy & Markov states" },
  { e: "🤖", t: "Learn", d: "ML reaction coordinates" },
];

function Research() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <SectionTitle
        kicker="Research"
        title="Enzymes in motion, explained in pictures"
        sub="Tap through each story. Figures are from our recent papers and posters."
      />
      <Reveal className="mb-20 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {PIPE.map((p, k) => (
          <motion.div
            key={p.t}
            whileHover={{ y: -6, rotate: k % 2 ? 2 : -2 }}
            className="glass relative rounded-3xl p-4 text-center"
          >
            <div className="text-3xl">{p.e}</div>
            <div className="mt-2 font-display font-bold">{p.t}</div>
            <div className="text-xs text-muted-foreground">{p.d}</div>
            <span className="absolute -top-2 left-3 rounded-full bg-foreground px-2 font-mono text-[10px] text-background">
              0{k + 1}
            </span>
          </motion.div>
        ))}
      </Reveal>
      <div className="space-y-24">
        {THEMES.map((t, k) => (
          <Story key={t.id} theme={t} flip={k % 2 === 1} />
        ))}
      </div>
      <section className="mt-24">
        <SectionTitle kicker="Explore" title="Rotate the enzyme yourself" />
        <ClientOnly fallback={<div className="glass aspect-[16/10] rounded-[2rem]" />}>
          <Suspense fallback={<div className="glass aspect-[16/10] rounded-[2rem]" />}>
            <MolstarViewer />
          </Suspense>
        </ClientOnly>
      </section>
      <section className="mt-24">
        <SectionTitle
          kicker="Poster"
          title="WATOC 2025, Oslo"
          sub="Effect of glycosylation on the conformational dynamics of the catalytic domain of human carbonic anhydrase IX."
        />
        <a
          href={poster.url}
          target="_blank"
          rel="noreferrer"
          className="glass block overflow-hidden rounded-[2rem]"
        >
          <img
            src={poster.url}
            alt="Poster: effect of glycosylation on human carbonic anhydrase IX"
            loading="lazy"
            className="w-full"
          />
        </a>
      </section>
    </div>
  );
}

function Story({ theme, flip }: { theme: Theme; flip: boolean }) {
  const [i, setI] = useState(0);
  const step = theme.steps[i] ?? theme.steps[0];
  const papers = publications.filter((p) => p.topic === theme.topic).slice(0, 3);
  return (
    <section
      id={theme.id}
      className={`grid scroll-mt-28 items-center gap-8 md:grid-cols-2 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}
    >
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] bg-background p-2">
          <AnimatePresence mode="wait">
            {step ? (
              <motion.figure
                key={step.fig}
                initial={{ opacity: 0, scale: 0.96, rotateY: 12 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
              >
                <img
                  src={step.fig}
                  alt={step.caption}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[1.5rem] bg-white object-contain"
                />
                <figcaption className="px-3 pb-2 pt-3 text-sm">
                  <span className="font-semibold">{step.caption}</span>
                  <span className="block text-xs text-muted-foreground">{step.credit}</span>
                </figcaption>
              </motion.figure>
            ) : null}
          </AnimatePresence>
          <Doodle className="absolute right-3 top-3">
            {i + 1}/{theme.steps.length}
          </Doodle>
        </div>
        <div className="mt-3 flex gap-2">
          {theme.steps.map((s, k) => (
            <button
              key={s.fig}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Show figure ${k + 1}`}
              aria-pressed={k === i}
              className={`h-14 flex-1 overflow-hidden rounded-xl border-2 ${k === i ? "border-primary" : "border-transparent opacity-60"}`}
            >
              <img
                src={s.fig}
                alt=""
                loading="lazy"
                className="h-full w-full bg-white object-cover"
              />
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="text-5xl">{theme.emoji}</div>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{theme.title}</h2>
        <p className="mt-3 text-lg text-muted-foreground">{theme.hook}</p>
        <ul className="mt-5 space-y-2">
          {theme.points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-pop" />
              {p}
            </li>
          ))}
        </ul>
        {papers.length ? (
          <div className="mt-6 space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Read more
            </p>
            {papers.map((p) => (
              <a
                key={p.id}
                href={`https://doi.org/${p.doi}`}
                target="_blank"
                rel="noreferrer"
                className="glass block rounded-2xl px-4 py-2 text-sm hover:text-primary"
              >
                {p.title} <span className="text-muted-foreground">· {p.year}</span>
              </a>
            ))}
          </div>
        ) : null}
      </Reveal>
    </section>
  );
}
