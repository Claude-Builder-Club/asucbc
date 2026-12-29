"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import PageShell from "../components/ui/PageShell";
import { Heading, Text, TiltCard } from "../components/ui";

const currentSponsor = {
  name: "Anthropic",
  description:
    "Anthropic partners with us to accelerate applied AI research and empower student teams building on Claude. Together we explore ethical AI deployments and create flagship experiences for the ASU community.",
  logo: "/assets/hackathon/sponsors/anthropic.png",
  url: "https://www.anthropic.com",
};

const pastSponsors = [
  {
    name: "Polymarket",
    logo: "/assets/hackathon/sponsors/polymarket.svg",
    url: "https://polymarket.com",
  },
  {
    name: "ether.fi",
    logo: "/assets/hackathon/sponsors/etherfi.png",
    url: "https://www.ether.fi",
  },
  {
    name: "Base",
    logo: "/assets/hackathon/sponsors/base.svg",
    url: "https://www.base.org",
  },
  {
    name: "Redbull",
    logo: "/assets/hackathon/sponsors/redbull.png",
    url: "https://www.redbull.com",
  },
  {
    name: "Acorns",
    logo: "/assets/hackathon/sponsors/acorns.svg",
    url: "https://www.acorns.com",
  },
  {
    name: "Streetsmart",
    logo: "/assets/hackathon/sponsors/streetsmart.svg",
    url: "https://streetsmart.org",
  },
];

const partnershipFaq = [
  {
    question: "How is the club structured?",
    answer:
      "Each semester, we partner with clients to build custom products and services for their needs. Dedicated project leaders and developers work directly with your company on a full project. Every team meets weekly and checks in throughout the semester.",
  },
  {
    question: "What is the project timeframe?",
    answer:
      "Projects run over 10-12 weeks. We kick off in week 1 after a pitch call and a formal statement of work, demo progress around week 5, and present the final product with documentation and support by the semester's end.",
  },
  {
    question: "What value does the club provide?",
    answer:
      "You get a high-impact solution built by top ASU talent, increased campus visibility, and a chance to support a student organization developing future tech leaders.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      type: "spring" as const,
      stiffness: 80,
      damping: 20,
    },
  }),
};

export default function IndustryPage() {
  return (
    <PageShell>
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-10 lg:gap-7 max-xl:short:gap-4 xshort:gap-4">
        <section className="grid gap-6 lg:gap-10 short:gap-8 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Heading
              level="h1"
              animate={false}
              className="lg:text-[2.75rem] lg:leading-tight short:text-4xl max-xl:short:text-3xl xshort:text-3xl"
            >
              Build With ASU&apos;s AI Native Team
            </Heading>
            <Text
              size="lg"
              variant="secondary"
              className="mt-4 short:mt-2 text-pretty short:text-base max-xl:short:text-sm"
            >
              We collaborate with ambitious companies to prototype and ship
              industry-grade AI products. Tap into a multidisciplinary roster of
              engineers, designers, and operators who work alongside your team
              from pitch to launch.
            </Text>
            <div className="mt-6 short:mt-4 max-xl:short:mt-3 xshort:mt-3 flex flex-wrap gap-4 short:gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-transparent bg-[var(--theme-button-bg)] px-6 py-3 short:py-2 text-base font-semibold text-[var(--theme-button-text)] shadow-lg transition hover:scale-[1.02] hover:bg-[var(--theme-button-hover-bg)] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-text-accent)]"
              >
                Contact Us
              </Link>
              <Link
                href="/sponsor"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[var(--theme-card-border)] bg-transparent px-6 py-3 short:py-2 text-base font-semibold text-[var(--theme-text-primary)] shadow-lg transition hover:scale-[1.02] hover:border-[var(--theme-text-accent)]/30 hover:bg-[var(--theme-text-accent)]/5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-text-accent)]"
              >
                Sponsorship Package
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 20,
              delay: 0.2,
            }}
          >
            <Link
              href={currentSponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              aria-label={`Visit ${currentSponsor.name}`}
            >
              <TiltCard
                gradient
                hoverable
                animated={false}
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                transitionSpeed={600}
                className="short:p-5 max-xl:short:p-4 xshort:p-4"
              >
                <div className="relative h-7 w-56 short:h-6 short:w-48">
                  <Image
                    src={currentSponsor.logo}
                    alt={`${currentSponsor.name} logo`}
                    fill
                    sizes="224px"
                    className="object-contain object-left dark:invert dark:hue-rotate-180"
                    priority
                  />
                </div>
                <Text
                  variant="secondary"
                  className="mt-4 short:mt-3 text-pretty lg:text-sm"
                >
                  {currentSponsor.description}
                </Text>
              </TiltCard>
            </Link>
          </motion.div>
        </section>

        <section id="partnership" className="scroll-mt-20">
          <Text
            size="sm"
            variant="secondary"
            className="uppercase tracking-[0.35em] short:text-xs"
          >
            Partnership Info
          </Text>
          <Heading
            level="h2"
            animate={false}
            className="mt-1 lg:text-3xl short:text-2xl short:mt-0"
          >
            Work With Us Like an Extension of Your Team
          </Heading>
          <div className="mt-5 short:mt-4 max-xl:short:mt-2 xshort:mt-2 grid gap-4 lg:gap-6 short:gap-4 lg:grid-cols-3">
            {partnershipFaq.map((item, index) => (
              <motion.div
                key={item.question}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <TiltCard
                  glareMaxOpacity={0.1}
                  tiltMaxAngleX={6}
                  tiltMaxAngleY={6}
                  scale={1.01}
                  transitionSpeed={600}
                  hoverable
                  gradient
                  animated={false}
                  tiltClassName="h-full"
                  className="h-full short:p-4 max-xl:short:p-3 xshort:p-3"
                >
                  <Heading
                    level="h3"
                    animate={false}
                    className="!text-xl short:!text-lg max-xl:short:!text-base mb-2 short:mb-1"
                  >
                    {item.question}
                  </Heading>
                  <Text
                    variant="secondary"
                    className="text-pretty lg:text-sm max-xl:short:leading-5 xshort:leading-normal"
                  >
                    {item.answer}
                  </Text>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="lg:flex lg:items-center lg:gap-6">
          <Heading
            level="h2"
            animate={false}
            className="lg:text-2xl short:text-xl lg:whitespace-nowrap"
          >
            Past Sponsors
          </Heading>
          <div className="mt-5 lg:mt-0 grid flex-1 grid-cols-2 gap-4 short:gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {pastSponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.name}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <Link
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  aria-label={`Visit ${sponsor.name}`}
                >
                  <TiltCard
                    glareMaxOpacity={0.12}
                    tiltMaxAngleX={8}
                    tiltMaxAngleY={8}
                    animated={false}
                    hoverable
                    className="flex items-center justify-center lg:!p-3 short:!p-2 xshort:!p-1.5"
                  >
                    <div className="relative h-10 w-24 lg:h-8 xshort:h-7">
                      <Image
                        src={sponsor.logo}
                        alt={`${sponsor.name} logo`}
                        fill
                        sizes="96px"
                        className="object-contain dark:invert dark:hue-rotate-180"
                      />
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
