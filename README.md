# create-soroban-app-web

Web UI for [create-soroban-app](https://github.com/Stellar-Soroban-Sdk/create-soroban-app) — configure and download your Soroban project template in the browser.

## Live

> Deploy to Vercel: `vercel --prod`

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **JSZip** — in-browser zip generation
- **highlight.js** — syntax highlighting
- **@stellar/stellar-sdk** — network helpers
- **Freighter** — optional wallet connection

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|---|---|
| `/` | Landing — template picker |
| `/configure?template=<id>` | Project configuration form |
| `/preview?...` | File tree + code preview + download |

## Templates

| ID | Name | Description |
|---|---|---|
| `basic-token` | Basic Token | Fungible token with mint/burn/transfer |
| `escrow` | Escrow | Trustless escrow with arbiter |
| `multisig` | Multisig | M-of-N multi-signature wallet |

## Architecture

Everything runs in the browser — no API routes.

```
lib/templates.ts   → embedded template file strings
lib/generator.ts   → variable substitution → Map<path, content>
lib/zip.ts         → JSZip wrapper → triggers browser download
```

## Sister Repos

- CLI: https://github.com/Stellar-Soroban-Sdk/create-soroban-app
- Contracts: https://github.com/Stellar-Soroban-Sdk/create-soroban-app-contracts
