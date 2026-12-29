"use client";

import { useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ARCHIVED_HACKATHONS } from "@/lib/archive";
import { Heading, Text } from "../ui";
import ArchiveFilter, {
  isArchiveFilterValue,
  type ArchiveFilterValue,
} from "./ArchiveFilter";
import HackathonCard from "./HackathonCard";
import MeetingList from "./MeetingList";

function ArchiveSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.3 }}
      aria-label={title}
    >
      <h2 className="mb-5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--theme-text-primary)]">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

function HackathonGrid() {
  const [newest, ...older] = ARCHIVED_HACKATHONS;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-12">
      <div className="lg:col-span-7">
        <HackathonCard
          hackathon={newest}
          isPriority
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 57vw, 100vw"
        />
      </div>
      {older.map((hackathon) => (
        <div key={hackathon.href} className="lg:col-span-5">
          <HackathonCard
            hackathon={hackathon}
            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          />
        </div>
      ))}
    </div>
  );
}

interface ArchiveViewProps {
  filter: ArchiveFilterValue;
  onFilterChange: (value: ArchiveFilterValue) => void;
}

function ArchiveView({ filter, onFilterChange }: ArchiveViewProps) {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 short:mb-7">
        <div>
          <Heading level="h1" animate={false}>
            The archive
          </Heading>
          <Text size="lg" variant="secondary" className="mt-2">
            A look back at our hackathons and meetings.
          </Text>
        </div>
        <ArchiveFilter value={filter} onChange={onFilterChange} />
      </div>

      <div className="flex flex-col gap-16 lg:gap-20">
        <AnimatePresence initial={false} mode="popLayout">
          {filter !== "meetings" && (
            <ArchiveSection key="hackathons" title="Hackathons">
              <HackathonGrid />
            </ArchiveSection>
          )}
          {filter !== "hackathons" && (
            <ArchiveSection key="meetings" title="Meetings">
              <MeetingList />
            </ArchiveSection>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Shown until the address is read, so the page arrives with its content */
export function ArchiveFallback() {
  return <ArchiveView filter="all" onFilterChange={() => {}} />;
}

/** The chosen view lives in ?show=, so it can be linked to and shared */
export default function ArchiveBrowser() {
  const requested = useSearchParams().get("show");
  const [filter, setFilter] = useState<ArchiveFilterValue>(
    isArchiveFilterValue(requested) ? requested : "all"
  );

  const handleFilterChange = (value: ArchiveFilterValue) => {
    setFilter(value);
    const address = value === "all" ? "/archive" : `/archive?show=${value}`;
    window.history.replaceState(null, "", address);
  };

  return <ArchiveView filter={filter} onFilterChange={handleFilterChange} />;
}
