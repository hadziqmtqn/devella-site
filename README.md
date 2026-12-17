# devella-site

The website and documentation of [Devella](https://github.com/hadziqmtqn/devella), the aesthetic notes canvas: the landing page at `/` and the docs at `/docs`.

Built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as static files. The editor itself, its packages and the playground live in [hadziqmtqn/devella](https://github.com/hadziqmtqn/devella); this site installs `@devella/*` from npm like any user.

## Development

Requires Node.js 22.18+ and pnpm (pinned in `package.json`; `corepack enable` picks it up).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to out/
pnpm start        # serves out/ on http://localhost:3000
pnpm typecheck
pnpm lint         # Biome; `pnpm format` applies fixes
pnpm test:e2e     # Playwright smoke tests against out/ (run `pnpm build` first)
```

Pages are MDX files in `content/docs/`; `content/docs/meta.json` sets their order in the sidebar.

## License

[MIT](LICENSE). The Patrick Hand, Caveat and Playpen Sans fonts in `app/fonts/` are under the SIL Open Font License 1.1 (`app/fonts/OFL-*.txt`).
