"use client";

import CalendarContainer from "./components/calendar/CalendarContainer";
import JoinCard from "./components/JoinCard";
import EventHighlights from "./components/EventHighlights";
import HackathonPromo from "./components/HackathonPromo";
import ScrollCue from "./components/ScrollCue";
import { showHackathonPromo } from "./theme-config";
import { Heading } from "./components/ui";
import PageShell from "./components/ui/PageShell";
import { CLUB_LINKS } from "@/lib/club-info";
import { motion } from "framer-motion";

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const leftColumnVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.5,
      staggerChildren: 0.1,
    },
  },
};

// Slides less than the page padding, so phones never scroll sideways
const rightColumnVariants = {
  hidden: { opacity: 0, x: 12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.5,
      delay: 0.2,
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.5,
    },
  },
};

export default function Home() {
  return (
    <PageShell className="lg:!pt-0">
      {/* Desktop: fills the window below the 4rem header, so the photos start
          off screen and the arrow at the bottom points to them */}
      <div className="lg:min-h-[calc(100dvh-4rem-1px)] flex flex-col">
        <motion.div
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-7xl mx-auto lg:my-auto lg:pt-6 short:pt-4 xshort:pt-3 grid grid-cols-1 lg:grid-cols-2 justify-items-center lg:justify-items-stretch gap-6 lg:gap-8"
        >
          {/* Left half - Title + Join Card + past hackathon */}
          <motion.div
            variants={leftColumnVariants}
            className="flex flex-col gap-6 short:gap-3 text-center lg:text-left w-full max-w-2xl"
          >
            <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4 lg:space-y-3 short:space-y-2">
              <Heading
                level="h1"
                animate={false}
                className="leading-tight lg:leading-[1.15] text-balance lg:!text-[min(5.2vh,3.6vw,3.5rem)] short:!text-[clamp(2.25rem,min(6vh,3.6vw),3rem)]"
              >
                The Arizona State University Claude Builder Club
              </Heading>
              <Heading
                level="h3"
                className="leading-relaxed short:leading-snug text-balance lg:!text-2xl short:!text-xl"
              >
                Where curiosity meets <span className="text-[var(--theme-text-accent)] font-bold underline whitespace-nowrap">cutting-edge AI</span>. Build <span className="text-[var(--theme-text-accent)] font-bold underline">anything</span>. Create the <span className="text-[var(--theme-text-accent)] font-bold underline italic">impossible</span>.
              </Heading>
            </motion.div>

            {/* Grows so its bottom edge lines up with the calendar */}
            <motion.div variants={itemVariants} className="flex-1">
              <JoinCard
                discordHref={CLUB_LINKS.discordInvite}
                checkInHref={CLUB_LINKS.checkInForm}
              />
            </motion.div>

            {showHackathonPromo && (
              <motion.div variants={itemVariants}>
                <HackathonPromo />
              </motion.div>
            )}
          </motion.div>

          {/* Right half - Calendar */}
          <motion.div
            variants={rightColumnVariants}
            className="w-full max-w-2xl"
          >
            <motion.div variants={itemVariants} className="h-full">
              <CalendarContainer className="h-full" />
            </motion.div>
          </motion.div>
        </motion.div>

        <ScrollCue targetId="events" />
      </div>

      <EventHighlights id="events" className="mt-12 lg:mt-16 mb-6 lg:mb-12" />
    </PageShell>
  );
}
