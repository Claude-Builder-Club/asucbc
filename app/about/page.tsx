"use client";

import Image from "next/image";
import PageShell from "../components/ui/PageShell";
import { Heading, Text, Card } from "../components/ui";
import { motion } from "framer-motion";

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, rotate: -3 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.8,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 20,
      mass: 0.5,
      delay: i * 0.1,
    },
  }),
};

const features = [
  {
    title: "AI Innovation",
    description:
      "Explore the latest developments in AI and build new applications with Claude's advanced capabilities.",
  },
  {
    title: "Community Learning",
    description:
      "Join a community of students who are passionate about AI, share knowledge, and work on projects together.",
  },
  {
    title: "Hands-on Projects",
    description:
      "Work on real-world projects that show what Claude can do and help solve meaningful problems.",
  },
  {
    title: "Future-Ready Skills",
    description:
      "Develop essential skills for an AI-driven future and for careers in technology and AI.",
  },
];

export default function About() {
  return (
    <PageShell>
      {/* Phones read heading, illustration, cards. Desktop puts the
          illustration on the left, spanning both rows. */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] xl:grid-cols-[5fr_6fr] gap-x-10 xl:gap-x-14 gap-y-6 lg:gap-y-8 short:gap-y-6 xshort:gap-y-5">
        <div className="text-center lg:text-left lg:col-start-2 lg:self-end">
          <Heading
            level="h1"
            animate={false}
            className="mb-4 lg:mb-6 short:mb-4 xshort:mb-3 short:text-5xl"
          >
            About the Club
          </Heading>
          <Text
            size="lg"
            variant="secondary"
            className="max-w-2xl mx-auto lg:mx-0 text-pretty max-xl:short:text-base"
          >
            The Arizona State University Claude Builder Club is a student-run
            organization that explores what Anthropic&apos;s Claude AI can do.
            We learn, collaborate, and build new ideas together. All majors are
            welcome, and no experience is needed.
          </Text>
        </div>

        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center"
        >
          <Image
            src="/claude-image.svg"
            alt="Illustration of a hand holding a flower beside a face in profile"
            width={800}
            height={800}
            className="w-48 h-48 sm:w-72 sm:h-72 lg:w-full lg:h-[min(64dvh,40rem)] object-contain claude-image-dark-mode"
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 short:gap-4 lg:col-start-2 lg:self-start">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
            >
              <Card
                hoverable
                gradient
                animated={false}
                className="h-full short:p-5 max-xl:short:p-4 xshort:p-4"
              >
                <Heading
                  level="h2"
                  animate={false}
                  className="!text-xl lg:!text-2xl short:!text-xl !font-semibold mb-2 short:mb-1"
                >
                  {feature.title}
                </Heading>
                <Text
                  variant="secondary"
                  className="text-pretty short:text-[15px] max-xl:short:text-sm xshort:text-sm"
                >
                  {feature.description}
                </Text>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
