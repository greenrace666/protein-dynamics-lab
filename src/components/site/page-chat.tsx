"use client";

import { ClientOnly, useRouterState } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  OpenIn,
  OpenInContent,
  OpenInLabel,
  OpenInProviderItem,
  OpenInSeparator,
  OpenInTrigger,
  type ProviderKey,
} from "@/components/ui/open-in-chat";
import { MD_PAGES, pageMarkdown, type PageSlug } from "@/lib/markdown";

function slugFor(pathname: string): PageSlug | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return MD_PAGES.find((p) => p.path === clean)?.slug ?? null;
}

function chatPrompt(slug: PageSlug) {
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  return pageMarkdown(slug, origin);
}

export function CopyPageButton() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [copied, setCopied] = useState(false);
  const slug = slugFor(pathname);

  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      className="rounded-full"
      aria-label="Copy this page as Markdown"
      title="Copy this page as Markdown"
      disabled={slug === null}
      onClick={async () => {
        if (slug === null) return;
        try {
          await navigator.clipboard.writeText(chatPrompt(slug));
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
    </Button>
  );
}

const MENU: ProviderKey[] = ["chatgpt", "claude", "perplexity", "t3"];

export function PageChatMenu({ className }: { className?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const slug = slugFor(pathname);
  if (slug === null) return null;

  return (
    <ClientOnly
      fallback={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={`rounded-full gap-1.5 px-3 ${className ?? ""}`}
          disabled
        >
          <span>Open in chat</span>
        </Button>
      }
    >
      <OpenIn query={chatPrompt(slug)}>
        <OpenInTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={`rounded-full gap-1.5 px-3 ${className ?? ""}`}
            aria-label="Open this page in an AI chat"
            title="Ask an AI about this page"
          >
            <span>Open in chat</span>
          </Button>
        </OpenInTrigger>
        <OpenInContent data-lenis-prevent>
          <OpenInLabel className="text-xs text-muted-foreground">Ask about this page</OpenInLabel>
          {MENU.map((p) => (
            <OpenInProviderItem key={p} provider={p} />
          ))}
          <OpenInSeparator />
          <p className="px-2 py-1.5 text-xs leading-snug text-muted-foreground">
            The page is sent as Markdown. Or{" "}
            <a
              className="underline decoration-dotted underline-offset-2 hover:text-foreground"
              href={`/md/${slug === "" ? "index" : slug}`}
              target="_blank"
              rel="noreferrer"
            >
              view it as .md
            </a>
            .
          </p>
        </OpenInContent>
      </OpenIn>
    </ClientOnly>
  );
}
