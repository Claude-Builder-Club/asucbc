import { CLUB_LINKS } from "@/lib/club-info";

/**
 * Navigation Configuration
 * Single source of truth for all site navigation
 */

export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  category: "main" | "hidden" | "external";
  /** Header menu this page sits in. Leave out to give it its own link */
  group?: "Club" | "Events";
  showInHeader?: boolean;
  showInCommandMenu?: boolean;
  isExternal?: boolean;
  keywords?: string[];
  icon?: string;
  umamiEvent?: string;
  isConditional?: boolean;
  isVisible?: () => boolean;
  variant?: "primary" | "secondary" | "glass" | "default";
}

export interface NavigationGroup {
  label: string;
  items: ReadonlyArray<NavigationItem>;
}

export type NavigationEntry = NavigationItem | NavigationGroup;

export const isNavigationGroup = (
  entry: NavigationEntry
): entry is NavigationGroup => "items" in entry;

/**
 * Get all navigation items
 * Includes conditional logic for environment-controlled pages
 */
export const getNavigationItems = (): NavigationItem[] => {
  const items: NavigationItem[] = [
    // Main navigation pages
    {
      label: "Home",
      href: "/",
      description: "Homepage - ASU Claude Builder Club",
      category: "main",
      showInHeader: false, // Logo serves as home link
      showInCommandMenu: true,
      keywords: ["home", "main", "index", "start"],
      icon: "🏠",
      umamiEvent: "Nav - Home",
    },
    {
      label: "About",
      href: "/about",
      description: "Learn about ASU Claude Builder Club",
      category: "main",
      group: "Club",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["about", "info", "information", "club"],
      icon: "ℹ️",
      umamiEvent: "Nav - About",
      variant: "default",
    },
    {
      label: "Team",
      href: "/team",
      description: "Meet our team members",
      category: "main",
      group: "Club",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["team", "members", "people", "staff"],
      icon: "👥",
      umamiEvent: "Nav - Team",
      variant: "default",
    },
    {
      label: "Apply",
      href: "/apply",
      description: "Apply to join the officer team",
      category: "main",
      group: "Club",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["apply", "application", "officer", "team"],
      icon: "📝",
      umamiEvent: "Nav - Apply",
      variant: "default",
    },
    {
      label: "Hackathon",
      href: "/hackathon",
      description: "Our next hackathon, coming soon",
      category: "main",
      group: "Events",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["hackathon", "hackasu", "event", "competition", "coding", "next"],
      icon: "🚀",
      umamiEvent: "Nav - Hackathon",
      variant: "default",
    },
    {
      label: "Archive",
      href: "/archive",
      description: "Past hackathons and meetings",
      category: "main",
      group: "Events",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["archive", "past", "previous", "history", "winners", "meetings", "photos"],
      icon: "🗂️",
      umamiEvent: "Nav - Archive",
      variant: "default",
    },
    {
      label: "Industry",
      href: "/industry",
      description: "Collaborate with us!",
      category: "main",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["industry"],
      icon: "⚙️",
      umamiEvent: "Nav - Industry",
      variant: "default",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Contact us!",
      category: "main",
      showInHeader: true,
      showInCommandMenu: true,
      keywords: ["contact"],
      icon: "📞",
      umamiEvent: "Nav - Contact",
      variant: "default",
    },

    {
      label: "Sponsor",
      href: "/sponsor",
      description: "HackASU sponsorship package",
      category: "main",
      showInHeader: false,
      showInCommandMenu: true,
      keywords: ["sponsor", "sponsorship", "hackasu", "package", "partner"],
      icon: "\u2728",
      umamiEvent: "Nav - Sponsor",
    },
    // Hidden pages (not in header but accessible via command menu)
    {
      label: "Devs",
      href: "/devs",
      description: "UI component showcase for developers",
      category: "hidden",
      showInHeader: false,
      showInCommandMenu: true,
      isExternal: true,
      keywords: ["devs", "developers", "components", "showcase", "ui"],
      icon: "🛠️",
      umamiEvent: "Nav - Devs",
    },
    // External links
    {
      label: "Join Us",
      href: CLUB_LINKS.checkInForm,
      description: "Fill in the meeting check-in form",
      category: "external",
      showInHeader: true,
      showInCommandMenu: true,
      isExternal: true,
      keywords: ["join", "signup", "register", "membership", "form", "check in", "attendance", "credits"],
      icon: "✨",
      umamiEvent: "Header - Join Us",
      variant: "primary",
    },
    {
      label: "FAQ",
      href: "/faq",
      description: "Frequently Asked Questions in our Club",
      category: "main",
      showInHeader: true,
      showInCommandMenu: true,
      isExternal: false,
      keywords: ["FAQ", "questions", "help", "support", "common issues"],
      icon: "🤔",
      umamiEvent: "Nav - FAQ",
      variant: "glass",
    }
  ];

  return items;
};

/**
 * Get items visible in header navigation
 */
export const getHeaderNavigationItems = (): NavigationItem[] => {
  return getNavigationItems().filter((item) => {
    if (!item.showInHeader) return false;
    if (item.isConditional && item.isVisible) {
      return item.isVisible();
    }
    return true;
  });
};

/**
 * Get the header navigation with grouped pages gathered into menus.
 * Each menu stands where its first page is listed.
 */
export const getHeaderNavigationEntries = (): ReadonlyArray<NavigationEntry> => {
  const items = getHeaderNavigationItems();

  return items.flatMap((item, index): NavigationEntry[] => {
    if (!item.group) return [item];
    const isFirstInGroup =
      items.findIndex((other) => other.group === item.group) === index;
    if (!isFirstInGroup) return [];
    return [
      {
        label: item.group,
        items: items.filter((other) => other.group === item.group),
      },
    ];
  });
};

/**
 * Get items visible in command menu
 */
export const getCommandMenuItems = (): NavigationItem[] => {
  return getNavigationItems().filter((item) => {
    if (!item.showInCommandMenu) return false;
    if (item.isConditional && item.isVisible) {
      return item.isVisible();
    }
    return true;
  });
};

/**
 * Group items by category for command menu
 */
export const getGroupedCommandMenuItems = () => {
  const items = getCommandMenuItems();
  
  return {
    main: items.filter(item => item.category === "main"),
    hidden: items.filter(item => item.category === "hidden"),
    external: items.filter(item => item.category === "external"),
  };
};
