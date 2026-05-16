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
- **@stellar/stellar-sdk** — network passphrases, Horizon and Soroban RPC endpoints
- **Freighter** — optional wallet connection via browser extension

## Stellar Integration

### Networks

The app supports all three Stellar networks. Network selection is surfaced in the configure step and baked into the generated `Cargo.toml` and `README.md` of every project.

| Network | Horizon RPC | Soroban RPC |
|---|---|---|
| Testnet | `https://horizon-testnet.stellar.org` | `https://soroban-testnet.stellar.org` |
| Futurenet | `https://horizon-futurenet.stellar.org` | `https://rpc-futurenet.stellar.org` |
| Mainnet | `https://horizon.stellar.org` | `https://mainnet.stellar.validationcloud.io/...` |

Network constants live in `lib/stellar.ts`:

```ts
import { NETWORK_PASSPHRASE, HORIZON_URL, RPC_URL } from "@/lib/stellar";

NETWORK_PASSPHRASE.testnet  // "Test SDF Network ; September 2015"
HORIZON_URL.testnet         // "https://horizon-testnet.stellar.org"
RPC_URL.testnet             // "https://soroban-testnet.stellar.org"
```

### Freighter Wallet

The nav bar includes an optional **Freighter** connect button (`components/FreighterConnect.tsx`). When the extension is installed, clicking it requests the user's Stellar public key and displays a shortened address (`GABCD…1234`). This is purely optional — the generator and download work without a connected wallet.

```
Connect Freighter → getAddress() → display GABCD…1234
```

### Generated Contract Deploy Command

Every generated `README.md` includes the correct `stellar contract deploy` command pre-filled with the chosen network:

```bash
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/<contract_name>.wasm \
  --network testnet   # or futurenet / mainnet
```

### Soroban SDK Version

All generated `Cargo.toml` files pin `soroban-sdk = "20.0.0"` — the current stable release targeting Stellar Protocol 20.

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
lib/stellar.ts     → network passphrases, Horizon URLs, Soroban RPC URLs
lib/templates.ts   → embedded template file strings
lib/generator.ts   → variable substitution → Map<path, content>
lib/zip.ts         → JSZip wrapper → triggers browser download
```

## Sister Repos

- CLI: https://github.com/Stellar-Soroban-Sdk/create-soroban-app
- Contracts: https://github.com/Stellar-Soroban-Sdk/create-soroban-app-contracts
