# r_check_web

Public documentation and marketing site for **[rCheck](https://github.com/dfunani/r_check)** — a static type checker for Python, implemented in Rust.

Sibling projects: [r_tvui_web](../r_tvui_web), [r_python_web](../r_python_web).

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Environment variables (server-side, read at request time):

| Variable | Default |
|----------|---------|
| `SITE_NAME` | rCheck |
| `SITE_TAGLINE` | Fast, mypy-compatible Python type checking… |
| `SITE_DESCRIPTION` | (see `.env.example`) |
| `SITE_URL` | http://localhost:3000 |
| `GITHUB_REPO_URL` | https://github.com/dfunani/r_check |
| `GITHUB_DEFAULT_BRANCH` | main |
| `RELEASE_VERSION` | 0.1.0 |

Copy `.env.example` to `.env.local` for local overrides.

## Layout

```
src/
├── app/           # Routes (home, download, docs/*)
├── components/    # Header, footer, DocPage, CodeBlock, sidebar
└── lib/           # site-config, docs-nav, examples-catalog
```

User-facing docs live here; deep specs remain in the main `r_check` repo under `docs/`.

## Deploy

Deploy to Vercel (or any Next.js host). Set `SITE_URL` and GitHub env vars for production.
# r_check
# r_check
# r_check_web
