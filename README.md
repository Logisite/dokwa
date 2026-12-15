<h1 align="center">dokwa</h1>

<p align="center">
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19"></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8"></a>
  <a href="https://pnpm.io/"><img src="https://img.shields.io/badge/pnpm-12.18-F69220?logo=pnpm&logoColor=white" alt="pnpm 12.18"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License: Apache 2.0"></a>
</p>

<p align="center">
  A point-of-sale app for a small venue. One device is the register, other phones pay it, and both keep working offline.
</p>

## What it is

dokwa is a website that turns a phone or laptop into the register of a bar, a hall or a market stall.

The register device is called the **till**. It holds the venue's balance (the starting amount is called the float), shows a payment code for each sale, and records what came in.

Customers open the same website on their phone. Their device becomes a **wallet**: it scans the code, receives a payment token, and shows a balance.

The venue issues the tokens itself. They are ecash in the Cashu format, so no card processor, bank or server is involved. A payment is a token handed from the wallet to the till.

Everything is stored in the browser. The app installs as a PWA, and a sale still works when the connection drops: writes wait in a queue and are sent when the device is back online.

## Run it

Requirements: Node.js 24 or newer and pnpm 12.18. There is no database or server to set up.

```bash
pnpm install
pnpm dev
```

The app opens on `http://localhost:5173`. Set `DOKWA_PORT` to use another port.

Other commands:

```bash
pnpm build        # typecheck and bundle the web app
pnpm test         # unit tests across the workspace
pnpm test:live    # tests that reach Bitcoin signet and public relays
pnpm typecheck
pnpm lint
pnpm check        # lint plus the package layering check
```

## A sale, step by step

1. The till opens a sale and shows a code. Amounts run from 1 to 50.
2. The wallet reads the code, from the camera or from pasted text.
3. The two devices talk directly over WebRTC. A Nostr relay passes the connection messages.
4. The wallet checks the token against the mint's public keys and stores it.
5. The till marks the same token as spent, so a second attempt fails before any balance changes.
6. The records screen keeps the signed receipt for the sale.

If the devices cannot reach each other, the wallet can receive a token string instead. If the network is down, the till queues the write and finishes it later.

## What it does not do

- **No real money.** The Bitcoin wallet runs on signet, a test network, and the mint runs on the venue's own device. Treat every balance as a test balance.
- **No server.** There is nothing to deploy. The till is the mint, the wallet is the client, and the relay only passes messages.
- **Not a general Cashu wallet.** The tokens use the standard format, but the app is built around one venue and its till.
- **Not finished.** The field test screen ships alongside the product screens as a working surface.

## Packages

| Package | What it does |
| --- | --- |
| `@dokwa/core` | Shared types, storage names and locks, QR encoding. |
| `@dokwa/keys` | Identities, event signing, blind signatures and proof checks. |
| `@dokwa/mint` | The venue mint: keys, quotes, issuing, spent list, swap and melt. |
| `@dokwa/wallet` | Holding, sending, receiving and checking ecash. |
| `@dokwa/records` | Receipts, slips, badges, the lesson gate and sealed payloads. |
| `@dokwa/wires` | Relays, chain requests, device-to-device links, the queue and the online signal. |
| `@dokwa/chain` | Bitcoin wallet on signet: address, deposit, balance and payout. |
| `@dokwa/lightning` | A Lightning node that runs in the browser. |
| `@dokwa/web` | The React app: landing, till, wallet, records, practice and scan screens. |

Each package exposes one entry file, `src/index.ts`. `pnpm check:layers` enforces that the app does not reach past it.

## License

Apache License 2.0. See [LICENSE](LICENSE). Copyright 2026 Logisite.
