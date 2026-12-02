import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { GraduationCap, Microscope } from "lucide-react";
import { MEMBERS, PI, type Member } from "@/lib/site-data";
import { Reveal, SectionTitle, Doodle } from "@/components/site/reveal";
import { SocialLink } from "@/components/site/social-icon";
import { pageHead } from "@/lib/seo";
import { preloadImages } from "@/lib/image-preload";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  head: () =>
    pageHead(
      "Team",
      "PhD scholars and postdoctoral fellows of the Protein Dynamics Laboratory, IIT Kharagpur: education, projects and links.",
      { links: preloadImages([PI.photo, ...MEMBERS.map((m) => m.photo)]) },
    ),
  component: Team,
});

function Team() {
  const groups: { title: string; role: Member["role"] }[] = [
    { title: "Postdoctoral fellows", role: "Postdoctoral Fellow" },
    { title: "PhD scholars", role: "PhD Scholar" },
  ];
  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <SectionTitle
        kicker="Team"
        title="Meet the lab"
        sub="Chemists, physicists and biologists who love watching molecules move."
      />
      <Link
        to="/pi"
        className="glass mb-16 flex items-center gap-4 rounded-[2rem] p-4 pr-6 transition hover:-translate-y-1"
      >
        <img
          src={PI.photo}
          alt={PI.name}
          width={751}
          height={900}
          className="size-20 rounded-full bg-primary/20 object-cover object-top"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Group leader</p>
          <p className="truncate font-display text-xl font-bold">{PI.name}</p>
          <p className="text-sm text-muted-foreground">{PI.title}</p>
        </div>
      </Link>
      {groups.map((g) => (
        <section key={g.role} className="mb-20">
          <h2 className="mb-8 text-3xl font-bold">{g.title}</h2>
          <div className="space-y-20">
            {MEMBERS.filter((m) => m.role === g.role).map((m) => {
              // Alternate against the member's position in the full roster, so the
              // last postdoc and the first PhD scholar do not both get a left portrait.
              const flip = MEMBERS.indexOf(m) % 2 === 1;
              return <Card key={m.slug} m={m} flip={flip} />;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/** A journal name becomes a spoken-phrase line: "Paper in <journal>". */
function describeHighlight(h: string) {
  return /\d{4}$/.test(h) && /^[A-Z]/.test(h) ? `Paper in ${h}` : h;
}

/**
 * One member: the cut-out portrait floats on its own side (alternating left/right
 * down the page) and the details sit beside it as a bullet list.
 */
function Card({ m, flip }: { m: Member; flip: boolean }) {
  return (
    <Reveal>
      <article
        id={m.slug}
        className="grid scroll-mt-28 items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12"
      >
        {/* Portrait side — order swapped on alternate rows. */}
        <motion.div
          initial={false}
          whileHover={{ y: -8 }}
          className={`relative mx-auto w-full max-w-xs ${flip ? "md:order-2" : ""}`}
        >
          <div className="absolute inset-4 -z-10 rounded-full bg-primary/25 blur-3xl" />
          <div className="grid-paper absolute inset-x-0 bottom-0 -z-10 h-3/4 opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]" />
          <img
            src={m.photo}
            alt={m.name}
            loading="eager"
            decoding="async"
            className="animate-floaty relative w-full drop-shadow-2xl"
          />
        </motion.div>

        {/* Details side. */}
        <div className={`min-w-0 ${flip ? "md:order-1" : ""}`}>
          <Doodle className="mb-2 text-xl leading-tight">{m.name}</Doodle>
          <p className="mt-2 flex items-start gap-2 text-muted-foreground">
            <Microscope className="mt-1 size-4 shrink-0 text-primary" />
            {m.project}
          </p>

          <ul className="mt-5 space-y-2.5">
            {m.education.map((e) => (
              <li key={e} className="flex gap-3">
                <GraduationCap className="mt-1 size-4 shrink-0 text-pop" />
                <span className="text-sm">{e}</span>
              </li>
            ))}
            {m.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-pop" />
                <span className="text-sm text-muted-foreground">{describeHighlight(h)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {m.socials.map((s) => (
              <SocialLink key={s.href} kind={s.kind} href={s.href} />
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
