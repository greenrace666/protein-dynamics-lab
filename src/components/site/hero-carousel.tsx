import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "motion/react";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import group from "@/assets/group.webp";
import lab from "@/assets/lab.webp";
import atoms from "@/assets/atoms.webp";
import poster from "@/assets/poster.webp";
import { Doodle } from "./reveal";

export const HERO_SLIDES = [
  {
    bg: lab,
    word: "PROTEIN",
    sub: "Simulating enzymes at the speed of atoms",
    alt: "The lab's computer workstations",
  },
  {
    bg: atoms,
    word: "DYNAMICS",
    sub: "Rare events, free energies & proton transfer",
    alt: "A ball-and-stick molecular model",
  },
  {
    bg: poster,
    word: "LAB",
    sub: "Department of Chemistry · IIT Kharagpur",
    alt: "Conference poster: effect of glycosylation on human carbonic anhydrase IX",
  },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const mx = useMotionValue(0),
    my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 }),
    sy = useSpring(my, { stiffness: 80, damping: 20 });
  const bgX = useTransform(sx, (v) => v * -14),
    bgY = useTransform(sy, (v) => v * -10);
  const txtX = useTransform(sx, (v) => v * 24),
    txtY = useTransform(sy, (v) => v * 14);
  const fgX = useTransform(sx, (v) => v * 40),
    rotY = useTransform(sx, (v) => v * 4),
    rotX = useTransform(sy, (v) => v * -3);
  const { scrollY } = useScroll();
  const scrollFg = useTransform(scrollY, [0, 700], [0, -90]);
  const scrollTxt = useTransform(scrollY, [0, 700], [0, 120]);
  const doodleX = useTransform(sx, (v) => v * 20);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [playing]);

  const slide = HERO_SLIDES[i] ?? HERO_SLIDES[0]!;
  return (
    <section
      className="relative isolate flex h-[92svh] min-h-[560px] flex-col overflow-hidden rounded-b-[2.5rem] bg-hero [perspective:1200px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-roledescription="carousel"
      aria-label="Lab highlights"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0 -z-20 overflow-hidden"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {slide.bg ? (
            <motion.img
              src={slide.bg}
              alt={slide.alt}
              style={{ x: bgX, y: bgY, scale: 1.06 }}
              className="absolute inset-0 h-full w-full object-cover opacity-60 dark:opacity-40"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <div className="grid-paper absolute inset-0" />
          )}
          <div className="absolute inset-0 bg-linear-to-b from-background/30 via-background/10 to-background" />
        </motion.div>
      </AnimatePresence>

      {/* Title and photo share the column; from `sm` up the caption/controls
          float over the photo's lower edge so the group can stay large. */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-4 pb-5 pt-[clamp(5rem,12svh,7rem)] sm:px-6">
        <motion.div
          style={{ y: scrollTxt }}
          className="pointer-events-none relative z-20 shrink-0 select-none text-center"
        >
          <motion.div style={{ x: txtX, y: txtY }} className="relative">
            <div className="relative inline-flex flex-col items-center align-top">
              <span className="mb-2 w-max whitespace-nowrap xl:absolute xl:right-full xl:top-1/2 xl:mr-4 xl:mb-0 xl:-translate-y-1/2">
                <motion.span style={{ x: doodleX }} className="block">
                  <Doodle compact className="animate-floaty">
                    hi, we simulate enzymes!
                  </Doodle>
                </motion.span>
              </span>
              <div className="relative inline-block w-max align-top">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={slide.word}
                    initial={{ y: 60, opacity: 0, filter: "blur(10px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -60, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="pr-[0.05em] font-display text-[min(19vw,30svh)] font-extrabold leading-none tracking-tighter text-foreground/90 sm:text-[min(17vw,28svh)] lg:text-[min(15vw,28svh)]"
                  >
                    {slide.word}
                  </motion.h1>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: fgX, rotateY: rotY, rotateX: rotX, y: scrollFg }}
          className="pointer-events-none relative z-10 mt-3 flex min-h-0 flex-1 items-end justify-center [transform-style:preserve-3d]"
        >
          <img
            src={group}
            alt="Members of the Protein Dynamics Laboratory"
            width={687}
            height={267}
            className="h-full max-h-[clamp(14rem,58svh,44rem)] w-auto max-w-[100vw] object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>

        <div className="relative z-30 mt-4 flex shrink-0 flex-col items-center gap-3 bg-linear-to-t from-background/90 via-background/40 to-transparent sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:px-4 sm:pb-5 sm:pt-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={slide.sub}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass rounded-full px-4 py-2 text-center text-sm font-medium"
            >
              {slide.sub}
            </motion.p>
          </AnimatePresence>
          {/* Equal left/right padding keeps the slide dots exactly under the
              caption; the pause control fills the right padding. */}
          <div className="glass relative flex items-center gap-1 rounded-full py-1 pr-10 pl-10">
            <button
              type="button"
              className="rounded-full p-2 hover:bg-muted"
              aria-label="Previous slide"
              onClick={() => setI((v) => (v - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            >
              <ChevronLeft className="size-4" />
            </button>
            {HERO_SLIDES.map((s, k) => (
              <button
                key={s.word}
                type="button"
                aria-label={`Slide ${k + 1}`}
                aria-current={k === i}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"}`}
              />
            ))}
            <button
              type="button"
              className="rounded-full p-2 hover:bg-muted"
              aria-label="Next slide"
              onClick={() => setI((v) => (v + 1) % HERO_SLIDES.length)}
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full p-2 hover:bg-muted"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
