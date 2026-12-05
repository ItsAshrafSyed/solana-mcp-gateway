# Solana MCP Atlas

Solana MCP Atlas is a curated directory of Solana Model Context Protocol servers for developers using AI clients. Search by server, tool, or use case; filter by category, hosting mode, and ecosystem; and open source links and setup details. Listings with supported remote endpoints include copyable connection configuration.

Built with Next.js App Router, React, and TypeScript, the directory uses a source-maintained catalog shared by the website and `/catalog.json`. It does not operate an MCP gateway or verify live endpoint availability.

## Run locally

Use Node.js 22.18 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate and build

```sh
npm test
npm run typecheck
npm run build
npm start
```

The tests compare every listing with the original catalog and check search, combined filters, sorting, and endpoint configuration.

## Project structure

```text
src/
  app/
    layout.tsx              Page metadata and global styles
    page.tsx                Server component supplying the catalog
    globals.css             Responsive site styles
    catalog.json/route.ts   Downloadable catalog from the same data source
  components/directory/
    directory.tsx           Search, filters, view mode, and dialog state
    server-card.tsx         Listing card
    directory-dialog.tsx    Native dialog and server setup details
    info-content.tsx        About, roadmap, and catalog notes
    site-chrome.tsx         Header, hero, stats, and footer
  data/catalog.ts           Typed catalog entries
  lib/catalog.ts            Catalog types and pure filter/configuration functions
tests/
  catalog.test.ts           Catalog equivalence and behavior checks
  catalog-baseline.json     Original catalog preserved for migration checks
```

Edit `src/data/catalog.ts` to update listings. The page and `/catalog.json` route use this single source.

## Deploy on Vercel

Import this directory as a Vercel project and select the Next.js framework preset. Use `npm run build` as the build command. Leave the output directory at its framework default. No environment variables are required.

The project uses standard Next.js hosting. It does not use the earlier Sites publishing configuration.

The catalog is curated and maintained in source. The submission form opens a prefilled email request to the configured inbox; the visitor must send the draft. Direct email delivery, live endpoint checks, wallets, and a unified MCP gateway are not implemented.
