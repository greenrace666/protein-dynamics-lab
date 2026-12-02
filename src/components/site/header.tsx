import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useState } from "react";
import { NAV, LAB } from "@/lib/site-data";
import { LabLogo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { CommandSearch } from "./command-search";
import { CopyPageButton, PageChatMenu } from "./page-chat";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 120], [16, 8]);
  const [open, setOpen] = useState(false);
  return (
    <motion.header style={{ top: y }} className="fixed inset-x-0 z-40 px-3">
      <div className="glass mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 rounded-full px-3 pl-2">
        <Link to="/" className="flex min-w-0 items-center gap-2" aria-label={`${LAB.name} home`}>
          <LabLogo className="size-9 shrink-0" />
          <span className="truncate font-display text-sm font-bold leading-tight sm:text-base">
            Protein Dynamics<span className="hidden text-primary sm:inline"> Lab</span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-0.5 whitespace-nowrap min-[1120px]:flex"
          aria-label="Main"
        >
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-2.5 py-1.5 text-[13px] font-medium text-muted-foreground transition hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <PageChatMenu className="hidden sm:inline-flex" />
          <CopyPageButton />
          <CommandSearch />
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full min-[1120px]:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="font-display">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-4" aria-label="Mobile">
                {NAV.map((n, i) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: n.to === "/" }}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 font-display text-lg font-semibold data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
                  >
                    <span className="font-mono text-xs opacity-60">0{i + 1}</span>
                    {n.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 border-t border-border px-4 pt-4">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Ask about this page
                </p>
                <PageChatMenu className="w-full justify-start border border-border" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
