import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { getSiteConfig } from "@/lib/site-config";
import { docBlob } from "@/lib/site";

export const metadata = { title: "Roadmap & status" };

const milestones = [
  { id: "M0", title: "Tooling skeleton", status: "done" },
  { id: "M1", title: "Parser (RustPython)", status: "done" },
  { id: "M2", title: "Resolution & imports", status: "done" },
  { id: "M3", title: "T1 nominal typing", status: "done" },
  { id: "M4", title: "T2 generics & narrowing", status: "done" },
  { id: "M5", title: "Incremental cache & performance", status: "partial" },
  { id: "M6", title: "Mypy compat layer", status: "done" },
  { id: "M7", title: "LSP (rcheck lsp)", status: "planned" },
];

export default async function RoadmapPage() {
  const site = getSiteConfig();

  return (
    <DocPage
      title="Roadmap & status"
      description="Current maturity, milestones, and long-term mypy parity goals."
    >
      <p>
        rCheck is an <strong>M6-capable</strong> vertical slice: parse, resolve, T1/T2
        checking on annotated code, CLI with text/json/github output, incremental cache
        scaffold, and integration tests on fixtures.
      </p>

      <h2>Milestones</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Goal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map((m) => (
            <tr key={m.id}>
              <td>
                <code className="font-mono">{m.id}</code>
              </td>
              <td>{m.title}</td>
              <td>
                <span
                  className={
                    m.status === "done"
                      ? "pill pill-ok"
                      : m.status === "partial"
                        ? "pill pill-warn"
                        : "pill"
                  }
                >
                  {m.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>What works today</h2>
      <ul>
        <li>PEP 484 annotations on functions and classes</li>
        <li>Unions, generics, protocols, overloads, TypedDict (T2 surface)</li>
        <li>Mypy-aligned diagnostic codes and optional [tool.mypy] merge</li>
        <li>Deterministic diagnostic ordering for CI</li>
        <li>On-disk cache scaffold (.rcheck_cache)</li>
      </ul>

      <h2>Not yet / partial</h2>
      <ul>
        <li>
          <code className="font-mono">rcheck lsp</code> — planned (M7), not implemented
        </li>
        <li>Full incremental skip-on-cache-hit behavior</li>
        <li>Complete typeshed vendoring (placeholder exists)</li>
        <li>Full mypy parity — long-term goal; plugin API parity is a non-goal for v0</li>
      </ul>

      <h2>Comparisons</h2>
      <ul>
        <li>
          <strong>vs mypy</strong> — compatible codes and config where feasible; not all
          codebases will pass identically yet
        </li>
        <li>
          <strong>vs Ruff</strong> — rCheck is a type checker, not a linter; shares the
          single-binary, fast-CI ethos
        </li>
      </ul>

      <p>
        Details:{" "}
        <a href={docBlob(site, "docs/design.md")} target="_blank" rel="noopener noreferrer">
          docs/design.md
        </a>{" "}
        · <Link href="/docs/architecture">Architecture</Link>
      </p>
    </DocPage>
  );
}
