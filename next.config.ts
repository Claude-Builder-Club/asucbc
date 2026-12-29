import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["nodemailer"],
  // Keeps links to the old hackathon pages working
  redirects: async () => [
    {
      source: "/hackathon1",
      destination: "/archive/hackathon-fall-2025",
      permanent: true,
    },
    {
      source: "/hackathon2",
      destination: "/archive/hackathon-spring-2026",
      permanent: true,
    },
    {
      source: "/hackathon1/signup",
      destination: "/hackathon",
      permanent: false,
    },
    {
      source: "/hackathon2/signup",
      destination: "/hackathon",
      permanent: false,
    },
  ],
};

export default nextConfig;
