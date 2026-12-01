import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { GraduationCap, Microscope } from "lucide-react";
import { MEMBERS, PI, type Member } from "@/lib/site-data";
import { Reveal, SectionTitle } from "@/components/site/reveal";
import { SocialLink } from "@/components/site/social-icon";
import { pageHead } from "@/lib/seo";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  head: () =>
    pageHead(
      "Team",
      "PhD scholars and postdoctoral fellows of the Protein Dynamics Laboratory, IIT Kharagpur: education, projects and links.",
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
          className="size-20 rounded-full bg-primary/20 object-cover object-top"
          loading="lazy"
        />
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Group leader</p>
          <p className="truncate font-display text-xl font-bold">{PI.name}</p>
          <p className="text-sm text-muted-foreground">{PI.title}</p>
        </div>
      </Link>
      {groups.map((g) => (
        <section key={g.role} className="mb-16">
          <h2 className="mb-6 text-3xl font-bold">{g.title}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MEMBERS.filter((m) => m.role === g.role).map((m, k) => (
              <Card key={m.slug} m={m} k={k} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Card({ m, k }: { m: Member; k: number }) {
  return (
    <Reveal delay={k * 0.06}>
      <motion.article
        id={m.slug}
        whileHover={{ y: -6 }}
        className="glass flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[2rem]"
      >
        <div className="relative flex h-64 items-end justify-center overflow-hidden bg-linear-to-b from-primary/25 to-transparent">
          <div className="grid-paper absolute inset-0 opacity-60" />
          {m.photo ? (
            <img
              src={m.photo}
              alt={m.name}
              loading="lazy"
              className="relative max-h-[95%] object-contain drop-shadow-xl"
            />
          ) : (
            <div className="relative mb-10 flex size-32 items-center justify-center rounded-full border-2 border-foreground bg-accent font-display text-4xl font-bold text-accent-foreground">
              {m.name
                .replace("Dr. ", "")
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur">
            {m.role}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl font-bold">{m.name}</h3>
          <p className="mt-2 flex gap-2 text-sm">
            <Microscope className="mt-0.5 size-4 shrink-0 text-primary" />
            {m.project}
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {m.education.map((e) => (
              <li key={e} className="flex gap-2">
                <GraduationCap className="mt-0.5 size-4 shrink-0" />
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {m.highlights.map((h) => (
              <span key={h} className="rounded-full bg-muted px-2 py-0.5 text-xs">
                {h}
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {m.socials.map((s) => (
              <SocialLink key={s.href} kind={s.kind} href={s.href} />
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
