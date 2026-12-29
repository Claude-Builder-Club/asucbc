import Link from "next/link";

type HackathonPromoProps = {
  className?: string;
};

export default function HackathonPromo({
  className = "",
}: HackathonPromoProps) {
  return (
    <Link
      href="/hackathon"
      data-umami-event="View Next Hackathon"
      data-umami-event-location="HackathonPromo"
      className={`flex items-center justify-between gap-3 min-h-11 lg:min-h-10 px-4 py-2 rounded-lg sm:rounded-xl border-2 border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] text-left text-sm font-medium text-[var(--theme-text-primary)] hover:border-[var(--theme-text-accent)] transition-colors ${className}`}
    >
      <span>Next hackathon: coming soon</span>
      <span aria-hidden="true" className="text-[var(--theme-text-accent)]">
        →
      </span>
    </Link>
  );
}
