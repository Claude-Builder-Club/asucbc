import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "../components/ui/PageShell";
import ArchiveBrowser, {
  ArchiveFallback,
} from "../components/archive/ArchiveBrowser";

export const metadata: Metadata = {
  title: "Archive | ASU Claude Builder Club",
  description: "Past hackathons and meetings of the ASU Claude Builder Club",
};

export default function ArchivePage() {
  return (
    <PageShell className="lg:!justify-start">
      <Suspense fallback={<ArchiveFallback />}>
        <ArchiveBrowser />
      </Suspense>
    </PageShell>
  );
}
