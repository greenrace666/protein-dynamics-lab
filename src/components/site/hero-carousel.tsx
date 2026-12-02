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

const SLIDES = [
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

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [playing]);

  const slide = SLIDES[i] ?? SLIDES[0]!;
  return (
    <section
      className="relative isolate h-[92svh] min-h-[560px] overflow-hidden rounded-b-[2.5rem] bg-hero [perspective:1200px]"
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
          className="absolute inset-0 -z-20"
          initial={{ x: "100%", opacity: 0.4 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "-40%", opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        >
          {slide.bg ? (
            <motion.img
              src={slide.bg}
              alt={slide.alt}
              style={{ x: bgX, y: bgY }}
              className="absolute inset-[-4%] h-[108%] w-[108%] object-cover opacity-60 dark:opacity-40"
              fetchPriority="high"
            />
          ) : (
            <div className="grid-paper absolute inset-0" />
          )}
          <div className="absolute inset-0 bg-linear-to-b from-background/30 via-background/10 to-background" />
        </motion.div>
      </AnimatePresence>

      <motion.div
        style={{ y: scrollTxt }}
        className="pointer-events-none absolute inset-x-0 top-[16%] -z-10 select-none text-center sm:top-[14%]"
      >
        <motion.div style={{ x: txtX, y: txtY }}>
          <AnimatePresence mode="wait">
            <motion.h1
              key={slide.word}
              initial={{ y: 60, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-[22vw] font-extrabold leading-none tracking-tighter text-foreground/90 sm:text-[17vw] lg:text-[15vw]"
            >
              {slide.word}
            </motion.h1>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: fgX, rotateY: rotY, rotateX: rotX, y: scrollFg }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto flex w-full max-w-full justify-center px-4 pb-40 sm:pb-0 [transform-style:preserve-3d]"
      >
        <img
          src={group}
          alt="Members of the Protein Dynamics Laboratory"
          className="h-auto max-h-[45svh] w-auto max-w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)] sm:max-h-[92svh]"
          fetchPriority="high"
        />
      </motion.div>

      <motion.div
        style={{ x: useTransform(sx, (v) => v * 60) }}
        className="absolute left-4 top-24 hidden sm:block md:left-10"
      >
        <Doodle className="animate-floaty">hi, we simulate enzymes!</Doodle>
      </motion.div>

      <div className="absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-3 bg-linear-to-t from-background/90 via-background/40 to-transparent px-4 pt-8">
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
        <div className="glass flex items-center gap-1 rounded-full p-1">
          <button
            type="button"
            className="rounded-full p-2 hover:bg-muted"
            aria-label="Previous slide"
            onClick={() => setI((v) => (v - 1 + SLIDES.length) % SLIDES.length)}
          >
            <ChevronLeft className="size-4" />
          </button>
          {SLIDES.map((s, k) => (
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
            onClick={() => setI((v) => (v + 1) % SLIDES.length)}
          >
            <ChevronRight className="size-4" />
          </button>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-muted"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
