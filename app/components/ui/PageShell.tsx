import type { ReactNode } from "react";
import Header from "../Header";
import Footer from "../Footer";

export interface PageShellProps {
  children: ReactNode;
  /** Classes for the <main> element */
  className?: string;
}

/**
 * Page frame: header, main area, footer.
 * On desktop the main area fills the window below the 4rem header and centers
 * short content, so the footer starts just below the first screen.
 */
export default function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Header />
      <main
        className={`flex-1 w-full lg:min-h-[calc(100dvh-4rem-1px)] flex flex-col lg:justify-center px-4 sm:px-6 lg:px-8 py-8 lg:py-8 short:py-4 xshort:py-3 ${className}`}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
