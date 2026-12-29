"use client";

import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { Instagram, ExternalLink, MessageCircle } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import { Heading, Text, Card } from "../components/ui";
import { CLUB_LINKS, INSTAGRAM_HANDLE } from "@/lib/club-info";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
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

const codes = [
  {
    label: "Join our Discord",
    url: CLUB_LINKS.discordInvite,
    icon: MessageCircle,
  },
  {
    label: "Visit claudebuilder.club",
    url: "https://claudebuilder.club",
    icon: ExternalLink,
  },
  {
    label: `Follow ${INSTAGRAM_HANDLE}`,
    url: CLUB_LINKS.instagram,
    icon: Instagram,
  },
];

// Largest QR code that fits the window: limited by width or by height,
// whichever runs out first, and never smaller than 14rem.
// Upright tablets show one code above two; wide screens show three in a row.
const qrSize =
  "md:portrait:[--qr:max(14rem,min(calc((100vw-11rem)/2),calc((100dvh-30.5rem)/2)))] " +
  "md:landscape:[--qr:max(14rem,min(calc((100vw-14rem)/3),calc(100dvh-22rem)))] " +
  "short:[--qr:max(14rem,min(calc((100vw-14rem)/3),calc(100dvh-18rem)))]";

export default function QRPage() {
  return (
    <PageShell>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`w-full ${qrSize}`}
      >
        <motion.div
          variants={itemVariants}
          className="text-center mb-6 short:mb-4"
        >
          <Heading
            level="h1"
            animate={false}
            className="md:!text-5xl short:!text-3xl"
          >
            Claude Builder Club
          </Heading>
          <Text size="lg" variant="secondary" className="mt-2 short:mt-0">
            Scan a code to connect with us
          </Text>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {codes.map(({ label, url, icon: Icon }, i) => (
            <motion.div
              key={url}
              variants={itemVariants}
              className={`w-full max-w-sm md:w-auto md:max-w-none ${
                i === 0
                  ? "md:portrait:basis-full md:portrait:flex md:portrait:justify-center"
                  : ""
              }`}
            >
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl"
              >
                <Card
                  hoverable
                  gradient
                  animated={false}
                  className="!p-4 text-center"
                >
                  <div className="flex items-center justify-center gap-2 mb-3 short:mb-2">
                    <Icon className="w-5 h-5 text-[var(--theme-text-accent)]" />
                    <Heading
                      level="h2"
                      animate={false}
                      className="!text-lg xl:!text-2xl"
                    >
                      {label}
                    </Heading>
                  </div>
                  <QRCodeSVG
                    value={url}
                    title={`QR code for ${url}`}
                    level="M"
                    marginSize={3}
                    fgColor="#1a1a1a"
                    bgColor="#ffffff"
                    className="block w-full h-auto rounded-lg md:w-[var(--qr)]"
                  />
                </Card>
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageShell>
  );
}
