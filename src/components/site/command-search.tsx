import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { NAV, MEMBERS, PI } from "@/lib/site-data";
import { publications } from "@/lib/publications";

export function CommandSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const go = (to: string) => {
    setOpen(false);
    void navigate({ to });
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background/50 px-3 text-sm text-muted-foreground hover:text-foreground"
      >
        <Search className="size-4" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden rounded bg-muted px-1.5 font-mono text-[10px] lg:inline">⌘K</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search people, papers, pages…" value={q} onValueChange={setQ} />
        <CommandList data-lenis-prevent>
          <CommandEmpty>No match. Try the AI options below.</CommandEmpty>
          {q.trim() ? (
            <CommandGroup heading="Ask an AI">
              {(
                [
                  ["ChatGPT", "chatgpt"],
                  ["Claude", "claude"],
                  ["Perplexity", "perplexity"],
                ] as const
              ).map(([label, key]) => {
                const url = (
                  {
                    chatgpt: `https://chatgpt.com/?${new URLSearchParams({ hints: "search", prompt: q })}`,
                    claude: `https://claude.ai/new?${new URLSearchParams({ q })}`,
                    perplexity: `https://www.perplexity.ai/search/new?${new URLSearchParams({ q })}`,
                  } as const
                )[key];
                return (
                  <CommandItem
                    key={key}
                    value={`ask ${label} ${q}`}
                    onSelect={() => {
                      setOpen(false);
                      window.open(url, "_blank", "noopener,noreferrer");
                    }}
                  >
                    Ask {label}: “{q}”
                  </CommandItem>
                );
              })}
            </CommandGroup>
          ) : null}
          <CommandGroup heading="Pages">
            {NAV.map((n) => (
              <CommandItem key={n.to} value={`page ${n.label}`} onSelect={() => go(n.to)}>
                {n.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="People">
            <CommandItem value={PI.name} onSelect={() => go("/pi")}>
              {PI.name} — PI
            </CommandItem>
            {MEMBERS.map((m) => (
              <CommandItem
                key={m.slug}
                value={`${m.name} ${m.project}`}
                onSelect={() => go("/team")}
              >
                {m.name} — {m.role}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Publications">
            {publications.map((p) => (
              <CommandItem
                key={p.id}
                value={`${p.title} ${p.year} ${p.venue}`}
                onSelect={() => {
                  setOpen(false);
                  window.open(`https://doi.org/${p.doi}`, "_blank", "noopener");
                }}
              >
                <span className="truncate">
                  {p.year} · {p.title}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
