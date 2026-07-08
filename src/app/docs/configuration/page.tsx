import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";

export const metadata = { title: "Configuration" };

export default function ConfigurationPage() {
  return (
    <DocPage
      title="Configuration"
      description="pyproject.toml settings, defaults, mypy compatibility, and environment variables."
    >
      <p>
        rCheck reads <code className="font-mono">[tool.rcheck]</code> from{" "}
        <code className="font-mono">pyproject.toml</code>, walking upward from the start
        path to find the project root.
      </p>

      <h2>Example</h2>
      <CodeBlock title="pyproject.toml">{`[tool.rcheck]
python_version = "3.11"
src = ["src"]
exclude = ["tests/fixtures/**", "build/**"]
strict = false
files = ["src"]
cache_dir = ".rcheck_cache"
typeshed_path = ["/path/to/typeshed"]
mypy_compat = true`}</CodeBlock>

      <h2>Options</h2>
      <table>
        <thead>
          <tr>
            <th>Key</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="font-mono">python_version</code>
            </td>
            <td>3.10, 3.11, 3.12, or 3.13 (default 3.11)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">src</code>
            </td>
            <td>Source roots (default: src/ if it exists, else project root)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">exclude</code>
            </td>
            <td>Glob patterns merged with built-in excludes</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">strict</code>
            </td>
            <td>Require more annotations when true (default false)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">files</code>
            </td>
            <td>Optional limit on which paths to check</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">cache_dir</code>
            </td>
            <td>Incremental cache location (default .rcheck_cache)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">typeshed_path</code>
            </td>
            <td>Extra typeshed search paths</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">mypy_compat</code>
            </td>
            <td>Merge settings from [tool.mypy]</td>
          </tr>
        </tbody>
      </table>

      <h2>Built-in excludes</h2>
      <p>
        Always excluded unless overridden:{" "}
        <code className="font-mono">.venv</code>, <code className="font-mono">venv</code>,{" "}
        <code className="font-mono">__pycache__</code>, <code className="font-mono">.git</code>,{" "}
        <code className="font-mono">node_modules</code>, <code className="font-mono">dist</code>,{" "}
        <code className="font-mono">build</code>, <code className="font-mono">target</code>.
      </p>

      <h2>mypy compatibility</h2>
      <p>
        Enable via config or environment to merge these{" "}
        <code className="font-mono">[tool.mypy]</code> keys:
      </p>
      <CodeBlock>{`export RCHECK_MYPY_COMPAT=1
rcheck check`}</CodeBlock>
      <p>
        Merged keys include <code className="font-mono">python_version</code>,{" "}
        <code className="font-mono">files</code>, <code className="font-mono">exclude</code>,{" "}
        <code className="font-mono">strict</code>,{" "}
        <code className="font-mono">warn_return_any</code>, and{" "}
        <code className="font-mono">follow_imports</code>.
      </p>

      <h2>Environment variables</h2>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="font-mono">RCHECK_CACHE_DIR</code>
            </td>
            <td>Override cache directory</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">RCHECK_MYPY_COMPAT</code>
            </td>
            <td>Enable [tool.mypy] merge</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">RCHECK_TYPESHEED</code>
            </td>
            <td>Extra typeshed paths (colon-separated)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">RUST_LOG</code>
            </td>
            <td>Tracing filter (use -v for debug)</td>
          </tr>
        </tbody>
      </table>
    </DocPage>
  );
}
