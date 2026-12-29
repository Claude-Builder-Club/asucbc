import type { ReactNode } from "react";
import { Card, Heading } from "../ui";

interface PortalNoticeProps {
  title: string;
  children: ReactNode;
}

export default function PortalNotice({ title, children }: PortalNoticeProps) {
  return (
    <Card gradient animated={false} className="w-full max-w-xl mx-auto !p-7 sm:!p-9">
      <Heading level="h1" animate={false} className="!text-4xl">
        {title}
      </Heading>
      <div className="mt-4 space-y-5 leading-relaxed text-[var(--theme-text-primary)]">
        {children}
      </div>
    </Card>
  );
}
