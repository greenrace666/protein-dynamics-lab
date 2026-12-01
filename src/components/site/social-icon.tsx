import {
  Globe,
  Linkedin,
  Mail,
  GraduationCap,
  Twitter,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import type { SocialKind } from "@/lib/site-data";

const MAP = {
  linkedin: Linkedin,
  scholar: GraduationCap,
  orcid: BookOpen,
  email: Mail,
  x: Twitter,
  researchgate: FlaskConical,
  web: Globe,
};
const LABEL: Record<SocialKind, string> = {
  linkedin: "LinkedIn",
  scholar: "Google Scholar",
  orcid: "ORCID",
  email: "Email",
  x: "X (Twitter)",
  researchgate: "ResearchGate",
  web: "Website",
};

export function SocialLink({ kind, href }: { kind: SocialKind; href: string }) {
  const Icon = MAP[kind];
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={LABEL[kind]}
      title={LABEL[kind]}
      className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
    >
      <Icon className="size-4" />
    </a>
  );
}
