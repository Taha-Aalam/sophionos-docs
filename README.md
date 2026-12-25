# SophionOS Docs

The public documentation website for SophionOS, served at **https://docs.sophionos.com/**.

This is a separate repository from the landing page (`Taha-Aalam/SophionOS-Landing-Page`) and the product (`SophionOS-Core`, `sophionos-cloud`). It builds to plain static HTML with Next.js and deploys to GitHub Pages on its own workflow and schedule. A docs change never needs a landing-page deploy, and a landing-page change never needs a docs deploy.

## Design tokens mirror sophionos.com

All colours, fonts, spacing and radius values are copied from the landing page and live in **one file**:

```
src/theme/tokens.css
```

Source: `Taha-Aalam/SophionOS-Landing-Page`, `src/app/globals.css` (`:root` brand tokens, the `@theme inline` mapping, and the nav/hero button hover values). `src/app/globals.css` imports that file and uses only token variables; it contains no colour literals. The logo, favicon and Open Graph image are reused from the landing repo's real assets (`src/components/brand/Logo.tsx`, `public/favicon.svg`, `public/og.png`, `brand-assets/sophionos-icon_*.png`).

To sync a future landing theme change, update `src/theme/tokens.css` only. If the landing adds or renames a token, add the matching variable here and update usages through `var(--token)`.

The site is dark-only, like the landing page. The default and only look matches sophionos.com: field `#0e0e10`, ink `#f4f4f6`, coral accent `#ee6c4d`, lime `#caff3f` used sparingly, Inter and JetBrains Mono, radius `10px`.

## Stack

- Next.js 16 App Router with `output: "export"` (static HTML in `out/`)
- React 19 + TypeScript
- Tailwind CSS v4 plus the token-based article stylesheet
- `unified` / `remark` / `rehype` pipeline: GFM tables, heading anchors, TOC extraction, syntax highlighting, link rewriting, callouts, code copy buttons
- Vitest content tests

## Routes

All routes are served from the root of `https://docs.sophionos.com`:

| Section | Page | Route |
| --- | --- | --- |
| Getting Started | Documentation Overview | `/` |
| Getting Started | Getting Started | `/getting-started` |
| Getting Started | Core Concepts | `/core-concepts` |
| Workspace | Dashboard | `/dashboard` |
| Workspace | My Day | `/my-day` |
| Workspace | Inbox | `/inbox` |
| Workspace | Command Palette | `/command-palette` |
| Planning & Execution | Areas | `/areas` |
| Planning & Execution | Goals | `/goals` |
| Planning & Execution | Projects | `/projects` |
| Planning & Execution | Tasks | `/tasks` |
| Knowledge Management | Knowledge Hub | `/knowledge-hub` |
| Knowledge Management | Notes & Notebooks | `/notes` |
| Knowledge Management | Resources | `/resources` |
| Knowledge Management | Topics | `/topics` |
| Relationships | Contacts | `/contacts` |
| Relationships | Context Network | `/context-network` |
| AI & Integrations | MCP Overview | `/mcp` |
| AI & Integrations | Installation & Setup | `/mcp/setup` |
| AI & Integrations | Tools Reference | `/mcp/tools` |
| AI & Integrations | Access & Permissions | `/mcp/permissions` |
| AI & Integrations | Examples & Workflows | `/mcp/workflows` |
| AI & Integrations | Troubleshooting | `/mcp/troubleshooting` |
| Settings & Preferences | Settings | `/settings` |
| Settings & Preferences | Notifications & Briefs | `/notifications` |

Machine-readable outputs: `/llms.txt`, `/llms-full.txt`, `/search-index.json`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

## Content and architecture

```
content/            canonical Markdown (copied from the 18 supplied docs files + overview.md)
src/lib/core-concepts.md   synthesized Core Concepts page
src/lib/nav.ts      route table, sidebar sections, titles, descriptions, related links
src/lib/mcp.ts      parses content/mcp-tools.md into sections + 73 tool definitions
src/lib/content.ts  markdown rendering per route, MCP page composition
src/lib/tools.ts    parameter help, example input builder, related tools
src/lib/search.ts   build-time search index + llms.txt builders
src/components/     shell, sidebar, search, TOC, tool explorer, diagrams
```

### Editing content

- **Module pages**: edit the matching file in `content/`. The first `#` line is ignored because the page layout renders the H1 from `src/lib/nav.ts`. Keep GitHub-flavoured tables and relative `.md` links (for example `goals.md`). The renderer rewrites them to routes (`/goals`). Internal HTML comments (`<!-- ... -->`) are removed before rendering, so agent guidance never reaches the public HTML, `llms-full.txt` or the search index.
- **MCP pages**: `content/mcp-tools.md` stays the single canonical source for every tool definition. The six MCP pages are composed from it at build time in `src/lib/content.ts`:
  - `/mcp` overview and architecture
  - `/mcp/setup` from "Connect a client" + client configuration tabs
  - `/mcp/tools` from "How to read the catalog" + all tool definitions
  - `/mcp/permissions` from "What each key can do" + access controls
  - `/mcp/workflows` from "Three workflows to try" + "Worked example"
  - `/mcp/troubleshooting` from "When a call fails"
  Tool headings (`### \`tool_name\``), the access label line (`**Read**`, `**Limited**`, `**Full**`, `**Bulk only**`) and the `- **Required** ·` / `- **Optional** ·` bullets are parsed automatically. Add a tool by adding a section in the same format; the tools reference, search index and tests pick it up.
- **Overview and Core Concepts**: edit `content/overview.md` and `src/lib/core-concepts.md`.
- **New page**: add a file in `content/`, add its route to `FILE_ROUTES`, `ROUTES` in `src/lib/nav.ts`, and `ALL_ROUTES` in `src/lib/site.ts`. Search, sitemap, llms.txt, breadcrumbs and previous/next follow automatically.
- **Callouts**: use GitHub-style alerts in Markdown (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!IMPORTANT]`).
- **Running examples and limitations**: source wording is authoritative. Do not add capabilities, pricing, integrations or response fields that the source docs do not describe.

### MCP tool examples

Each tool card shows a parameter table built from the source bullets, a "Minimum access" line, the source notes and conditional requirements, an illustrative JSON input, the documented result sentence and related tools. Example inputs are generated by `exampleInput()` in `src/lib/tools.ts` with fictional IDs and optional per-tool extras. They are labelled as illustrative; no response fields are invented.

Access counts are tested: 30 read-only, +17 limited write (47 cumulative), +24 full write (71 cumulative), 2 restricted bulk definitions (`bulk:archive` / `bulk:write`, unavailable to standard keys including Full).

## Develop and verify

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm test             # vitest content + MCP coverage tests
npm run build        # static export to out/
```

`npm run build` fails if a route has a parse error or a required section is missing.

## Deploy to docs.sophionos.com

`.github/workflows/deploy.yml` builds `out/` and publishes it with GitHub Pages on every push to `main` (and on manual dispatch). `.github/workflows/ci.yml` runs typecheck, lint, tests and build on pull requests. `public/CNAME` contains `docs.sophionos.com`, so the exported artifact includes the custom-domain file.

One-time repository setup:

1. GitHub repo → **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions**.
2. After the first successful deploy, keep **Custom domain** set to `docs.sophionos.com` (GitHub writes the value from `CNAME`) and enable **Enforce HTTPS** once the certificate is issued.

DNS (Cloudflare hosts `sophionos.com`): replace the placeholder `A` record for `docs` that points to `127.0.0.1` with a record that reaches GitHub Pages:

| Type | Name | Target | Proxy status |
| --- | --- | --- | --- |
| CNAME | `docs` | `taha-aalam.github.io` | DNS only (grey cloud) |

(or four `A` records for `docs` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, also DNS only). A Cloudflare-proxied record can block GitHub's certificate check. The site is not live at https://docs.sophionos.com until this DNS change is made.

The docs workflow is independent of the landing pipeline. The landing repo change for this launch adds one "Docs" navigation item that links to https://docs.sophionos.com; that change lives in a separate PR in `Taha-Aalam/SophionOS-Landing-Page`.
