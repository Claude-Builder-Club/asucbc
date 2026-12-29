import type { ReactNode } from "react";
import Link from "next/link";
import PageShell from "../components/ui/PageShell";
import { Card, Heading, Text } from "../components/ui";
import {
  CLUB_LINKS,
  INSTAGRAM_HANDLE,
  MEMBER_BENEFITS,
  NEXT_MEETING_LABEL,
  PAST_MEETINGS,
} from "@/lib/club-info";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline font-medium hover:text-[var(--theme-text-accent)]"
    >
      {children}
    </a>
  );
}

function ContactLink() {
  return (
    <Link
      href="/contact"
      className="underline font-medium hover:text-[var(--theme-text-accent)]"
    >
      contact form
    </Link>
  );
}

function CheckInFormLink() {
  return (
    <ExternalLink href={CLUB_LINKS.checkInForm}>check-in form</ExternalLink>
  );
}

const GENERAL_FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: "I attended but didn't get my credits or Claude Pro",
    answer: (
      <>
        <p>
          Submit the <CheckInFormLink /> again. Check these three things:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Enter your ASU student email in the email field.</li>
          <li>Enter the correct date of the meeting you attended.</li>
          <li>
            Enter the Org ID from a personal{" "}
            <ExternalLink href={CLUB_LINKS.claudePlatform}>
              platform.claude.com
            </ExternalLink>{" "}
            account, not one made with your ASU email.
          </li>
        </ul>
        <p>
          If it still doesn&apos;t work, use the <ContactLink />. Include your
          ASU email and the date of the meeting you attended.
        </p>
      </>
    ),
  },
  {
    question: "Where do I find my Org ID?",
    answer: (
      <>
        <p>
          Sign in to{" "}
          <ExternalLink href={CLUB_LINKS.claudePlatform}>
            platform.claude.com
          </ExternalLink>{" "}
          with a personal account, or create one. Open Settings and copy the
          Organization ID under &quot;Your Organization&quot;. Don&apos;t copy
          it from claude.ai.
        </p>
        <p>
          The form says to create the account with your school email. Use a
          personal email instead, because ASU may block some Anthropic services
          on school accounts.
        </p>
      </>
    ),
  },
  {
    question: "What do members get, and how do I claim it?",
    answer: (
      <>
        <p>
          You get {MEMBER_BENEFITS.claudePro} and {MEMBER_BENEFITS.apiCredits}.
          You must attend a meeting to get them.
        </p>
        <p>
          Fill in the <CheckInFormLink /> at the start of the meeting. API
          credits come once per academic year, the first time you fill it in.
        </p>
      </>
    ),
  },
  {
    question: "I got API credits but not Claude Pro. Why?",
    answer: (
      <p>
        They arrive separately, in different emails. Claude Pro doesn&apos;t
        switch on by itself. Open the email and use its link to claim it.
      </p>
    ),
  },
  {
    question: "How long does it take?",
    answer: (
      <p>
        It varies. Some members have waited more than 10 days. If yours
        hasn&apos;t arrived, submit the form again using the steps in the first
        question.
      </p>
    ),
  },
  {
    question: "Where are meetings announced?",
    answer: (
      <p>
        In Discord{" "}
        <ExternalLink href={CLUB_LINKS.discordAnnouncements}>
          #announcements
        </ExternalLink>{" "}
        and on Instagram{" "}
        <ExternalLink href={CLUB_LINKS.instagram}>
          {INSTAGRAM_HANDLE}
        </ExternalLink>
        . We also send updates by email. New to our Discord?{" "}
        <ExternalLink href={CLUB_LINKS.discordInvite}>
          Join the server
        </ExternalLink>{" "}
        first.
      </p>
    ),
  },
  {
    question: "How do I join the club?",
    answer: (
      <p>
        Come to a meeting and fill in the <CheckInFormLink />. Do this at the
        start of every meeting, because it&apos;s how we track attendance. All
        majors are welcome, and you don&apos;t need any experience.
      </p>
    ),
  },
];

const ARCHIVED_ITEM: FaqItem = {
  question: "Archived: spring 2026",
  answer: (
    <p>
      Redemptions for the March 5 and March 16 meetings are over. If yours was
      never resolved, follow the steps on this page or use the <ContactLink />.
    </p>
  ),
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-1 mb-3 xshort:mb-2">
      <h2 className="text-sm uppercase tracking-widest font-semibold text-[var(--theme-text-primary)]">
        {children}
      </h2>
      <div className="h-px flex-1 bg-[var(--theme-card-border)]" />
    </div>
  );
}

function FaqDisclosure({ question, answer }: FaqItem) {
  return (
    <details className="group rounded-lg sm:rounded-xl border-2 border-[var(--theme-card-border)] bg-[var(--theme-card-bg)] shadow-sm hover:border-[var(--theme-text-accent)]/50">
      <summary className="flex items-center justify-between gap-3 min-h-14 short:min-h-12 xshort:min-h-11 px-4 py-2 rounded-lg list-none [&::-webkit-details-marker]:hidden text-base font-semibold text-[var(--theme-text-primary)] touch-manipulation focus-visible:outline-2 focus-visible:outline-[var(--theme-text-accent)]">
        <span>{question}</span>
        <svg
          className="w-5 h-5 shrink-0 text-[var(--theme-text-accent)] group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M6 9l6 6 6-6"
          />
        </svg>
      </summary>
      <div className="px-4 pb-4 pt-1 space-y-2 text-base leading-relaxed text-[var(--theme-text-primary)]/80">
        {answer}
      </div>
    </details>
  );
}

export default function FaqPage() {
  return (
    // Top-aligned so the questions don't move under the pointer when one opens
    <PageShell className="lg:!justify-start lg:pt-[6vh] short:pt-[5vh] xshort:pt-3">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8 short:mb-5 xshort:mb-3">
          <Heading
            level="h1"
            animate={false}
            className="!text-3xl sm:!text-4xl lg:!text-5xl short:!text-4xl xshort:!text-3xl"
          >
            Frequently Asked Questions
          </Heading>
          <Text
            size="base"
            variant="secondary"
            className="mt-2 xshort:mt-1 lg:!text-lg short:!text-base"
          >
            Claude Pro, API credits, and club meetings.
          </Text>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-10 short:gap-8 items-start">
          <section>
            <SectionTitle>General</SectionTitle>
            <div className="space-y-3 short:space-y-2">
              {GENERAL_FAQ_ITEMS.map((item) => (
                <FaqDisclosure key={item.question} {...item} />
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Meetings</SectionTitle>
            <div className="space-y-3 short:space-y-2">
              <Card gradient animated={false} className="xshort:!p-4">
                <h3 className="text-sm font-semibold text-[var(--theme-text-accent)]">
                  Next meeting
                </h3>
                <p className="text-base font-semibold text-[var(--theme-text-primary)]">
                  {NEXT_MEETING_LABEL}
                </p>

                <h3 className="mt-4 short:mt-3 pt-4 short:pt-3 border-t border-[var(--theme-card-border)] text-sm font-semibold text-[var(--theme-text-accent)]">
                  Past meetings
                </h3>
                <ul className="mt-2 space-y-3 short:space-y-2">
                  {PAST_MEETINGS.map((meeting) => (
                    <li key={meeting.date}>
                      <p className="text-base font-medium leading-snug text-[var(--theme-text-primary)]">
                        {meeting.title}
                      </p>
                      <p className="text-sm text-[var(--theme-text-primary)]/70">
                        <time dateTime={meeting.date}>{meeting.dateLabel}</time>
                        , {meeting.location}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
              <FaqDisclosure {...ARCHIVED_ITEM} />
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
