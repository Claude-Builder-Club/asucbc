import Image from "next/image";
import { ARCHIVED_MEETING_PHOTO, getMeetingSemesters } from "@/lib/archive";
import type { ClubMeeting } from "@/lib/club-info";

function MeetingRow({ meeting }: { meeting: ClubMeeting }) {
  const [monthAndDay] = meeting.dateLabel.split(",");

  return (
    <li className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7rem_1fr] gap-4 py-5 border-t border-[var(--theme-card-border)]">
      <time
        dateTime={meeting.date}
        className="text-xl sm:text-2xl font-semibold leading-snug text-[var(--theme-text-accent)]"
      >
        {monthAndDay}
      </time>
      <div>
        <h4 className="text-xl sm:text-2xl font-semibold leading-snug text-balance text-[var(--theme-text-primary)]">
          {meeting.title}
        </h4>
        <p className="mt-1 text-[var(--theme-text-primary)]/70">
          {meeting.location}
        </p>
      </div>
    </li>
  );
}

/** One photo beside the dated list of meetings, grouped by semester */
export default function MeetingList() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-14 items-start">
      <figure>
        <Image
          src={ARCHIVED_MEETING_PHOTO.photo}
          alt={ARCHIVED_MEETING_PHOTO.photoAlt}
          placeholder="blur"
          sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
          className="w-full h-auto rounded-2xl"
        />
        <figcaption className="mt-3 px-1 text-[var(--theme-text-primary)]/70">
          {ARCHIVED_MEETING_PHOTO.caption}
        </figcaption>
      </figure>

      <div className="space-y-10">
        {getMeetingSemesters().map(({ label, meetings }) => (
          <section key={label}>
            <h3 className="mb-3 text-lg font-semibold text-[var(--theme-text-primary)]">
              {label}
            </h3>
            <ul className="border-b border-[var(--theme-card-border)]">
              {meetings.map((meeting) => (
                <MeetingRow key={meeting.date} meeting={meeting} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
