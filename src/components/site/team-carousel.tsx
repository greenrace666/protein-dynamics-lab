import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { MEMBERS } from "@/lib/site-data";
import { SectionTitle } from "@/components/site/reveal";

const SPEED_PX_PER_SEC = 45;
const MAX_FRAME_MS = 64;

export function TeamCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const paused = hovered || focused || interacting;
  const [inView, setInView] = useState(true);

  const pausedRef = useRef(paused);
  const inViewRef = useRef(inView);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  const cardStep = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !first) return 0;
    const styles = window.getComputedStyle(el);
    const gapRaw =
      styles.columnGap && styles.columnGap !== "normal" ? styles.columnGap : styles.gap;
    const gap = Number.parseFloat(gapRaw || "0") || 0;
    const width = first.getBoundingClientRect().width || first.offsetWidth || 0;
    return width + gap;
  }, []);

  const loopWidth = useCallback(() => {
    const el = track.current;
    if (!el) return 0;
    const n = MEMBERS.length;
    const a = el.children[0] as HTMLElement | undefined;
    const b = el.children[n] as HTMLElement | undefined;
    const diff = a && b ? b.offsetLeft - a.offsetLeft : 0;
    if (diff > 0) return diff;
    return el.scrollWidth / 2;
  }, []);

  const normalize = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const w = loopWidth();
    if (w <= 0) return;
    let s = el.scrollLeft;
    while (s >= w) s -= w;
    while (s < 0) s += w;
    el.scrollLeft = s;
  }, [loopWidth]);

  const move = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      const delta = cardStep() || el.clientWidth || 0;
      if (!delta) return;
      const w = loopWidth();
      let next = el.scrollLeft + dir * delta;
      if (w > 0) next = ((next % w) + w) % w;
      el.scrollLeft = next;
    },
    [cardStep, loopWidth],
  );

  const jumpTo = useCallback(
    (i: number) => {
      const el = track.current;
      const card = el?.children[i] as HTMLElement | undefined;
      if (!el || !card) return;
      el.scrollLeft = card.offsetLeft;
      normalize();
      setIndex(i);
    },
    [normalize],
  );

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduced.current = mql.matches;
    };
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      {
        threshold: 0.35,
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    let cancelled = false;
    let raf = 0;
    let last = 0;
    const baseSpeed = SPEED_PX_PER_SEC;

    const frame = (t: number) => {
      if (cancelled) return;
      const dt = last ? Math.min(MAX_FRAME_MS, t - last) : 0;
      last = t;

      if (inViewRef.current && !pausedRef.current && dt > 0) {
        const speed = reduced.current ? baseSpeed * 0.5 : baseSpeed;
        const w = loopWidth();
        let next = el.scrollLeft + (speed * dt) / 1000;
        if (w > 0) next = ((next % w) + w) % w;
        el.scrollLeft = next;
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [loopWidth]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const delta = cardStep();
    if (!delta) return;
    const n = MEMBERS.length;
    const raw = Math.round(el.scrollLeft / delta) % n;
    const next = ((raw % n) + n) % n;
    setIndex((prev) => (prev === next ? prev : next));
  };

  const renderCard = (m: (typeof MEMBERS)[number], key: string, duplicate: boolean) => (
    <Link
      key={key}
      to="/team"
      hash={m.slug}
      tabIndex={duplicate ? -1 : undefined}
      aria-hidden={duplicate ? true : undefined}
      className="glass group relative w-[82vw] max-w-[24rem] shrink-0 overflow-hidden rounded-[2rem] pt-5 sm:w-80"
    >
      <div className="mx-auto flex h-72 items-end justify-center px-3">
        {m.photo ? (
          <img
            src={m.photo}
            alt={duplicate ? "" : m.name}
            loading="eager"
            decoding="async"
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
  );

  return (
    <div className="mx-auto max-w-6xl px-5">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
      >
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
          ref={track}
          onScroll={onScroll}
          onPointerDown={() => setInteracting(true)}
          onPointerUp={() => setInteracting(false)}
          onPointerCancel={() => setInteracting(false)}
          onPointerLeave={() => setInteracting(false)}
          data-lenis-prevent
          className="relative flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MEMBERS.map((m) => renderCard(m, m.slug, false))}
          {MEMBERS.map((m) => renderCard(m, `${m.slug}--dup`, true))}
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
