import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import { docBlob } from "@/lib/site";

export const metadata = { title: "Architecture" };

export default async function ArchitecturePage() {
  const site = getSiteConfig();

  return (
    <DocPage
      title="Architecture"
      description="How rCheck discovers, parses, resolves, and type-checks Python projects."
    >
      <p>
        rCheck is a Rust workspace. Each <code className="font-mono">rcheck check</code> run
        follows a deterministic pipeline from filesystem scan to formatted diagnostics.
      </p>

      <h2>Pipeline</h2>
      <CodeBlock>{`Filesystem scan → Config (pyproject.toml)
  → Parse (RustPython AST)
  → Resolve (imports, symbol tables)
  → Type check (constraints, narrowing)
  → Diagnostics → Report (text / json / github)`}</CodeBlock>

      <h2>Crates</h2>
      <table>
        <thead>
          <tr>
            <th>Crate</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="font-mono">rcheck_cli</code>
            </td>
            <td>Clap CLI and session orchestration</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_config</code>
            </td>
            <td>pyproject.toml, defaults, mypy merge</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_paths</code>
            </td>
            <td>Discovery, excludes, gitignore</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_python_ast</code>
            </td>
            <td>Parse to owned AST (RustPython)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_resolve</code>
            </td>
            <td>Imports, scopes, symbols</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_types</code>
            </td>
            <td>Type arena, subtyping, solver</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_check</code>
            </td>
            <td>Checker session, CFG, narrowing</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_cache</code>
            </td>
            <td>Incremental on-disk cache (blake3)</td>
          </tr>
          <tr>
            <td>
              <code className="font-mono">rcheck_report</code>
            </td>
            <td>Output formatters</td>
          </tr>
        </tbody>
      </table>

      <h2>Semantic tiers</h2>
      <ul>
        <li>
          <strong>T0</strong> — Parse and imports only
        </li>
        <li>
          <strong>T1</strong> — Nominal typing (classes, functions, basic annotations)
        </li>
        <li>
          <strong>T2</strong> — Generics, protocols, overloads, TypedDict, narrowing
        </li>
        <li>
          <strong>T3</strong> — Advanced inference and recursive types (roadmap)
        </li>
      </ul>

      <p>
        Full design:{" "}
        <a href={docBlob(site, "docs/design.md")} target="_blank" rel="noopener noreferrer">
          docs/design.md
        </a>
      </p>
    </DocPage>
  );
}
