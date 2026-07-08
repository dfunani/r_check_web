import Link from "next/link";
import type { SiteConfig } from "@/lib/site-config";

export function SiteFooter({ site }: { site: SiteConfig }) {
  return (
    <footer className="mt-auto border-t border-[var(--rcv-line)] bg-[var(--rcv-bg-2)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-[var(--rcv-muted)]">
          {site.name} — MIT · Static type checker for Python · Not a Python runtime
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/docs" className="text-[var(--rcv-accent)] hover:underline">
            Docs
          </Link>
          <Link href="/docs/examples" className="text-[var(--rcv-accent)] hover:underline">
            Examples
          </Link>
          <Link href="/download" className="text-[var(--rcv-accent)] hover:underline">
            Download
          </Link>
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--rcv-accent)] hover:underline"
          >
            GitHub
          </a>
          <a
            href={site.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--rcv-accent)] hover:underline"
          >
            Releases
          </a>
        </div>
      </div>
    </footer>
  );
}
