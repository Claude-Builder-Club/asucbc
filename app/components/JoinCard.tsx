"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MEMBER_BENEFITS } from "@/lib/club-info";
import { Heading, Text, Button, TiltCard } from "./ui";

type JoinCardProps = {
  title?: string;
  subtitle?: string;
  discordHref?: string;
  checkInHref?: string;
  className?: string;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 12,
    },
  },
};

export default function JoinCard({
  title = "Join the Claude Builder Club!",
  subtitle = "Meet fellow builders, learn fast, and collaborate on real projects across campus.",
  discordHref = "#",
  checkInHref = "#",
  className = "",
}: JoinCardProps) {
  return (
    <TiltCard
      gradient
      animated={false}
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      scale={1.01}
      glareMaxOpacity={0.1}
      tiltClassName="h-full"
      className={`w-full h-full short:p-4 ${className}`}
      childrenAreRelative={false}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 h-full flex flex-col justify-between"
      >
        <motion.div variants={itemVariants}>
          <Heading level="h4" animate={false} className="mb-3 short:mb-2">
            {title}
          </Heading>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Text size="base" variant="secondary" className="mb-4 short:mb-2 xshort:text-sm">
            {subtitle}
          </Text>
        </motion.div>
        <motion.ul
          variants={itemVariants}
          className="list-disc pl-4 text-left text-base xshort:text-sm text-[var(--theme-text-primary)]/80 space-y-1 mb-4 short:mb-2"
        >
          <motion.li variants={listItemVariants}>
            {MEMBER_BENEFITS.claudePro} + {MEMBER_BENEFITS.apiCredits}
          </motion.li>
          <motion.li variants={listItemVariants}>
            Hands-on workshops and resources
          </motion.li>
          <motion.li variants={listItemVariants}>
            Exclusive merchandise
          </motion.li>
        </motion.ul>
        <motion.div variants={itemVariants}>
          <Text size="sm" variant="secondary" className="italic mb-4 short:mb-3">
            Check in at a club meeting to get Claude Pro and API credits.
          </Text>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Link
            href={discordHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
            data-umami-event="Join Discord"
            data-umami-event-location="JoinCard"
          >
            <Button
              variant="primary"
              size="md"
              fullWidth
              className="whitespace-nowrap"
            >
              Join our Discord
            </Button>
          </Link>
          <Link
            href={checkInHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
            data-umami-event="Open Check-in Form"
            data-umami-event-location="JoinCard"
          >
            <Button variant="secondary" size="md" fullWidth>
              Join us
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </TiltCard>
  );
}
