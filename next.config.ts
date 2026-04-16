import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Silence Prisma binary warnings on Vercel
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
