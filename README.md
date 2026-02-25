# 🌿 GreenMark

### Tokenized Carbon Credit Trading on Stellar

> *"The retirement is the product."*

GreenMark is a mobile-first carbon credit marketplace where individuals and businesses can buy, trade, and retire verified carbon credits tokenized on the Stellar blockchain via Soroban smart contracts. Every credit is traceable, every retirement is permanent, every tonne of CO₂ offset is provably real.

---

## The Problem

The voluntary carbon market is broken:
- **Opacity** — buyers can't verify what they're buying
- **Double-counting** — credits sold multiple times
- **Inaccessibility** — brokers, paperwork, no entry point for individuals
- **Zero accountability** — no on-chain proof of retirement

## The Solution

GreenMark puts verified carbon credits on-chain as Soroban-issued tokens. Retirement is enforced by smart contract — once a credit is retired, it is permanently burned and recorded immutably.

---

## App Screens

| Screen | Description |
|--------|-------------|
| **Onboarding** | 3-slide animated intro with particle effects |
| **Home** | Wallet balance, carbon progress meter, trending projects, impact stats |
| **Marketplace** | Searchable, filterable project listings with supply bars and ratings |
| **Project Detail** | Full project info, SDGs, verification, buy flow with animated confirmation |
| **Portfolio** | Held credits with P&L, retire flow with burn animation, retirement history |
| **Profile** | Wallet management, subscription plans, ESG reports, developer API keys |
| **Notifications** | Price alerts, year-end reminders, retirement confirmations |

---

## Features

### Core
- **Wallet** — Stellar wallet provisioning via Freighter / Stellar Wallets Kit
- **Marketplace** — Browse 4+ verified project types (forest, wind, methane, blue carbon)
- **Buy Flow** — Tonne selector with presets, fee breakdown, atomic Stellar settlement
- **Retire Flow** — Permanent on-chain burn with reason/beneficiary, NFT certificate minting
- **Portfolio** — Real-time valuation, P&L tracking, full retirement history

### UX & Design
- Dark forest green theme — premium, earthy, editorial
- Animated splash, floating particle effects, shimmer wallet card
- Spring animations on every interaction
- Custom bottom tab bar with animated active states
- Bottom sheet modals for buy and retire flows
- Animated bar charts for monthly offset activity

### Business
- Corporate subscription tiers (Starter / Business / Enterprise)
- Branded PDF report generation for ESG disclosure
- Developer API keys and webhook management
- Notification system: price alerts, retirement reminders, fiscal year-end nudges

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | React Native 0.73 (iOS & Android) |
| Navigation | React Navigation 6 (Stack + Bottom Tabs) |
| Animations | React Native Animated API |
| State | React Context API |
| Wallet | Stellar Wallets Kit + Freighter |
| Smart Contracts | Rust + Soroban SDK on Stellar |
| Backend | Node.js / Express + PostgreSQL + Redis |
| Storage | IPFS via Pinata |
| Fiat On-Ramp | MoonPay / Stripe |
| Push Notifications | Firebase Cloud Messaging |

---

## Smart Contract Architecture (Soroban / Rust)

### `CreditToken.rs`
Mints carbon credit tokens. Each token = 1 tonne CO₂. Metadata: project ID, vintage, methodology, registry reference. Only whitelisted verifiers can mint.

### `Marketplace.rs`
Manages listings, escrow, and settlement. Atomic buyer-to-seller fund movement. No partial fills, no stuck transactions.

### `Retirement.rs` ⚠️
**The heart of GreenMark.** Accepts a credit token, burns it permanently, records retiring address, timestamp, and certificate hash on-chain. Emits retirement event for NFT certificate minting. **Once called, irreversible.**

### `Registry.rs`
Whitelist of approved verifiers and project developers. Starts centralized (GreenMark team), progressively decentralizes as platform matures.

---

## Revenue Model

| Stream | Details |
|--------|---------|
| Trading fees | 1.5% per marketplace transaction |
| Corporate Starter | $49/mo — 50 tonnes/year, basic reporting |
| Corporate Business | $199/mo — unlimited, branded PDFs, API access |
| Corporate Enterprise | Custom — white-label certs, Scope 1/2/3 dashboard |
| Tokenization fees | $500–$2,000 one-time project listing fee |
| Premium certificates | $5–$15 for designer retirement cert (social sharing) |

---

## Project Types Supported

| Type | Example | Registry | Est. Price |
|------|---------|---------|-----------|
| Forest Conservation | Kibale Forest, Uganda | Verra VCS | $18.50/t |
| Wind Energy | Rift Valley, Kenya | Gold Standard | $24.00/t |
| Methane Capture | Amazon, Brazil | Verra VCS | $31.75/t |
| Blue Carbon (Mangrove) | Mozambique Coast | Gold Standard | $22.00/t |

---

## MVP Success Metrics

- ✅ 500 registered users within 90 days
- ✅ 10 verified projects tokenized at launch
- ✅ $50,000 gross credit volume in month one
- ✅ 5 corporate subscription accounts pre-launch
- ✅ **Zero** double-retirement incidents (non-negotiable)

---

## Roadmap

| Phase | Timeline | Focus |
|-------|---------|-------|
| Smart Contracts | Months 1–2 | Soroban contracts + audit + wallet integration |
| Marketplace | Month 3 | UI, credit listing, buy/sell on testnet |
| Retirement | Month 4 | Retirement contract, NFT certificates, corporate dashboard |
| Beta | Month 5 | Security audit, 50-user invite-only testnet beta |
| Launch | Month 6 | Mainnet, App Store, first project developer partnerships |

---

## Getting Started

See **[guide.md](./guide.md)** for full setup instructions.

**Quick start:**
```bash
npm install
npm start           # Metro bundler
npm run ios         # iOS simulator
npm run android     # Android emulator
open preview.html   # Web UI preview (no setup)
```

---

## Supported Registries

- **Verra VCS** (Verified Carbon Standard) — world's largest voluntary carbon program
- **Gold Standard** — premium certification focused on co-benefits and SDGs

---

## License

MIT License. See LICENSE for details.

---

## Seed Round

**Target: $750,000**

| Allocation | Amount |
|-----------|--------|
| Engineering (2 Soroban devs + 1 RN dev, 12 months) | $300K |
| Security audit + legal + compliance | $150K |
| Initial credit inventory (liquidity seeding) | $150K |
| Marketing & go-to-market | $100K |
| Infrastructure, tooling, ops | $50K |

---

*Built on Stellar. Enforced by Soroban. Verified by Verra and Gold Standard.*

*GreenMark doesn't just make carbon markets accessible — it makes them trustworthy.*
