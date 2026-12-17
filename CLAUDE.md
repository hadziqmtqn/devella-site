# CLAUDE.md

Guidance for Claude Code (and human contributors) working in this repository.

## What this is

The website of Devella: landing page at `/`, documentation at `/docs`. The editor lives in [hadziqmtqn/devella](https://github.com/hadziqmtqn/devella); this repository only documents and shows it, and installs `@devella/*` from npm (never from a path or a git link).

Tasks are GitHub Issues here, on the same GitHub Project as the editor (Project #9). Keep PRs to one issue.

## Stack

Fumadocs (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`) on Next.js, Tailwind CSS 4, static export (`output: 'export'`, built to `out/`). Search is Fumadocs' static search (no external service). Biome for lint and format, Playwright for smoke tests.

```
app/            routes: (home) landing, docs/, search and llms.txt routes
components/home one file per landing section; data.ts holds the lists (features, FAQ…)
content/docs/   the documentation pages (MDX) and meta.json (sidebar order)
components/     MDX components, search dialog, providers
lib/            source loader, layout options, shared constants (URLs)
e2e/            Playwright specs against the static export
```

## Rules

- **Nothing loads from the internet.** No Google Fonts, CDNs, analytics or remote images. Fonts are self-hosted (`next/font/local`); the e2e spec checks that pages only request their own host.
- **The landing page only claims what the editor does.** Check each feature, FAQ answer and roadmap item in `components/home/data.ts` against hadziqmtqn/devella before changing it.
- **Docs describe the published packages.** When the editor's API changes, the docs follow the released version, not `main`. Generate from the packages where possible (the keyboard shortcuts page uses `shortcutGroups()` from `@devella/core`) instead of copying by hand.
- **US English**, wording as in the editor and its READMEs. Product names: Devella, `<devella-canvas>`, `<DevellaCanvas>`.
- Frontmatter values containing `: ` must be quoted (YAML).
- Do not remove or restyle the Devella watermark in screenshots or embedded canvases.

## Before saying a task is done

```
pnpm typecheck
pnpm lint
pnpm build
pnpm test:e2e
```
