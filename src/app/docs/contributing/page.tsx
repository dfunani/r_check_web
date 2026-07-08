import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import { docBlob } from "@/lib/site";

export const metadata = { title: "Contributing" };

export default async function ContributingPage() {
  const site = getSiteConfig();

  return (
    <DocPage
      title="Contributing"
      description="How to build, test, and where documentation lives."
    >
      <h2>Where docs live</h2>
      <ul>
        <li>
          <strong>This site (r_check_web)</strong> — user-facing guides, install, CLI, CI,
          examples
        </li>
        <li>
          <strong>r_check repo</strong> —{" "}
          <code className="font-mono">docs/design.md</code> (architecture),{" "}
          <code className="font-mono">docs/tutorial.md</code> (rebuild-from-scratch),{" "}
          <code className="font-mono">README.md</code> (quick reference)
        </li>
      </ul>

      <h2>Development</h2>
      <CodeBlock>{`git clone ${site.repoUrl}.git
cd r_check
cargo build
cargo test --workspace
cargo run -p rcheck_cli -- check testdata/fixtures/minimal_project`}</CodeBlock>

      <h2>Integration tests</h2>
      <p>
        CLI integration tests in{" "}
        <code className="font-mono">crates/rcheck_cli/tests/integration.rs</code> subprocess-invoke{" "}
        <code className="font-mono">rcheck</code> against{" "}
        <code className="font-mono">testdata/fixtures/</code>.
      </p>

      <h2>Adding fixtures</h2>
      <p>
        New fixtures under <code className="font-mono">testdata/fixtures/</code> should include
        a minimal <code className="font-mono">pyproject.toml</code> and document expected exit
        code / diagnostic codes in tests.
      </p>

      <h2>Updating this website</h2>
      <p>
        Edit pages under <code className="font-mono">r_check_web/src/app/</code> and navigation
        in <code className="font-mono">src/lib/docs-nav.ts</code>. Run{" "}
        <code className="font-mono">npm run dev</code> locally.
      </p>

      <h2>Deep references</h2>
      <ul>
        <li>
          <a href={docBlob(site, "docs/design.md")} target="_blank" rel="noopener noreferrer">
            docs/design.md
          </a>
        </li>
        <li>
          <a href={docBlob(site, "docs/tutorial.md")} target="_blank" rel="noopener noreferrer">
            docs/tutorial.md
          </a>
        </li>
      </ul>

      <p>License: MIT (see main repository).</p>
    </DocPage>
  );
}
