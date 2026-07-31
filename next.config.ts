import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const defaultGitHubPagesBasePath =
  repositoryName && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}`
    : "";
const usesGitHubPagesCustomDomain =
  process.env.GITHUB_PAGES_CUSTOM_DOMAIN === "true";
const basePath = isGitHubPages
  ? usesGitHubPagesCustomDomain
    ? ""
    : (process.env.NEXT_PUBLIC_BASE_PATH ?? defaultGitHubPagesBasePath)
  : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  output: isGitHubPages ? "export" : undefined,
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: isGitHubPages,
  images: {
    unoptimized: isGitHubPages,
  },
};

export default nextConfig;
