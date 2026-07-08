import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import {
  docBlob,
  installSnippets,
  releaseDownloadLatest,
  releaseDownloadVersioned,
  releaseTargets,
} from "@/lib/site";

export const metadata = { title: "Download" };

export default async function DownloadPage() {
  const site = getSiteConfig();
  const snippets = installSnippets(site);
  const targets = releaseTargets(site);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <DocPage
        title="Install rCheck"
        description="Build from source with Cargo today; prebuilt release binaries when published."
      >
        <p>
          The primary install path is <strong>Cargo</strong> from the{" "}
          <a href={site.repoUrl} target="_blank" rel="noopener noreferrer">
            r_check
          </a>{" "}
          repository. Prebuilt binaries may appear on{" "}
          <a href={site.releasesUrl} target="_blank" rel="noopener noreferrer">
            GitHub Releases
          </a>{" "}
          (tag <code className="font-mono">v{site.releaseVersion}</code>) as the
          project matures.
        </p>

        <h2>Install with Cargo (recommended)</h2>
        <CodeBlock title="Requires Rust 1.78+">{snippets.cargoInstall}</CodeBlock>
        <CodeBlock title="PATH">{snippets.pathHint}</CodeBlock>

        <h2>Build without installing</h2>
        <CodeBlock>{snippets.buildRelease}</CodeBlock>

        <h2>Verify</h2>
        <CodeBlock>{`rcheck --version
rcheck check .`}</CodeBlock>

        <h2>Prebuilt binaries (when available)</h2>
        <p>
          When release assets are published, download for your platform below. Check{" "}
          <code className="font-mono">uname -m</code> on Linux to pick x86_64 vs aarch64.
        </p>
        <table>
          <thead>
            <tr>
              <th>Platform</th>
              <th>Archive</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {targets.map(({ label, target, hint }) => (
              <tr key={target}>
                <td>{label}</td>
                <td>
                  <code className="font-mono text-xs">{hint}</code>
                </td>
                <td>
                  <a
                    href={releaseDownloadLatest(site, target)}
                    className="font-medium text-[var(--rcv-accent)] hover:underline"
                  >
                    Latest
                  </a>
                  {" · "}
                  <a
                    href={releaseDownloadVersioned(site, target)}
                    className="text-sm text-[var(--rcv-muted)] hover:underline"
                  >
                    v{site.releaseVersion}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>macOS (Apple Silicon)</h3>
        <CodeBlock>{snippets.macosArm}</CodeBlock>

        <h3>Linux (x86_64)</h3>
        <CodeBlock title="Architecture">{snippets.archHint}</CodeBlock>
        <CodeBlock>{snippets.linuxX64}</CodeBlock>

        <h2>Windows</h2>
        <p>{snippets.windowsNote}</p>

        <p>
          <Link href="/docs/install">Install guide</Link> ·{" "}
          <a
            href={docBlob(site, "docs/design.md")}
            target="_blank"
            rel="noopener noreferrer"
          >
            design.md
          </a>{" "}
          in the main repo.
        </p>
      </DocPage>
    </div>
  );
}
