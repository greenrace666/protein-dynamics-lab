import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { Award, Download, ExternalLink, FileText, Youtube } from "lucide-react";
import { PI, COURSES } from "@/lib/site-data";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { SocialLink } from "@/components/site/social-icon";
import { pageHead } from "@/lib/seo";
import { preloadImages } from "@/lib/image-preload";

export const Route = createFileRoute("/pi")({
  head: () =>
    pageHead(
      "Prof. Srabani Taraphder",
      "Professor of Chemistry at IIT Kharagpur: education, career, awards, research interests, CV and NPTEL courses.",
      { links: preloadImages([PI.photo]) },
    ),
  component: PiPage,
});

function PiPage() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const ring = useTransform(scrollY, [0, 600], [0, 90]);
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <motion.div
            style={{ rotate: ring }}
            className="absolute inset-4 -z-10 rounded-full border-[3px] border-dashed border-primary/50"
          />
          <div className="absolute inset-10 -z-10 rounded-full bg-linear-to-br from-primary/50 to-accent/50 blur-2xl" />
          <motion.img
            style={{ y }}
            src={PI.photo}
            alt={PI.name}
            width={751}
            height={900}
            className="relative w-full [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <Doodle className="absolute -left-2 bottom-16">Dr.Srabani Taraphder </Doodle>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Principal investigator
          </p>
          <h1 className="mt-2 text-5xl font-bold leading-none sm:text-6xl">{PI.name}</h1>
          <p className="mt-3 text-lg">{PI.title}</p>
          <p className="mt-4 text-muted-foreground">{PI.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {PI.links.map((l) => (
              <SocialLink key={l.href} kind={l.kind} href={l.href} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PI.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-3 text-center">
                <div className="font-display text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24">
        <SectionTitle kicker="Journey" title="Experience" />
        <ol className="relative ml-3 border-l-2 border-dashed border-primary/50">
          {PI.timeline.map((t, k) => (
            <Reveal key={t.year + t.title} delay={k * 0.03}>
              <li className="relative mb-5 ml-6">
                <span className="absolute -left-[33px] top-3 size-4 rounded-full border-2 border-foreground bg-accent" />
                <div className="glass rounded-2xl p-4">
                  <span className="font-mono text-xs text-primary">{t.year}</span>
                  <p className="font-display font-bold">{t.title}</p>
                  <p className="text-sm text-muted-foreground">{t.place}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-2">
        <Reveal className="glass rounded-[2rem] p-6">
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Award className="size-6 text-pop" /> Honours
          </h2>
          <ul className="mt-4 space-y-2">
            {PI.awards.map((a) => (
              <li key={a} className="rounded-xl bg-muted/60 px-3 py-2">
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="glass rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">Research interests</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {PI.interests.map((a) => (
              <span
                key={a}
                className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm"
              >
                {a}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mt-20">
        <SectionTitle
          kicker="Teaching"
          title="NPTEL courses"
          sub="Free online courses taught by Prof. Taraphder."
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
                <div className="grid aspect-video place-items-center bg-linear-to-br from-primary/30 to-accent/40">
                  <Youtube className="size-10 text-primary" />
                </div>
              )}
              <div className="p-5">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
                <a
                  className="mt-3 inline-block text-sm font-semibold text-primary"
                  href={c.nptel}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Playlist→
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle kicker="CV" title="CV" />
        <div className="glass overflow-hidden rounded-[2rem] bg-muted/40">
          {/* Native PDF frame: the browser's own viewer handles scrolling, text
              selection and mobile pinching, with no third-party embed in between. */}
          <object
            data={PI.cv}
            type="application/pdf"
            className="h-[75vh] w-full"
            aria-label="Bio-sketch of Prof. Srabani Taraphder"
          >
            <div className="grid h-full place-items-center p-6 text-center">
              <div>
                <FileText className="mx-auto size-10 text-primary" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Your browser can't show PDFs inline.
                </p>
                <a
                  href={PI.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-2 font-semibold text-primary"
                >
                  Open the PDF <ExternalLink className="size-4" />
                </a>
              </div>
            </div>
          </object>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
          <a
            href={PI.cv}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-primary"
          >
            <FileText className="size-4" /> Open the PDF
          </a>
          <a
            href={PI.cv}
            download="Srabani-Taraphder-biosketch.pdf"
            className="inline-flex items-center gap-2 text-primary"
          >
            <Download className="size-4" /> Download
          </a>
          <a
            href={PI.cvSource}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground"
          >
            <ExternalLink className="size-4" /> IIT KGP original
          </a>
        </div>
      </section>
    </div>
  );
}
