"use client";

import { useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { NavigationGroup } from "@/lib/navigation-config";

const CLOSE_DELAY_MS = 140;

const panelVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 420,
      damping: 32,
      staggerChildren: 0.045,
      delayChildren: 0.03,
    },
  },
  exit: { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0 },
};

/** Header menu for one group of pages. Opens on hover, click, tap or keyboard */
export default function NavDropdown({ group }: { group: NavigationGroup }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isHoveredRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = `nav-${group.label.toLowerCase()}`;

  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimerRef.current);
    isHoveredRef.current = true;
    setIsOpen(true);
  };

  // The short delay forgives a cursor that slips off the menu for a moment
  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    isHoveredRef.current = false;
    closeTimerRef.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY_MS);
  };

  // Hovering already opened it, so a mouse click must not close it again
  const handleClick = () => setIsOpen((open) => isHoveredRef.current || !open);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isOpen) return;
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleBlur = (event: FocusEvent) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    if (!isHoveredRef.current) setIsOpen(false);
  };

  return (
    <div
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleClick}
        className={`flex items-center gap-1 px-2.5 xl:px-3.5 min-h-12 rounded-md font-medium text-[15px] whitespace-nowrap touch-manipulation hover:text-[var(--theme-text-accent)] ${
          isOpen
            ? "text-[var(--theme-text-accent)]"
            : "text-[var(--theme-text-primary)]"
        }`}
      >
        {group.label}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          // Padding, not margin, so the cursor can cross the gap to the panel
          <motion.div
            id={panelId}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute left-1/2 top-full z-30 w-72 -ml-36 pt-2.5 origin-top"
          >
            <ul className="p-1.5 rounded-xl border border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] shadow-xl">
              {group.items.map((item) => (
                <motion.li key={item.href} variants={itemVariants}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group block px-3.5 py-2.5 rounded-lg hover:bg-[var(--theme-text-accent)]/10 focus-visible:bg-[var(--theme-text-accent)]/10"
                    data-umami-event={item.umamiEvent}
                  >
                    <span className="block font-medium text-[var(--theme-text-primary)] group-hover:text-[var(--theme-text-accent)]">
                      {item.label}
                    </span>
                    <span className="block mt-0.5 text-sm text-[var(--theme-text-primary)]/70">
                      {item.description}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
