import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage } from "@/components/doc-page";

export const metadata = { title: "Diagnostics" };

const DIAGNOSTIC_CODES = [
  { code: "syntax-error", desc: "Python syntax could not be parsed" },
  { code: "invalid-syntax", desc: "Invalid syntax variant" },
  { code: "import-error", desc: "Import could not be resolved" },
  { code: "import-not-found", desc: "Module not found" },
  { code: "no-name", desc: "Name not defined in scope" },
  { code: "name-defined", desc: "Undefined name" },
  { code: "arg-type", desc: "Argument type incompatible with parameter" },
  { code: "return-value", desc: "Return value incompatible with declared type" },
  { code: "assignment", desc: "Incompatible assignment" },
  { code: "attr-defined", desc: "Attribute not defined on type" },
  { code: "union-attr", desc: "Attribute access on union type" },
  { code: "override", desc: "Method override incompatible with base" },
  { code: "return", desc: "Missing or invalid return" },
  { code: "var-annotated", desc: "Variable needs annotation" },
  { code: "valid-type", desc: "Invalid type expression" },
  { code: "internal-error", desc: "Internal checker error" },
];

export default function DiagnosticsPage() {
  return (
    <DocPage
      title="Diagnostics"
      description="Mypy-aligned error codes and the rcheck explain command."
    >
      <p>
        rCheck uses diagnostic codes aligned with mypy where possible, so migration and
        tooling integration are straightforward.
      </p>

      <h2>Explain a code</h2>
      <CodeBlock>{`rcheck explain arg-type
rcheck explain return-value`}</CodeBlock>
      <p>
        Prints a short human explanation and points to the design doc for deeper detail.
      </p>

      <h2>Supported codes</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Summary</th>
          </tr>
        </thead>
        <tbody>
          {DIAGNOSTIC_CODES.map(({ code, desc }) => (
            <tr key={code}>
              <td>
                <code className="font-mono">{code}</code>
              </td>
              <td>{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Example: arg-type</h2>
      <CodeBlock title="main.py">{`def add(x: int, y: int) -> int:
    return x + y

def bad() -> int:
    return add("a", 1)  # error: arg-type`}</CodeBlock>
      <CodeBlock>{`rcheck check testdata/fixtures/arg_type
# exit code 1`}</CodeBlock>
      <p>
        Try it: <Link href="/docs/examples#arg-type">arg-type fixture</Link>.
      </p>
    </DocPage>
  );
}
