import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import { docBlob, installSnippets } from "@/lib/site";

export const metadata = { title: "Install" };

export default async function InstallPage() {
  const site = getSiteConfig();
  const snippets = installSnippets(site);

  return (
    <DocPage
      title="Install"
      description="Build rcheck with Cargo from the r_check repository."
    >
      <h2>Cargo install (recommended)</h2>
      <p>
        Clone the repository and install the <code className="font-mono">rcheck</code>{" "}
        binary into your Cargo bin directory:
      </p>
      <CodeBlock>{snippets.cargoInstall}</CodeBlock>
      <CodeBlock title="Ensure rcheck is on PATH">{snippets.pathHint}</CodeBlock>

      <h2>Build release binary only</h2>
      <CodeBlock>{snippets.buildRelease}</CodeBlock>
      <p>
        Run from <code className="font-mono">./target/release/rcheck</code> or add that
        directory to <code className="font-mono">PATH</code>.
      </p>

      <h2>From source (development)</h2>
      <CodeBlock>{snippets.fromSource}</CodeBlock>

      <h2>Prebuilt releases</h2>
      <p>
        When GitHub Release assets are published, use the{" "}
        <Link href="/download">Download</Link> page for per-platform tarballs. Until then,
        Cargo install is the supported path.
      </p>

      <h2>Requirements</h2>
      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>Version</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rust (to build)</td>
            <td>1.78+</td>
          </tr>
          <tr>
            <td>Python projects checked</td>
            <td>3.10, 3.11, 3.12, or 3.13 (syntax)</td>
          </tr>
        </tbody>
      </table>

      <p>
        Deep build notes:{" "}
        <a href={docBlob(site, "docs/tutorial.md")} target="_blank" rel="noopener noreferrer">
          docs/tutorial.md
        </a>{" "}
        in the main repo.
      </p>
    </DocPage>
  );
}
