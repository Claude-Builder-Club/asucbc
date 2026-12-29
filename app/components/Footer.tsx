import Link from "next/link";
import {
  FaDiscord,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { SiClaude } from "react-icons/si";
import { CLUB_LINKS } from "@/lib/club-info";
import { getCommandMenuItems } from "@/lib/navigation-config";

const SOCIAL_LINKS = [
  { label: "Discord", href: CLUB_LINKS.discordInvite, Icon: FaDiscord },
  { label: "Instagram", href: CLUB_LINKS.instagram, Icon: FaInstagram },
  { label: "LinkedIn", href: CLUB_LINKS.linkedin, Icon: FaLinkedinIn },
  {
    label: "GitHub",
    href: "https://github.com/Claude-Builder-Club/asucbc",
    Icon: FaGithub,
  },
];

const linkStyles =
  "inline-flex items-center min-h-11 text-sm font-medium text-[var(--theme-text-primary)]/75 hover:text-[var(--theme-text-accent)] transition-colors duration-200";

/** One slim row on desktop, stacked and centered on phones and tablets. */
export default function Footer() {
  // Pages come from the navigation config. Hidden ones stay out of the footer.
  const pages = getCommandMenuItems().filter(
    (item) => item.category !== "hidden" && item.href !== "/"
  );

  return (
    <footer className="relative z-10 px-4 sm:px-6 lg:px-8 py-5 font-sans">
      {/* Room on the right keeps the icons clear of the dark mode button
          until the window is wide enough for it to sit outside the row */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:justify-between gap-x-6 gap-y-1 lg:pr-12 min-[92rem]:pr-0">
        <Link
          href="/"
          aria-label="Claude Builder Club at ASU, home"
          className="inline-flex items-center gap-2.5 min-h-11 text-lg font-semibold whitespace-nowrap text-[var(--theme-text-primary)] hover:text-[var(--theme-text-accent)] transition-colors duration-200"
          data-umami-event="Footer - Home"
        >
          <SiClaude
            aria-hidden="true"
            className="w-6 h-6 text-[var(--theme-text-accent)]"
          />
          @ ASU
        </Link>

        <div className="flex flex-col lg:flex-row items-center gap-x-6 xl:gap-x-8 gap-y-1">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 lg:gap-x-4 xl:gap-x-7">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    {...(page.isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={linkStyles}
                    data-umami-event={`Footer - ${page.label}`}
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex lg:-mr-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`${linkStyles} justify-center w-11`}
                  data-umami-event={`Footer - ${label}`}
                >
                  <Icon aria-hidden="true" className="w-[18px] h-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
