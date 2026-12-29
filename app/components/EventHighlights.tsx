"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CLUB_LINKS } from "@/lib/club-info";
import { Button, Heading, Text, type ButtonProps } from "./ui";
import meetingPhoto from "@/public/events/meeting-march-2026.jpg";
import springHackathonPhoto from "@/public/events/hackathon-spring-2026.jpg";
import fallHackathonPhoto from "@/public/events/hackathon-fall-2025.jpg";

interface HighlightLink {
  label: string;
  href: string;
  variant: ButtonProps["variant"];
  external?: boolean;
}

interface EventHighlight {
  title: string;
  dateLabel?: string;
  description: string;
  photo: StaticImageData;
  photoAlt: string;
  links: ReadonlyArray<HighlightLink>;
}

/** Rows alternate sides on desktop: photo right, photo left, photo right */
const HIGHLIGHTS: ReadonlyArray<EventHighlight> = [
  {
    title: "Join us at our meetings",
    description:
      "Bring a laptop, learn something new about Claude, and meet other builders. All majors are welcome, and no experience is needed. We post meeting dates on Discord.",
    photo: meetingPhoto,
    photoAlt:
      "Students at shared tables watch a club presentation with a slide that reads: Models are only as good as the context provided to them",
    links: [
      {
        label: "See more",
        href: "/archive?show=meetings",
        variant: "neutral",
      },
      {
        label: "Join our Discord",
        href: CLUB_LINKS.discordInvite,
        variant: "primary",
        external: true,
      },
    ],
  },
  {
    title: "Hackathon Spring ’26",
    dateLabel: "March 20-22, 2026",
    description:
      "Teams spent a weekend building on the Tempe campus, with tracks from AI tooling to health and education. It ended with awards at the closing ceremony.",
    photo: springHackathonPhoto,
    photoAlt:
      "A full lecture hall applauds the organizers at the HackASU closing ceremony",
    links: [
      {
        label: "See the event",
        href: "/archive/hackathon-spring-2026",
        variant: "secondary",
      },
    ],
  },
  {
    title: "Hackathon Fall ’25",
    dateLabel: "November 8-9, 2025",
    description:
      "HackASU packed the Memorial Union for 24 hours of building with Claude, ending with project demos and awards.",
    photo: fallHackathonPhoto,
    photoAlt:
      "A speaker at a podium welcomes a packed room to HackASU in the Memorial Union",
    links: [
      {
        label: "See the event",
        href: "/archive/hackathon-fall-2025",
        variant: "secondary",
      },
    ],
  },
];

export default function EventHighlights({
  id,
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-label="Meetings and past hackathons"
      className={`w-full max-w-7xl mx-auto scroll-mt-24 flex flex-col gap-14 lg:gap-20 ${className}`}
    >
      {HIGHLIGHTS.map((highlight, index) => {
        const photoOnRight = index % 2 === 0;

        return (
          <motion.article
            key={highlight.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.5 }}
            className={`grid grid-cols-1 items-center gap-5 lg:gap-14 ${
              photoOnRight ? "lg:grid-cols-[5fr_7fr]" : "lg:grid-cols-[7fr_5fr]"
            }`}
          >
            <Image
              src={highlight.photo}
              alt={highlight.photoAlt}
              placeholder="blur"
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw"
              className={`w-full h-auto rounded-xl border-2 border-[var(--theme-card-border)] shadow-lg ${
                photoOnRight ? "lg:order-2" : ""
              }`}
            />

            <div className={photoOnRight ? "lg:order-1" : ""}>
              <Heading
                level="h2"
                animate={false}
                className="!text-3xl lg:!text-4xl text-balance"
              >
                {highlight.title}
              </Heading>
              {highlight.dateLabel && (
                <p className="mt-2 text-base font-medium text-[var(--theme-text-dark)]">
                  {highlight.dateLabel}
                </p>
              )}
              <Text
                size="lg"
                variant="secondary"
                className="mt-4 max-w-prose text-pretty"
              >
                {highlight.description}
              </Text>
              <div className="mt-6 flex flex-wrap gap-3">
                {highlight.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    data-umami-event={link.label}
                    data-umami-event-location="EventHighlights"
                    data-umami-event-item={highlight.title}
                  >
                    <Button variant={link.variant}>{link.label}</Button>
                  </Link>
                ))}
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
