import Link from "next/link";

/** Sits under the header on every archived event page */
export default function PastEventBar() {
  return (
    <div className="border-b border-[var(--theme-card-border)] bg-[var(--theme-gradient-accent)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-1 flex flex-wrap items-center justify-between gap-x-6 text-[15px] text-[var(--theme-text-primary)]">
        <Link
          href="/archive"
          className="inline-flex items-center min-h-9 max-lg:min-h-11 font-medium hover:text-[var(--theme-text-accent)]"
        >
          <span aria-hidden="true" className="mr-2">
            ←
          </span>
          Back to the archive
        </Link>
        <Link
          href="/hackathon"
          className="inline-flex items-center min-h-9 max-lg:min-h-11 underline underline-offset-4 hover:text-[var(--theme-text-accent)]"
        >
          This event is over. See what&apos;s next
        </Link>
      </div>
    </div>
  );
}
