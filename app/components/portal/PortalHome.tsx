import Link from "next/link";
import { ARCHIVED_HACKATHONS } from "@/lib/archive";
import { CLUB_LINKS } from "@/lib/club-info";
import { Heading, Text } from "../ui";
import SignOutButton from "./SignOutButton";

interface PortalLink {
  label: string;
  description: string;
  href: string;
}

interface PortalSection {
  title: string;
  links: ReadonlyArray<PortalLink>;
}

// This file is public on GitHub: keep private links and data out of it
const SECTIONS: ReadonlyArray<PortalSection> = [
  {
    title: "Run a meeting",
    links: [
      {
        label: "Check-in form",
        description: "Members fill this in at the start of every meeting",
        href: CLUB_LINKS.checkInForm,
      },
      {
        label: "QR codes",
        description: "Discord, website and Instagram codes for the projector",
        href: "/qr",
      },
      {
        label: "Discord announcements",
        description: "Post the next meeting date here",
        href: CLUB_LINKS.discordAnnouncements,
      },
    ],
  },
  {
    title: "Plan the next hackathon",
    links: [
      ...ARCHIVED_HACKATHONS.map(({ title, href }) => ({
        label: title,
        description: "Reuse its tracks, schedule and page layout",
        href,
      })),
      {
        label: "Sponsorship package",
        description: "What we offer sponsors",
        href: "/sponsor",
      },
    ],
  },
  {
    title: "Look after the website",
    links: [
      {
        label: "Code on GitHub",
        description: "Meetings and links are in lib/club-info.ts",
        href: "https://github.com/Claude-Builder-Club/asucbc",
      },
      {
        label: "Design components",
        description: "Every button, card and form field in one place",
        href: "/devs",
      },
    ],
  },
];

function PortalLinkRow({ link }: { link: PortalLink }) {
  const isExternal = link.href.startsWith("http");

  return (
    <li className="border-t border-[var(--theme-card-border)]">
      <Link
        href={link.href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="group block py-4"
      >
        <span className="text-lg font-medium text-[var(--theme-text-primary)] group-hover:text-[var(--theme-text-accent)]">
          {link.label}
        </span>
        <span className="block mt-0.5 text-[var(--theme-text-primary)]/70">
          {link.description}
        </span>
      </Link>
    </li>
  );
}

export default function PortalHome({ name }: { name: string }) {
  const [firstName] = name.split(" ");

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
        <div>
          <Heading level="h1" animate={false}>
            Hi, {firstName}
          </Heading>
          <Text size="lg" variant="secondary" className="mt-2">
            Tools for officers and ambassadors.
          </Text>
        </div>
        <SignOutButton />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-2xl font-semibold tracking-tight text-[var(--theme-text-primary)]">
              {section.title}
            </h2>
            <ul>
              {section.links.map((link) => (
                <PortalLinkRow key={link.href} link={link} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
