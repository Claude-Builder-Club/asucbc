import { headers } from "next/headers";

/**
 * Who can open the officer portal.
 * The list lives in the OFFICER_EMAILS setting, never in this repository,
 * because the repository is public.
 */

const REQUIRED_SETTINGS = [
  "OFFICER_EMAILS",
  "DATABASE_URL",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
] as const;

export interface PortalVisitor {
  name: string;
  email: string;
  isOfficer: boolean;
}

/** Names of the settings sign-in still needs, empty once it is ready */
export const getMissingPortalSettings = (): ReadonlyArray<string> =>
  REQUIRED_SETTINGS.filter((name) => !process.env[name]);

const isOnOfficerList = (email: string): boolean =>
  (process.env.OFFICER_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean)
    .includes(email.trim().toLowerCase());

/**
 * The signed-in person, or null when nobody is signed in.
 * Call this on the server in every portal page and route, and check isOfficer.
 */
export async function getPortalVisitor(): Promise<PortalVisitor | null> {
  // Loaded here because auth.ts needs its settings as soon as it is imported
  const { auth } = await import("./auth");
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const { name, email, emailVerified } = session.user;
  return { name, email, isOfficer: emailVerified && isOnOfficerList(email) };
}
