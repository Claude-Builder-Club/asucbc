/**
 * Club facts used across the site.
 * Update links, benefits and meetings here instead of in individual pages.
 */

/** Club links that are live and monitored */
export const CLUB_LINKS = {
  discordInvite: "https://discord.gg/PRh8F2XebB",
  discordAnnouncements:
    "https://discord.com/channels/1414342988259262516/1559737913611124746",
  /** Members fill this in at the start of every meeting */
  checkInForm: "https://form.jotform.com/262505588699173",
  instagram: "https://www.instagram.com/cbc.asu/",
  linkedin: "https://www.linkedin.com/company/claude-builder-club-asu/",
  claudePlatform: "https://platform.claude.com",
} as const;

export const INSTAGRAM_HANDLE = "@cbc.asu";

/** What members get after attending a meeting */
export const MEMBER_BENEFITS = {
  claudePro: "3 months of Claude Pro",
  apiCredits: "$25 in API credits",
} as const;

export interface ClubMeeting {
  /** Calendar date in Arizona, YYYY-MM-DD */
  date: string;
  dateLabel: string;
  title: string;
  location: string;
}

/** Fall 2026 meetings, newest first */
export const PAST_MEETINGS: ReadonlyArray<ClubMeeting> = [
  {
    date: "2026-12-03",
    dateLabel: "Dec 3, 2026",
    title: "Claude Code + Skills workshop",
    location: "PSF 123",
  },
  {
    date: "2026-11-17",
    dateLabel: "Nov 17, 2026",
    title: "Claude Skills walkthrough and officer elections",
    location: "PSF 166",
  },
  {
    date: "2026-11-04",
    dateLabel: "Nov 4, 2026",
    title: "First meeting of the year",
    location: "LSA 191",
  },
];

/** Shown until the next meeting has a confirmed date */
export const NEXT_MEETING_LABEL = "Spring 2027, date to be announced";
