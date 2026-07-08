import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";
import { RCHECK_EXAMPLES } from "@/lib/examples-catalog";

export const metadata = { title: "Examples" };

export default function ExamplesPage() {
  return (
    <DocPage
      title="Examples"
      description="Fixture projects in the r_check repository — what to run and what to expect."
    >
      <p>
        The main repo includes <code className="font-mono">testdata/fixtures/</code> for
        integration tests and learning. Clone r_check, then run the commands below from the
        repository root.
      </p>

      {RCHECK_EXAMPLES.map((ex) => (
        <section key={ex.id} id={ex.id}>
          <h2>{ex.title}</h2>
          <p>{ex.summary}</p>
          <p>
            Expected:{" "}
            <span className={ex.expected === "pass" ? "pill pill-ok" : "pill pill-warn"}>
              {ex.expected === "pass" ? "exit 0 (pass)" : `exit 1 (${ex.diagnostic ?? "error"})`}
            </span>
          </p>
          <CodeBlock title="Source (simplified)">{ex.source}</CodeBlock>
          <CodeBlock title="Command">{ex.command}</CodeBlock>
          {ex.diagnostic ? (
            <p>
              Diagnostic: <code className="font-mono">{ex.diagnostic}</code> — try{" "}
              <code className="font-mono">rcheck explain {ex.diagnostic}</code>
            </p>
          ) : null}
        </section>
      ))}
    </DocPage>
  );
}
