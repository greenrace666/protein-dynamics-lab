import { Link } from "@tanstack/react-router";
import { NAV, LAB, PI } from "@/lib/site-data";
import { LabLogo } from "./logo";
import { SocialLink } from "./social-icon";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card/40 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LabLogo className="size-10" />
            <span className="font-display text-xl font-bold">{LAB.name}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">{LAB.address}</p>
          <div className="mt-4 flex gap-2">
            {PI.links.map((l) => (
              <SocialLink key={l.href} kind={l.kind} href={l.href} />
            ))}
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-muted-foreground">
          <p>
            Part of the{" "}
            <a
              className="underline hover:text-foreground"
              href="http://www.chemistry.iitkgp.ac.in"
              target="_blank"
              rel="noreferrer"
            >
              Department of Chemistry
            </a>
            ,{" "}
            <a
              className="underline hover:text-foreground"
              href="https://www.iitkgp.ac.in"
              target="_blank"
              rel="noreferrer"
            >
              IIT Kharagpur
            </a>
            .
          </p>
          <p className="mt-3">Simulations run on the PARAM Shakti supercomputer, IIT Kharagpur.</p>
          <p className="mt-3">
            © {new Date().getFullYear()} {LAB.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
