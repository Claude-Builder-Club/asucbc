import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/ui/PageShell";
import { Button } from "../components/ui";
import { CLUB_LINKS, INSTAGRAM_HANDLE } from "@/lib/club-info";

export const metadata: Metadata = {
  title: "Next hackathon | ASU Claude Builder Club",
  description:
    "Our next hackathon is coming soon. We announce it first on Discord and Instagram.",
};

/** The Claude spark, painted in the accent color and turning slowly */
function Spark({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`aspect-square bg-[var(--theme-text-accent)] [mask:url(/claude.svg)_center/contain_no-repeat] motion-safe:animate-[spin_90s_linear_infinite] ${className}`}
    />
  );
}

export default function HackathonPage() {
  return (
    <PageShell className="justify-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[7fr_5fr] items-center gap-10 lg:gap-16">
        <div>
          <Spark className="w-20 mb-8 lg:hidden" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl short:text-5xl font-bold tracking-tight leading-[1.1] text-balance text-[var(--theme-text-primary)]">
            The next hackathon is coming soon
          </h1>
          <p className="mt-5 max-w-xl text-lg sm:text-xl leading-relaxed text-[var(--theme-text-primary)]/75">
            We&apos;ll announce the date, tracks and sign-up on our Discord and
            Instagram first.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={CLUB_LINKS.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="Join Discord"
              data-umami-event-location="Hackathon"
            >
              <Button size="lg" fullWidth>
                Join our Discord
              </Button>
            </a>
            <a
              href={CLUB_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="Follow Instagram"
              data-umami-event-location="Hackathon"
            >
              <Button size="lg" variant="glass" fullWidth>
                Follow {INSTAGRAM_HANDLE}
              </Button>
            </a>
          </div>

          <p className="mt-10 short:mt-7 text-base text-[var(--theme-text-primary)]/75">
            Until then, look back at our{" "}
            <Link
              href="/archive?show=hackathons"
              className="font-medium text-[var(--theme-text-primary)] underline decoration-[var(--theme-text-accent)] decoration-2 underline-offset-4 hover:text-[var(--theme-text-accent)]"
            >
              past hackathons
            </Link>
            .
          </p>
        </div>

        <Spark className="hidden lg:block w-full max-w-md justify-self-end" />
      </div>
    </PageShell>
  );
}
