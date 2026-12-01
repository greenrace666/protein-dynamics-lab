import { createFileRoute } from "@tanstack/react-router";
import { FoldGame } from "@/components/site/fold-game";
import { SectionTitle, Reveal } from "@/components/site/reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/play")({
  head: () =>
    pageHead(
      "Play: Fold a protein",
      "A small in-browser protein folding puzzle: bury the water-hating beads to find the lowest energy fold.",
    ),
  component: Play,
});

function Play() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <SectionTitle
        kicker="Play"
        title="Fold it like a protein 🧩"
        sub="Proteins fold so their water-hating parts hide together in the middle. Try it on a grid!"
      />
      <Reveal className="mb-8 grid gap-3 sm:grid-cols-3">
        {[
          ["1", "Tap a glowing square next to the last bead to grow the chain."],
          ["2", "Red H beads hate water. Make them touch — each new contact scores −1."],
          ["3", "Lower energy is better. Match the best-known score to win."],
        ].map(([n, t]) => (
          <div key={n} className="glass flex gap-3 rounded-3xl p-4 text-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
              {n}
            </span>
            {t}
          </div>
        ))}
      </Reveal>
      <FoldGame />
    </div>
  );
}
