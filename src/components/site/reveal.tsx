import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
        <span className="size-1.5 rounded-full bg-pop" /> {kicker}
      </p>
      <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {sub ? <p className="mt-4 text-pretty text-lg text-muted-foreground">{sub}</p> : null}
    </Reveal>
  );
}

/** Small hand-drawn style callout used to steer attention. */
export function Doodle({
  children,
  className,
  compact = false,
}: {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex -rotate-3 items-center gap-1 rounded-2xl rounded-bl-none border-2 border-foreground bg-accent font-display font-semibold text-accent-foreground shadow-[3px_3px_0_0_var(--foreground)] ${
        compact ? "px-2 py-1 text-[11px]" : "px-3 py-1 text-sm"
      } ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
