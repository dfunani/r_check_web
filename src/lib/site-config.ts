import { cache } from "react";
import "server-only";

const trim = (value: string | undefined, fallback: string) =>
  (value?.trim() || fallback).replace(/\/$/, "");

function readEnv(primary: string, legacy: string, fallback: string): string {
  return trim(process.env[primary] ?? process.env[legacy], fallback);
}

export type ReleaseTarget =
  | "aarch64-apple-darwin"
  | "x86_64-apple-darwin"
  | "x86_64-unknown-linux-gnu"
  | "aarch64-unknown-linux-gnu"
  | "x86_64-pc-windows-msvc";

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  repoUrl: string;
  releasesUrl: string;
  issuesUrl: string;
  defaultBranch: string;
  siteUrl: string;
  releaseVersion: string;
};

export const getSiteConfig = cache((): SiteConfig => {
  const repoUrl = readEnv(
    "GITHUB_REPO_URL",
    "NEXT_PUBLIC_GITHUB_REPO_URL",
    "https://github.com/dfunani/r_check",
  );

  const defaultBranch = readEnv(
    "GITHUB_DEFAULT_BRANCH",
    "NEXT_PUBLIC_GITHUB_DEFAULT_BRANCH",
    "main",
  );

  const releasesUrl = readEnv(
    "GITHUB_RELEASES_URL",
    "NEXT_PUBLIC_GITHUB_RELEASES_URL",
    `${repoUrl}/releases`,
  );

  const releaseVersion = readEnv(
    "RELEASE_VERSION",
    "NEXT_PUBLIC_RELEASE_VERSION",
    "0.1.0",
  ).replace(/^v/, "");

  return {
    name: readEnv("SITE_NAME", "NEXT_PUBLIC_SITE_NAME", "rCheck"),
    tagline: readEnv(
      "SITE_TAGLINE",
      "NEXT_PUBLIC_SITE_TAGLINE",
      "Fast, mypy-compatible Python type checking in one binary.",
    ),
    description: readEnv(
      "SITE_DESCRIPTION",
      "NEXT_PUBLIC_SITE_DESCRIPTION",
      "rCheck is a static type checker for Python, implemented in Rust. It targets mypy-compatible gradual typing with a single-binary, Ruff-style CLI workflow.",
    ),
    repoUrl,
    releasesUrl,
    issuesUrl: `${repoUrl}/issues`,
    defaultBranch,
    siteUrl: readEnv(
      "SITE_URL",
      "NEXT_PUBLIC_SITE_URL",
      "http://localhost:3000",
    ),
    releaseVersion,
  };
});
