import type { NextConfig } from "next";

/**
 * NEXT_PUBLIC_BASE_PATH задаёт GitHub Actions:
 *  — проект в подпапке (user.github.io/repo) → "/repo";
 *  — собственный домен или user.github.io → пустая строка.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const config: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default config;
