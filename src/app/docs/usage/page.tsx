import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";

export const metadata = { title: "CLI & usage" };

export default function UsagePage() {
  return (
    <DocPage
      title="CLI & usage"
      description="Commands, flags, exit codes, and output formats for the rcheck binary."
    >
      <p>
        The CLI binary is named <code className="font-mono">rcheck</code>. Running{" "}
        <code className="font-mono">rcheck</code> with no subcommand is equivalent to{" "}
        <code className="font-mono">rcheck check .</code>
      </p>

      <h2>Commands</h2>
      <table>
        <thead>
          <tr>
            <th>Command</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="font-mono">rcheck</code>
            </td>
            <td>Type-check current directory (same as check .)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck check [PATHS...]</code>
            </td>
            <td>Type-check files or directories (default .)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck cache clean</code>
            </td>
            <td>Remove on-disk incremental cache</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck explain &lt;code&gt;</code>
            </td>
            <td>Human-readable explanation for a diagnostic code</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck lsp</code>
            </td>
            <td>Planned (M7) — not yet implemented</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck --version</code>
            </td>
            <td>Print version</td>
          </tr>
        </tbody>
      </table>

      <h2>check flags</h2>
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="font-mono">--format text|json|github</code>
            </td>
            <td>Output format (default text)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">--exclude GLOB</code>
            </td>
            <td>Additional exclude globs (repeatable)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">--no-cache</code>
            </td>
            <td>Disable incremental cache</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">--statistics</code>
            </td>
            <td>Print phase timings to stderr</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">--strict</code>
            </td>
            <td>Override config strict mode (true/false)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">-v</code>
            </td>
            <td>Verbose / debug logging</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">--config PATH</code>
            </td>
            <td>Path to pyproject.toml or project directory</td>
          </tr>
        </tbody>
      </table>

      <h2>Exit codes</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0</td>
            <td>No errors</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Type or syntax errors found</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Fatal error (config, I/O, unknown command, unimplemented lsp)</td>
          </tr>
        </tbody>
      </table>

      <h2>Output formats</h2>
      <h3>Text (default)</h3>
      <CodeBlock>{`src/main.py:4:12: error: Argument 1 has incompatible type "str"; expected "int" [arg-type]`}</CodeBlock>

      <h3>JSON</h3>
      <CodeBlock>{`rcheck check --format json`}</CodeBlock>
      <p>Schema v1 with version and diagnostics array — suitable for editors and CI parsers.</p>

      <h3>GitHub Actions</h3>
      <CodeBlock>{`rcheck check --format github`}</CodeBlock>
      <p>
        Emits <code className="font-mono">::error file=...,line=...,col=...,title=code::message</code>{" "}
        annotations. See <Link href="/docs/ci">CI integration</Link>.
      </p>

      <h2>Examples</h2>
      <CodeBlock>{`rcheck check src/ tests/
rcheck check --no-cache --statistics
rcheck explain return-value`}</CodeBlock>
    </DocPage>
  );
}
