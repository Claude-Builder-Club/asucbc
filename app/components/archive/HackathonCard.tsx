import Image from "next/image";
import Link from "next/link";
import type { ArchivedHackathon } from "@/lib/archive";

interface HackathonCardProps {
  hackathon: ArchivedHackathon;
  /** The first photo is on screen at load, so it skips lazy loading */
  isPriority?: boolean;
  sizes: string;
}

/** Large photo with the event name on it and its tracks underneath */
export default function HackathonCard({
  hackathon,
  isPriority = false,
  sizes,
}: HackathonCardProps) {
  return (
    <Link
      id={hackathon.id}
      href={hackathon.href}
      className="group flex flex-col h-full rounded-2xl scroll-mt-24"
      data-umami-event="Open Past Hackathon"
      data-umami-event-value={hackathon.title}
    >
      <div className="relative overflow-hidden rounded-2xl h-72 sm:h-96 lg:h-[27rem] short:h-[22rem]">
        <Image
          src={hackathon.photo}
          alt={hackathon.photoAlt}
          placeholder="blur"
          fill
          priority={isPriority}
          sizes={sizes}
          className="object-cover !duration-700 !transition-transform ease-out group-hover:scale-[1.04] motion-reduce:!transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a]/90 via-[#1a0f0a]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-white">
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {hackathon.title}
          </h3>
          <p className="mt-1.5 text-base text-white/85">
            {hackathon.dateLabel}, {hackathon.location}
          </p>
        </div>
      </div>

      <p className="mt-4 px-1 leading-relaxed text-[var(--theme-text-primary)]/75">
        <span className="font-semibold text-[var(--theme-text-primary)]">
          Tracks:
        </span>{" "}
        {hackathon.tracks.join(" · ")}
      </p>
      <p className="mt-2 px-1 font-medium text-[var(--theme-text-primary)] underline decoration-[var(--theme-text-accent)] decoration-2 underline-offset-4 group-hover:text-[var(--theme-text-accent)]">
        See the event
      </p>
    </Link>
  );
}
