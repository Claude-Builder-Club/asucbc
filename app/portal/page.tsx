import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../components/ui/PageShell";
import PortalHome from "../components/portal/PortalHome";
import PortalNotice from "../components/portal/PortalNotice";
import PortalSignIn from "../components/portal/PortalSignIn";
import SignOutButton from "../components/portal/SignOutButton";
import { getMissingPortalSettings, getPortalVisitor } from "@/lib/officers";

/**
 * Officer portal. Not linked from anywhere on the site and hidden from search
 * engines, but what protects it is the sign-in check below, not the address.
 */
export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface PortalPageProps {
  searchParams: Promise<{ error?: string }>;
}

async function PortalContent({ hasError }: { hasError: boolean }) {
  const visitor = await getPortalVisitor();
  if (!visitor) return <PortalSignIn hasError={hasError} />;
  if (visitor.isOfficer) return <PortalHome name={visitor.name} />;

  return (
    <PortalNotice title="No access">
      <p>
        {visitor.email} isn&apos;t on the officer list. Ask an officer to add
        you, or sign out and use another account.
      </p>
      <SignOutButton />
    </PortalNotice>
  );
}

export default async function PortalPage({ searchParams }: PortalPageProps) {
  const missingSettings = getMissingPortalSettings();
  const isDevelopment = process.env.NODE_ENV === "development";
  // Until sign-in is set up, the public site behaves as if this page isn't here
  if (missingSettings.length > 0 && !isDevelopment) notFound();
  const { error } = await searchParams;

  return (
    <PageShell>
      {missingSettings.length > 0 ? (
        <PortalNotice title="Sign-in isn't set up yet">
          <p>
            Add these settings to .env.local. The steps are in the README, under
            &quot;Officer portal&quot;. Only developers see this message.
          </p>
          <ul className="list-disc pl-5 font-mono text-[15px]">
            {missingSettings.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </PortalNotice>
      ) : (
        <PortalContent hasError={Boolean(error)} />
      )}
    </PageShell>
  );
}
