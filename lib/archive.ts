import type { StaticImageData } from "next/image";
import { PAST_MEETINGS, type ClubMeeting } from "@/lib/club-info";
import springHackathonPhoto from "@/public/events/hackathon-spring-2026.jpg";
import fallHackathonPhoto from "@/public/events/hackathon-fall-2025.jpg";
import meetingPhoto from "@/public/events/meeting-march-2026.jpg";

/**
 * Everything shown on /archive.
 * After a hackathon: move its page to app/archive/<slug>, then add it here.
 * After a meeting: add it to PAST_MEETINGS in club-info.ts.
 */

export interface ArchivedHackathon {
  /** Also its anchor on the page: /archive#hackathon-spring-2026 */
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  href: string;
  tracks: ReadonlyArray<string>;
  photo: StaticImageData;
  photoAlt: string;
}

/** Newest first. The newest one gets the largest card */
export const ARCHIVED_HACKATHONS: ReadonlyArray<ArchivedHackathon> = [
  {
    id: "hackathon-spring-2026",
    title: "Hackathon Spring ’26",
    dateLabel: "March 20-22, 2026",
    location: "Physical Sciences Building",
    href: "/archive/hackathon-spring-2026",
    tracks: [
      "Biology, Physical, & Mental Health",
      "AI Tooling",
      "Economic Empowerment & Education",
      "Creative Flourishing",
      "Governance & Collaboration",
      "Wild Card",
    ],
    photo: springHackathonPhoto,
    photoAlt:
      "A full lecture hall applauds the organizers at the HackASU closing ceremony",
  },
  {
    id: "hackathon-fall-2025",
    title: "Hackathon Fall ’25",
    dateLabel: "November 8-9, 2025",
    location: "Memorial Union",
    href: "/archive/hackathon-fall-2025",
    tracks: [
      "Education & Social Good",
      "Developer Tools",
      "EtherFi x Claude",
      "Polymarket x Claude",
    ],
    photo: fallHackathonPhoto,
    photoAlt:
      "A speaker at a podium welcomes a packed room to HackASU in the Memorial Union",
  },
];

export const ARCHIVED_MEETING_PHOTO = {
  photo: meetingPhoto,
  photoAlt:
    "Students at shared tables watch a club presentation about giving models good context",
  caption: "Club meeting, March 16, 2026",
} as const;

export interface MeetingSemester {
  label: string;
  meetings: ReadonlyArray<ClubMeeting>;
}

/** "2026-11-04" -> "Fall 2026" */
const getSemesterLabel = (date: string): string => {
  const [year, month] = date.split("-").map(Number);
  if (month <= 5) return `Spring ${year}`;
  return month <= 7 ? `Summer ${year}` : `Fall ${year}`;
};

/** Past meetings grouped by semester, in the order PAST_MEETINGS lists them */
export const getMeetingSemesters = (): ReadonlyArray<MeetingSemester> => {
  const semesters = new Map<string, ClubMeeting[]>();
  for (const meeting of PAST_MEETINGS) {
    const label = getSemesterLabel(meeting.date);
    semesters.set(label, [...(semesters.get(label) ?? []), meeting]);
  }
  return [...semesters].map(([label, meetings]) => ({ label, meetings }));
};
