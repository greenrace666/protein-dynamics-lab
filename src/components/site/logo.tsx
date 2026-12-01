export function LabLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" className="fill-primary" />
      <path
        d="M12 30 C 18 10, 30 38, 36 18"
        fill="none"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="stroke-primary-foreground"
      />
      <circle cx="12" cy="30" r="4" className="fill-accent" />
      <circle cx="24" cy="24" r="3.4" className="fill-primary-foreground" />
      <circle cx="36" cy="18" r="4" className="fill-pop" />
    </svg>
  );
}
