import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, Send, X, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useRouterState } from "@tanstack/react-router";
import { askLab } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Msg = { role: "user" | "assistant"; content: string };

export function openAsk(prompt?: string) {
  window.dispatchEvent(new CustomEvent("pdl-ask", { detail: prompt ?? "" }));
}

const SUGGEST = [
  "What does the lab study?",
  "Explain proton transfer simply",
  "How can I join for a PhD?",
  "What is carbonic anhydrase IX?",
];

export function AskAI() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const ask = useServerFn(askLab);
  const page = useRouterState({ select: (s) => s.location.pathname });
  const endRef = useRef<HTMLDivElement>(null);

  const send = async (q: string) => {
    const question = q.trim();
    if (!question || busy) return;
    const history = msgs.slice(-10);
    setMsgs((m) => [...m, { role: "user", content: question }]);
    setText("");
    setBusy(true);
    try {
      const r = await ask({ data: { question, page, history } });
      setMsgs((m) => [...m, { role: "assistant", content: r.error ?? r.answer }]);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  };
  const sendRef = useRef(send);
  sendRef.current = send;

  useEffect(() => {
    const h = (e: Event) => {
      setOpen(true);
      const p = (e as CustomEvent<string>).detail;
      if (p) void sendRef.current(p);
    };
    window.addEventListener("pdl-ask", h);
    return () => window.removeEventListener("pdl-ask", h);
  }, []);
  useEffect(() => endRef.current?.scrollIntoView({ block: "end" }), [msgs, busy]);

  return (
    <>
      <SelectionMenu />
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-accent px-4 py-3 font-display font-semibold text-accent-foreground shadow-[4px_4px_0_0_var(--foreground)]"
        aria-label="Ask the lab assistant"
      >
        <Sparkles className="size-5" /> <span className="hidden sm:inline">Ask the lab</span>
      </motion.button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            className="glass fixed inset-x-3 bottom-20 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:right-5 sm:w-[400px]"
            role="dialog"
            aria-label="Lab assistant"
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2 font-display font-semibold">
                <Sparkles className="size-4 text-primary" /> Lab assistant
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
              >
                <X className="size-4" />
              </Button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {msgs.length === 0 ? (
                <div className="space-y-3">
                  <p className="text-muted-foreground">
                    Ask anything about our research, people or how to join. Tip: select any text on
                    the page to have it explained.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGEST.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void send(s)}
                        className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-left text-xs hover:border-primary"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === "user"
                      ? "ml-8 rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground"
                      : "mr-6 whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-muted px-3 py-2"
                  }
                >
                  {m.content}
                </div>
              ))}
              {busy ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" /> Thinking…
                </div>
              ) : null}
              <div ref={endRef} />
            </div>
            <form
              className="flex gap-2 border-t border-border p-3"
              onSubmit={(e) => {
                e.preventDefault();
                void send(text);
              }}
            >
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask about the lab…"
                rows={1}
                className="min-h-10 resize-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(text);
                  }
                }}
                aria-label="Your question"
              />
              <Button type="submit" size="icon" disabled={busy || !text.trim()} aria-label="Send">
                <Send className="size-4" />
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

/** Contextual AI menu that appears over selected text. */
function SelectionMenu() {
  const [pos, setPos] = useState<{ x: number; y: number; text: string } | null>(null);
  useEffect(() => {
    const update = () => {
      const sel = window.getSelection();
      const t = sel?.toString().trim() ?? "";
      if (!sel || t.length < 4 || sel.rangeCount === 0) {
        setPos(null);
        return;
      }
      const node = sel.anchorNode?.parentElement;
      if (!node?.closest("main") || node.closest("[role=dialog]")) {
        setPos(null);
        return;
      }
      const r = sel.getRangeAt(0).getBoundingClientRect();
      setPos({
        x: Math.min(Math.max(r.left + r.width / 2, 120), window.innerWidth - 120),
        y: Math.max(r.top - 10, 60),
        text: t.slice(0, 600),
      });
    };
    const later = () => setTimeout(update, 10);
    document.addEventListener("mouseup", later);
    document.addEventListener("touchend", later);
    document.addEventListener("keyup", later);
    const hide = () => setPos(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      document.removeEventListener("mouseup", later);
      document.removeEventListener("touchend", later);
      document.removeEventListener("keyup", later);
      window.removeEventListener("scroll", hide);
    };
  }, []);
  if (!pos) return null;
  const act = (p: string) => {
    openAsk(`${p}: "${pos.text}"`);
    setPos(null);
    window.getSelection()?.removeAllRanges();
  };
  return (
    <div
      className="glass fixed z-[60] flex -translate-x-1/2 -translate-y-full gap-1 rounded-full p-1 text-xs"
      style={{ left: pos.x, top: pos.y }}
      onMouseUp={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="rounded-full px-3 py-1.5 font-medium hover:bg-primary hover:text-primary-foreground"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => act("Explain simply")}
      >
        ✨ Explain
      </button>
      <button
        type="button"
        className="rounded-full px-3 py-1.5 font-medium hover:bg-primary hover:text-primary-foreground"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => act("Summarise in one line")}
      >
        Summarise
      </button>
      <button
        type="button"
        className="rounded-full px-3 py-1.5 font-medium hover:bg-primary hover:text-primary-foreground"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => act("Which lab paper relates to this")}
      >
        Related paper
      </button>
    </div>
  );
}
