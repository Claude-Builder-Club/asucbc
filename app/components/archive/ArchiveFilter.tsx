"use client";

import { motion } from "framer-motion";

export const ARCHIVE_FILTERS = [
  { value: "all", label: "Everything" },
  { value: "hackathons", label: "Hackathons" },
  { value: "meetings", label: "Meetings" },
] as const;

export type ArchiveFilterValue = (typeof ARCHIVE_FILTERS)[number]["value"];

export const isArchiveFilterValue = (
  value: string | null
): value is ArchiveFilterValue =>
  ARCHIVE_FILTERS.some((filter) => filter.value === value);

interface ArchiveFilterProps {
  value: ArchiveFilterValue;
  onChange: (value: ArchiveFilterValue) => void;
}

/** Glass switch whose pill slides to the chosen view */
export default function ArchiveFilter({ value, onChange }: ArchiveFilterProps) {
  return (
    <div
      role="group"
      aria-label="Show in the archive"
      className="flex sm:self-start lg:self-auto p-1 rounded-xl border border-[var(--theme-glass-border)] bg-[var(--theme-glass-bg)] backdrop-blur-md"
    >
      {ARCHIVE_FILTERS.map((filter) => {
        const isActive = filter.value === value;
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
            data-umami-event="Archive Filter"
            data-umami-event-value={filter.value}
            className={`relative flex-1 whitespace-nowrap px-3.5 sm:px-4 min-h-9 max-lg:min-h-11 rounded-lg text-[15px] font-medium touch-manipulation ${
              isActive
                ? "text-[var(--theme-button-text)]"
                : "text-[var(--theme-text-primary)] hover:text-[var(--theme-text-accent)]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="archive-filter-pill"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-[var(--theme-button-bg)]"
              />
            )}
            <span className="relative">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
