export type DocLink = {
  title: string;
  href: string;
  description?: string;
};

export type DocSection = {
  title: string;
  items: DocLink[];
};

export const DOCS_NAV: DocSection[] = [
  {
    title: "Getting started",
    items: [
      {
        title: "Documentation home",
        href: "/docs",
        description: "Map of all guides",
      },
      {
        title: "Getting started",
        href: "/docs/getting-started",
        description: "What rCheck is and your first check",
      },
      {
        title: "Install",
        href: "/docs/install",
        description: "Cargo install and release binaries",
      },
      {
        title: "Examples",
        href: "/docs/examples",
        description: "Sample projects and expected output",
      },
    ],
  },
  {
    title: "Using rCheck",
    items: [
      {
        title: "CLI & usage",
        href: "/docs/usage",
        description: "Commands, flags, and output formats",
      },
      {
        title: "Configuration",
        href: "/docs/configuration",
        description: "pyproject.toml and mypy compat",
      },
      {
        title: "Diagnostics",
        href: "/docs/diagnostics",
        description: "Error codes and rcheck explain",
      },
      {
        title: "CI integration",
        href: "/docs/ci",
        description: "GitHub Actions and caching",
      },
    ],
  },
  {
    title: "Under the hood",
    items: [
      {
        title: "Architecture",
        href: "/docs/architecture",
        description: "Parse → resolve → check pipeline",
      },
      {
        title: "Roadmap & status",
        href: "/docs/roadmap",
        description: "Milestones and mypy parity goals",
      },
    ],
  },
  {
    title: "Contributing",
    items: [
      {
        title: "Contributing",
        href: "/docs/contributing",
        description: "Build, test, and where docs live",
      },
    ],
  },
];

export function getDocSectionsFlat(): DocLink[] {
  return DOCS_NAV.flatMap((s) => s.items);
}
