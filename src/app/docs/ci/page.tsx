import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";

export const metadata = { title: "CI integration" };

export default function CiPage() {
  return (
    <DocPage
      title="CI integration"
      description="Run rCheck in GitHub Actions with annotations and incremental caching."
    >
      <h2>GitHub Actions</h2>
      <p>
        Use <code className="font-mono">--format github</code> to emit workflow annotations
        that appear inline on pull requests:
      </p>
      <CodeBlock title=".github/workflows/rcheck.yml">{`name: rcheck
on: [push, pull_request]

jobs:
  typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dtolnay/rust-toolchain@stable
      - name: Install rcheck
        run: cargo install --path crates/rcheck_cli --locked
      - name: Type check
        run: rcheck check --format github`}</CodeBlock>

      <h2>JSON output</h2>
      <p>For custom CI parsers or dashboards:</p>
      <CodeBlock>{`rcheck check --format json > rcheck-report.json`}</CodeBlock>

      <h2>Cache in CI</h2>
      <p>
        Set <code className="font-mono">RCHECK_CACHE_DIR</code> and cache the directory between
        runs:
      </p>
      <CodeBlock title="Cache step">{`env:
  RCHECK_CACHE_DIR: .rcheck_cache

- uses: actions/cache@v4
  with:
    path: .rcheck_cache
    key: rcheck-\${{ hashFiles('**/*.py') }}`}</CodeBlock>

      <h2>Exit codes in CI</h2>
      <p>
        Fail the job when rcheck exits with code <code className="font-mono">1</code> (errors
        found). Code <code className="font-mono">2</code> indicates configuration or fatal
        issues — treat as a broken setup.
      </p>

      <h2>Statistics</h2>
      <CodeBlock>{`rcheck check --statistics 2>&1`}</CodeBlock>
      <p>Phase timings are written to stderr — useful for profiling slow projects.</p>
    </DocPage>
  );
}
