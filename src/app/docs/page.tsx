import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { DOCS_NAV } from "@/lib/docs-nav";

export const metadata = { title: "Documentation" };

export default function DocsIndexPage() {
  return (
    <DocPage
      title="Documentation"
      description="Learn what rCheck is, how to install and configure it, and how it fits into your workflow."
    >
      <p>
        User-facing guides live on this site. Deep implementation specs remain in the{" "}
        <code className="font-mono">r_check</code> repository under{" "}
        <code className="font-mono">docs/</code>.
      </p>

      {DOCS_NAV.map((section) => (
        <div key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.items
              .filter((item) => item.href !== "/docs")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                  {item.description ? ` — ${item.description}` : null}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </DocPage>
  );
}
