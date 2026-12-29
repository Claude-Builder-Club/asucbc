"use client";

import PageShell from "../components/ui/PageShell";
import ClaudeRedeemForm from "../components/ClaudeRedeemForm";
import { Heading, Text, Card } from "../components/ui";
import { MEMBER_BENEFITS } from "@/lib/club-info";
import { motion } from "framer-motion";

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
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

const formVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.5,
      delay: 0.1,
    },
  },
};

export default function RedeemPage() {
  return (
    <PageShell>
      <div className="w-full max-w-4xl mx-auto">
        {/* Page Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-6 short:mb-4"
        >
          <Heading
            level="h1"
            animate={false}
            className="!text-3xl sm:!text-4xl lg:!text-5xl short:!text-4xl xshort:!text-3xl leading-tight"
          >
            Free{" "}
            <span className="text-[var(--theme-text-accent)] font-bold">
              Claude Pro + API Credits
            </span>
          </Heading>
          <Text
            size="base"
            variant="secondary"
            className="mt-2 max-w-2xl mx-auto lg:!text-lg short:!text-base"
          >
            Get {MEMBER_BENEFITS.claudePro} and {MEMBER_BENEFITS.apiCredits} for
            attending a meeting. Submit this form while you&apos;re there, because
            it checks your location.
          </Text>
        </motion.div>

        {/* Redemption Form */}
        <motion.div variants={formVariants} initial="hidden" animate="visible">
          <Card gradient animated={false} className="shadow-xl">
            <ClaudeRedeemForm />
          </Card>
        </motion.div>
      </div>
    </PageShell>
  );
}
