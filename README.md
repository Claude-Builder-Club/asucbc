The official website for the ASU Claude Builder Club, built with [Next.js](https://nextjs.org). Features event management, industry partnership forms, and a custom UI component library.

## Features

- **Event Calendar**: Monthly calendar grid with Google Calendar integration and "Add to Calendar" functionality
- **Contact & Partnership Forms**: SMTP-powered forms with optional Discord webhook notifications
- **UI Component Library**: Animated, accessible components with light/dark mode support

## Google Calendar Setup

### 1. Create Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Google Calendar API Configuration
NEXT_PUBLIC_GOOGLE_CALENDAR_API_KEY=your_api_key_here
NEXT_PUBLIC_GOOGLE_CALENDAR_ID=your_calendar_id@group.calendar.google.com
```

### 2. Get Google Calendar API Key

1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Calendar API
4. Create credentials (API Key)
5. Restrict the API key to Google Calendar API for security

### 3. Get Calendar ID

1. Go to [Google Calendar](https://calendar.google.com/)
2. Find your calendar in the left sidebar
3. Click the three dots next to your calendar name
4. Select "Settings and sharing"
5. Scroll down to "Integrate calendar"
6. Copy the "Calendar ID" (format: `your-calendar-id@group.calendar.google.com`)

### 4. Make Calendar Public (Optional)

If you want to share the calendar publicly:
1. In calendar settings, scroll to "Access permissions"
2. Check "Make available to public"
3. Set permission to "See all event details"

## Getting Started

First, install dependencies and run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The calendar will automatically load events from your configured Google Calendar.

## Industry & Contact Form Configuration

The industry partnership and contact forms rely on SMTP to deliver submissions. Configure the following environment variables (see `env.example`):

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
- `RECIPIENT_EMAIL` (defaults to `SMTP_USER` if omitted)
- `CONTACT_DISCORD_WEBHOOK_URL` *(optional)* — post each submission to a Discord channel so teammates without inbox access can stay informed.

With the webhook configured, every form entry is delivered both via email and Discord.

## Hackathons and the Archive

- `/hackathon` is the page for the next hackathon. It says "coming soon" until there is something to announce.
- `/archive` shows past hackathons and meetings. Its content comes from `lib/archive.ts` (hackathons) and `PAST_MEETINGS` in `lib/club-info.ts` (meetings).

To plan a new hackathon, copy the page of an old one from `app/archive/` to `app/hackathon/page.tsx` and change its tracks, schedule and sponsors. When it is over, move the page to `app/archive/<name>/page.tsx` and add it to `lib/archive.ts`.

## Officer Portal

`/portal` is a sign-in page for officers and ambassadors. Nothing on the site links to it and search engines are told to skip it. This repository is public, so anyone can read the address here: what protects the portal is the sign-in, so never put private data or links in the code.

The page shows a 404 on the live site until all of these settings exist (see `env.example`):

1. **Database**: create a Postgres database (for example on [Neon](https://neon.tech)) and set `DATABASE_URL`.
2. **Google sign-in**: in the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an OAuth client of type "Web application". Add `https://claudebuilder.club/api/auth/callback/google` and `http://localhost:3000/api/auth/callback/google` as redirect addresses. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
3. **Better Auth**: set `BETTER_AUTH_SECRET` to a random string of at least 32 characters, and `BETTER_AUTH_URL` to the site address.
4. **Officer list**: set `OFFICER_EMAILS` to the @asu.edu addresses that may enter, separated by commas. Redeploy after changing it.
5. **Tables**: with the same settings in `.env`, run `pnpm dlx @better-auth/cli migrate` once.

New portal pages and API routes must call `getPortalVisitor()` from `lib/officers.ts` on the server and check `isOfficer`.

## Developer Tools

### Component Showcase (`/devs`)

For developers working on the UI, visit the `/devs` page to view all available UI components in action:

```
http://localhost:3000/devs
```

This page provides a live showcase of the entire UI component library, including:
- Buttons (all variants and sizes)
- Typography (Headings, Text, Labels)
- Form inputs (Input, Textarea)
- Cards with various configurations
- Badges and Tags
- Links and Dividers
- Loading Skeletons
- Interactive examples

The `/devs` page is a hidden route (not in the navigation) that serves as a visual reference and testing ground for all UI components. See the [UI Component README](./app/components/ui/README.md) for detailed documentation.

## Contributing

We welcome contributions from the community! Please see our [Contributing Guide](./CONTRIBUTING.md) to learn how to submit pull requests and contribute to this project.
