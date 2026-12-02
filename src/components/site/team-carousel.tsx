import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { MEMBERS } from "@/lib/site-data";
import { SectionTitle } from "@/components/site/reveal";

const AUTOPLAY_MS = 4200;

/**
 * Smooth, self-advancing team strip. It glides on to the next card every few
 * seconds, pauses while hovered or focused, and gives the reader explicit
 * forward/back controls plus dot navigation.
 */
export function TeamCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const cardStep = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !first) return 0;
    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const move = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      const delta = cardStep();
      if (!delta) return;
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      let next = el.scrollLeft + dir * delta;
      // Wrap around at either end so autoplay loops forever.
      if (next > max + 4) next = 0;
      if (next < -4) next = max;
      el.scrollTo({ left: next, behavior: reduced.current ? "auto" : "smooth" });
    },
    [cardStep],
  );

  const jumpTo = useCallback((i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({
      left: Math.min(card.offsetLeft, max),
      behavior: reduced.current ? "auto" : "smooth",
    });
    setIndex(i);
  }, []);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || reduced.current) return;
    const id = window.setInterval(() => move(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, move]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const delta = cardStep();
    if (!delta) return;
    const next = Math.min(MEMBERS.length - 1, Math.max(0, Math.round(el.scrollLeft / delta)));
    setIndex((prev) => (prev === next ? prev : next));
  };

  return (
    <div className="mx-auto max-w-7xl px-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          kicker="Team"
          title="The people behind the simulations"
          sub="Postdocs and doctoral researchers turning microsecond trajectories into stories about enzymes."
        />
        <div className="mb-10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous team member"
            className="glass rounded-full p-3 transition hover:bg-primary hover:text-primary-foreground active:scale-95"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next team member"
            className="glass rounded-full p-3 transition hover:bg-primary hover:text-primary-foreground active:scale-95"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          ref={track}
          onScroll={onScroll}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerCancel={() => setPaused(false)}
          className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MEMBERS.map((m) => (
            <Link
              key={m.slug}
              to="/team"
              hash={m.slug}
              className="glass group relative w-[82vw] max-w-[24rem] shrink-0 snap-start overflow-hidden rounded-[2rem] pt-5 sm:w-80"
            >
              <div className="mx-auto flex h-72 items-end justify-center px-3">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    loading="lazy"
                    className="max-h-full transition duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  />
                ) : (
                  <div className="mb-6 flex size-32 items-center justify-center rounded-full bg-primary font-display text-4xl font-bold text-primary-foreground">
                    {m.name
                      .replace("Dr. ", "")
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                )}
              </div>
              <div className="border-t border-border p-5">
                <p className="font-display text-lg font-bold">{m.name}</p>
                <p className="text-sm text-muted-foreground">{m.role}</p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground/80">
                  {m.project}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          {MEMBERS.map((m, i) => (
            <button
              key={m.slug}
              type="button"
              onClick={() => jumpTo(i)}
              aria-label={`Show ${m.name}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
