import type { ReleaseTarget, SiteConfig } from "./site-config";

export type { ReleaseTarget, SiteConfig };

function targetExtension(target: ReleaseTarget): "tar.gz" | "zip" {
  return target === "x86_64-pc-windows-msvc" ? "zip" : "tar.gz";
}

export function versionedAssetFilename(
  site: SiteConfig,
  target: ReleaseTarget,
): string {
  return `rcheck-${site.releaseVersion}-${target}.${targetExtension(target)}`;
}

export function latestAssetFilename(target: ReleaseTarget): string {
  return `rcheck-${target}.${targetExtension(target)}`;
}

export function releaseDownloadVersioned(
  site: SiteConfig,
  target: ReleaseTarget,
): string {
  return `${site.releasesUrl}/download/v${site.releaseVersion}/${versionedAssetFilename(site, target)}`;
}

export function releaseDownloadLatest(
  site: SiteConfig,
  target: ReleaseTarget,
): string {
  return `${site.releasesUrl}/latest/download/${latestAssetFilename(target)}`;
}

export function docBlob(site: SiteConfig, filename: string): string {
  return `${site.repoUrl}/blob/${site.defaultBranch}/${filename}`;
}

export function mainNav(site: SiteConfig) {
  return [
    { label: "Documentation", href: "/docs" },
    { label: "Examples", href: "/docs/examples" },
    { label: "Download", href: "/download" },
    { label: "GitHub", href: site.repoUrl, external: true as const },
  ];
}

function manualInstall(
  site: SiteConfig,
  target: ReleaseTarget,
  installLine: string,
): string {
  const archive = versionedAssetFilename(site, target);
  const url = releaseDownloadVersioned(site, target);
  return `curl -fL -O ${url}
tar xzf ${archive}
chmod +x rcheck
${installLine}
rcheck --version`;
}

export function installSnippets(site: SiteConfig) {
  return {
    cargoInstall: `git clone ${site.repoUrl}.git
cd r_check
cargo install --path crates/rcheck_cli --locked`,
    cargoInstallQuick: `cargo install --path crates/rcheck_cli`,
    buildRelease: `cargo build --release -p rcheck_cli
./target/release/rcheck --version`,
    fromSource: `git clone ${site.repoUrl}.git
cd r_check
cargo build --release
export PATH="$PWD/target/release:$PATH"
rcheck --version`,
    pathHint: `export PATH="$HOME/.cargo/bin:$PATH"`,
    quickStart: `rcheck
rcheck check .
rcheck check src/ tests/
rcheck check --format github`,
    macosArm: manualInstall(
      site,
      "aarch64-apple-darwin",
      "mv rcheck ~/.local/bin/",
    ),
    macosIntel: manualInstall(
      site,
      "x86_64-apple-darwin",
      "mv rcheck ~/.local/bin/",
    ),
    linuxX64: manualInstall(
      site,
      "x86_64-unknown-linux-gnu",
      "mv rcheck ~/.local/bin/",
    ),
    linuxArm: manualInstall(
      site,
      "aarch64-unknown-linux-gnu",
      "mv rcheck ~/.local/bin/",
    ),
    windowsNote: `Download ${versionedAssetFilename(site, "x86_64-pc-windows-msvc")} from Releases, extract, add rcheck.exe to PATH`,
    archHint: `uname -m
# x86_64  → x86_64-unknown-linux-gnu
# aarch64 → aarch64-unknown-linux-gnu`,
  };
}

export function releaseTargets(site: SiteConfig) {
  const rows: { label: string; target: ReleaseTarget; hint: string }[] = [
    {
      label: "macOS (Apple Silicon)",
      target: "aarch64-apple-darwin",
      hint: versionedAssetFilename(site, "aarch64-apple-darwin"),
    },
    {
      label: "macOS (Intel)",
      target: "x86_64-apple-darwin",
      hint: versionedAssetFilename(site, "x86_64-apple-darwin"),
    },
    {
      label: "Linux (x86_64)",
      target: "x86_64-unknown-linux-gnu",
      hint: versionedAssetFilename(site, "x86_64-unknown-linux-gnu"),
    },
    {
      label: "Linux (ARM64)",
      target: "aarch64-unknown-linux-gnu",
      hint: versionedAssetFilename(site, "aarch64-unknown-linux-gnu"),
    },
    {
      label: "Windows",
      target: "x86_64-pc-windows-msvc",
      hint: versionedAssetFilename(site, "x86_64-pc-windows-msvc"),
    },
  ];
  return rows;
}
