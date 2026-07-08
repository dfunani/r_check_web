import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { RCHECK_EXAMPLES } from "@/lib/examples-catalog";
import { getSiteConfig } from "@/lib/site-config";
import { installSnippets } from "@/lib/site";

const audiences = [
  {
    title: "New to rCheck",
    description:
      "Install with Cargo, add [tool.rcheck] to pyproject.toml, and run rcheck in your Python project.",
    href: "/docs/getting-started",
    cta: "Get started",
  },
  {
    title: "Migrating from mypy",
    description:
      "Familiar error codes, optional [tool.mypy] merge, and text/json/github output for CI.",
    href: "/docs/configuration",
    cta: "Configuration guide",
  },
  {
    title: "Contributors",
    description:
      "Rust workspace: parse → resolve → check. Read the architecture guide and design doc in the main repo.",
    href: "/docs/architecture",
    cta: "Architecture",
  },
];

const features = [
  "Mypy-compatible gradual typing — annotations, unions, generics, narrowing",
  "Single Rust binary — fast discovery, deterministic diagnostics, cache-friendly CI",
  "No Python runtime required to check — analyzes source without executing it",
  "Ruff-style CLI — rcheck, rcheck check, --format json|github, rcheck explain",
  "pyproject.toml configuration — [tool.rcheck] with optional mypy_compat merge",
  "Incremental cache scaffold — .rcheck_cache with content-addressed fingerprints",
];

export default async function HomePage() {
  const site = getSiteConfig();
  const snippets = installSnippets(site);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="pill pill-ok mb-4">
          Rust · Python 3.10+ · Mypy-compatible · Single binary
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {site.tagline}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--rcv-muted)]">
          {site.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/docs/getting-started"
            className="rounded-xl bg-[var(--rcv-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rcv-bg)] transition hover:brightness-110"
          >
            Read the docs
          </Link>
          <Link
            href="/docs/examples"
            className="rounded-xl border border-[var(--rcv-line)] bg-[var(--rcv-panel)] px-5 py-2.5 text-sm font-medium text-[var(--rcv-ink)] transition hover:border-[var(--rcv-accent)]"
          >
            Examples
          </Link>
          <Link
            href="/download"
            className="rounded-xl border border-[var(--rcv-line)] bg-[var(--rcv-panel)] px-5 py-2.5 text-sm font-medium text-[var(--rcv-ink)] transition hover:border-[var(--rcv-accent)]"
          >
            Install
          </Link>
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-[var(--rcv-muted)] transition hover:text-[var(--rcv-ink)]"
          >
            View on GitHub →
          </a>
        </div>
        <div className="mt-12">
          <CodeBlock title="Quick start">{snippets.quickStart}</CodeBlock>
        </div>
      </section>

      <section className="border-y border-[var(--rcv-line)] bg-[var(--rcv-panel)]/40 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold text-[var(--rcv-accent)]">
            Why rCheck?
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li
                key={f}
                className="flex gap-2 text-[var(--rcv-muted)] before:text-[var(--rcv-accent-2)] before:content-['▸']"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--rcv-line)] bg-[var(--rcv-panel)]/30 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[var(--rcv-ink)]">
                Example fixtures
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--rcv-muted)]">
                Sample projects in the r_check repo — pass, type errors, and syntax errors.
              </p>
            </div>
            <Link
              href="/docs/examples"
              className="text-sm font-medium text-[var(--rcv-accent)] hover:underline"
            >
              View all examples →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RCHECK_EXAMPLES.map((ex) => (
              <Link
                key={ex.id}
                href={`/docs/examples#${ex.id}`}
                className="card block transition hover:border-[var(--rcv-accent)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[var(--rcv-ink)]">{ex.title}</h3>
                  <span
                    className={
                      ex.expected === "pass" ? "pill pill-ok" : "pill pill-warn"
                    }
                  >
                    {ex.expected === "pass" ? "pass" : "fail"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--rcv-muted)]">{ex.summary}</p>
                <p className="mt-3 font-mono text-xs text-[var(--rcv-accent-2)]">
                  {ex.command}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-xl font-semibold text-[var(--rcv-ink)]">Start here</h2>
        <p className="mt-2 max-w-2xl text-[var(--rcv-muted)]">
          Install <code className="font-mono">rcheck</code> with Cargo, configure{" "}
          <code className="font-mono">pyproject.toml</code>, and wire it into CI with{" "}
          <code className="font-mono">--format github</code>.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="card flex flex-col">
              <h3 className="text-lg font-semibold text-[var(--rcv-accent-2)]">
                {a.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-[var(--rcv-muted)]">
                {a.description}
              </p>
              <Link
                href={a.href}
                className="mt-4 text-sm font-medium text-[var(--rcv-accent)] hover:underline"
              >
                {a.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
