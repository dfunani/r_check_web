import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import { installSnippets } from "@/lib/site";

export const metadata = { title: "Getting started" };

export default async function GettingStartedPage() {
  const site = getSiteConfig();
  const snippets = installSnippets(site);

  return (
    <DocPage
      title="Getting started"
      description="Install rCheck and run your first type check on a Python project."
    >
      <p>
        <strong>rCheck</strong> is a static type checker for Python, implemented in Rust.
        It analyzes annotated source code without running Python, targeting{" "}
        <strong>mypy-compatible</strong> gradual typing semantics with a fast, single-binary
        CLI similar to Ruff.
      </p>

      <h2>What you need</h2>
      <ul>
        <li>
          <a href="https://rustup.rs/" target="_blank" rel="noopener noreferrer">
            Rust 1.78+
          </a>{" "}
          to build and install rCheck from source
        </li>
        <li>A Python 3.10+ project with PEP 484 type annotations</li>
        <li>
          A <code className="font-mono">pyproject.toml</code> in your project (recommended)
        </li>
      </ul>

      <h2>1. Install</h2>
      <CodeBlock title="From the r_check repository">{snippets.cargoInstall}</CodeBlock>
      <p>
        See <Link href="/download">Download</Link> and{" "}
        <Link href="/docs/install">Install</Link> for more options.
      </p>

      <h2>2. Configure</h2>
      <p>Add a <code className="font-mono">[tool.rcheck]</code> section:</p>
      <CodeBlock title="pyproject.toml">{`[project]
name = "myapp"
requires-python = ">=3.11"

[tool.rcheck]
python_version = "3.11"
src = ["src"]
exclude = ["tests/fixtures/**"]
strict = false`}</CodeBlock>

      <h2>3. Run</h2>
      <CodeBlock>{snippets.quickStart}</CodeBlock>
      <p>
        Exit code <code className="font-mono">0</code> means no errors;{" "}
        <code className="font-mono">1</code> means type or syntax errors were found.
      </p>

      <h2>4. Try the fixtures</h2>
      <p>Clone the repo and run against bundled examples:</p>
      <CodeBlock>{`rcheck check testdata/fixtures/minimal_project   # should pass
rcheck check testdata/fixtures/arg_type          # arg-type error
rcheck explain arg-type`}</CodeBlock>
      <p>
        More examples: <Link href="/docs/examples">Examples</Link>.
      </p>

      <h2>Next steps</h2>
      <ul>
        <li>
          <Link href="/docs/usage">CLI & usage</Link> — commands, flags, output formats
        </li>
        <li>
          <Link href="/docs/configuration">Configuration</Link> — mypy compat, env vars
        </li>
        <li>
          <Link href="/docs/ci">CI integration</Link> — GitHub Actions annotations
        </li>
      </ul>
    </DocPage>
  );
}
