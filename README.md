# 🕹️ OtoHeal Scraper · Autonomous Self-Healing Web Intelligence Matrix

> **Built for "Into the Scrape-Verse" Hackathon (WeMakeDevs & Bright Data)**  
> *Targeting: Grand Prize (Web-Slinger Track · NVIDIA DGX Spark) + Best UI (Suit-Up Track · Apple iPad)*

[![Bright Data Scraper Studio](https://img.shields.io/badge/Bright%20Data-Scraper%20Studio-F59E0B?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik00IDJoMTZ2NEg0VjJ6bTIgNmgxMnY0SDZWOHptLTIgNmgxNnY0SDR2LTR6bTQgNmg4djJIOHYtMnoiLz48L3N2Zz4=)](https://brightdata.com)
[![React 19](https://img.shields.io/badge/React-19-06B6D4?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)
[![Promo: wemakedevs](https://img.shields.io/badge/Promo%20Code-$50%20Credits%20(wemakedevs)-FBBF24?style=for-the-badge)](https://brightdata.com)

---

## ⚡ The Problem & The OtoHeal Breakthrough

Scrapers work in testing, then break quietly when target sites alter their DOM structure, class names, or component layouts overnight.

**OtoHeal Scraper** solves this with an **Autonomous Watchdog Circuit** powered by **Bright Data Scraper Studio (`bdata` CLI)**. When website mutations are detected, OtoHeal automatically isolates missing schema fields, executes `bdata scraper heal`, verifies new extractor rules, and restores 100% data fidelity with zero downstream downtime.

```
┌─────────────────────────┐     1. DOM Mutation Detected     ┌────────────────────────┐
│  Target Website Redesign│ ───────────────────────────────► │ Watchdog Circuit Drops │
│ (Class names removed)   │                                  │ Scraper HP: 100% -> 20%│
└─────────────────────────┘                                  └───────────┬────────────┘
                                                                         │
                                       2. Auto-Trigger Heal              ▼
┌─────────────────────────┐    ◄──────────────────────────── ┌────────────────────────┐
│ Verified Healed Schema  │                                  │ Scraper Studio AI      │
│ (100% Rows Recovered)   │ ───────────────────────────────► │ bdata scraper heal CLI │
└───────────┬─────────────┘    3. Zero-Downtime Restored     └────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────────────────────────┐
│  Live Reactive UI Dashboard  +  RAG Knowledge Hub  +  Downstream CI/CD Pipeline     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🌟 Core Features

### 1. 🛡️ Collector Matrix HUD (`c_*` Production Endpoints)
- Real-time health gauges (Pixel HP containers) for every active collector.
- Long-tail unindexed data sources:
  - `c_gov_8f2a91`: **GovProcure Pulse** (Municipal infrastructure RFPs & budgets).
  - `c_agri_4e7b12`: **AgriPrice Terminal** (Midwest grain spot auction prices & basis).
  - `c_bioreg_91d3c5`: **BioReg Sentinel** (FDA Orphan Drug Fast-Track milestones).
  - `c_devapi_33b8a0`: **DevChangelog Matrix** (AI SDK breaking change tracking).
- 1-click execution (`bdata scraper run`) and instant trigger endpoints (`POST /dca/trigger`).

### 2. ⚡ The Auto-Healer Sandbox (The Hero Differentiator)
- **Interactive Breakage Simulator**: Click *"Simulate Breakage"* to watch the site DOM shift.
- **4-Phase Autonomous Repair**:
  1. *DOM Scan*: Isolates null schema fields.
  2. *BDATA Heal*: Executes `bdata scraper heal <id> "<prompt>"`.
  3. *Rule Validation*: Verifies payload against schema constraints.
  4. *Zero Downtime*: Restores extractor HP to 100% with confetti & level-up sound.
- **Side-by-Side Visual DOM Diff**: Inspect broken target HTML vs. healed CSS selectors in real time.
- **Audit Trail Log**: Complete timestamped ledger of every auto-repaired extractor.

### 3. 📡 Real-Time Intelligence Radar & Anomaly Detection
- Live streaming multi-source structured records with filter by sector and keyword search.
- Anomaly alerts for +8.4% grain price spikes or expedited regulatory milestones.
- Instant **1-Click Export to JSON and CSV**.

### 4. 🧠 RAG Knowledge Hub ("Chat with Scraped Data")
- Interactive AI knowledge assistant querying the structured scraped database.
- Provides verifiable **source citation badges** with direct links back to original public tender URLs and commodity exchanges.
- 1-click **Executive Intelligence Briefing** generator.

### 5. 💻 Embedded Bright Data Terminal (`bdata` CLI)
- Full interactive retro arcade terminal emulator supporting:
  - `bdata login`
  - `bdata scraper list`
  - `bdata scraper run <collector_id>`
  - `bdata scraper heal <collector_id> "<prompt>"`
  - `bdata scraper create <url> "<description>"`
  - `status`, `rules`, `help`, `clear`

### 6. 🚀 CI/CD & Developer SDK Hub
- Ready-to-deploy **GitHub Action workflow** (`.github/workflows/otoheal-cron.yml`).
- Pinned rules generator for `CLAUDE.md` and `.cursor/rules`.
- Standalone Python 3 and Node.js production scripts.

---

## 🎨 Retro Arcade Pixel Art Design System

Built from scratch with strict adherence to retro arcade aesthetics:
- **Color Palette**: Cyberpunk Amber (`#F59E0B`) & Electric Cyan (`#06B6D4`) on Deep Midnight Charcoal (`#0B0F17`).
- **Google Pixel Fonts**: *"Press Start 2P"*, *"Silkscreen"*, *"Pixelify Sans"*, *"Geist Mono"*.
- **CRT Scanline Filter**: Realistic retro monitor shader toggleable with one click.
- **Web Audio 8-Bit Synthesizer**: Pure browser-native procedural sound synthesis for clicks, healing chimes, and alarms (no external MP3/WAV file downloads).
- **Stepped Pixel Borders & 3D Buttons**: Zero-blur chunky box shadows with tactile press effects.

---

## 🛠️ CLI Quickstart & Bright Data Setup

### 1. Claim $50 Hackathon Credits
Register on [Bright Data](https://brightdata.com) and enter promo code in Billing:
```bash
wemakedevs
```

### 2. Run Local Development Server
```bash
# Clone repository
git clone https://github.com/your-username/oto-heal-scraper.git
cd oto-heal-scraper

# Install dependencies
npm install

# Launch Vite local dev server
npm run dev
```

### 3. Bright Data Scraper Studio Terminal Commands
```bash
# Authenticate
npx -p @brightdata/cli bdata login

# Create a new scraper from prompt
npx -p @brightdata/cli bdata scraper create https://procure.austintexas.gov/solicitations/active "Extract RFP title, estimated budget, submission deadline, and issuing department"

# Run Scraper Collector
npx -p @brightdata/cli bdata scraper run c_gov_8f2a91 https://procure.austintexas.gov/solicitations/active --pretty

# Self-Heal when layout shifts
npx -p @brightdata/cli bdata scraper heal c_gov_8f2a91 "The budget value moved from .budget-val to data-role=estimated-value child span.amt"
```

---

## 📂 Project Architecture

```
oto-heal-scraper/
├── .github/
│   └── workflows/
│       └── otoheal-cron.yml        # Autonomous GitHub Actions scraper cron
├── public/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── AutoHealerMatrix.tsx # Hero Feature: Visual DOM diff & 4-step heal
│   │   │   ├── DeveloperExport.tsx  # CI/CD workflows & SDK code snippets
│   │   │   ├── IntelligenceRadar.tsx# Live data stream & anomaly detector
│   │   │   ├── RAGChatHub.tsx       # AI chat over scraped data with citations
│   │   │   ├── ScraperStudioHUD.tsx  # Collector HP matrix & stats HUD
│   │   │   └── TerminalConsole.tsx  # Embedded bdata CLI emulator
│   │   └── Navbar.tsx               # Retro topbar, CRT toggle, SFX toggle
│   ├── services/
│   │   ├── mockData.ts              # 4 long-tail niche datasets & scenarios
│   │   ├── scraperEngine.ts         # Watchdog, breakage simulator & bdata bridge
│   │   └── soundEngine.ts           # Web Audio API 8-bit procedural synth
│   ├── styles/
│   │   └── pixel.css                # Custom pixel art design system & CRT effects
│   ├── types/
│   │   └── scraper.ts               # TypeScript data models
│   ├── App.tsx                      # Root dashboard shell
│   └── main.tsx                     # React 19 entry point
├── CLAUDE.md                        # Pinned collector rules for coding agents
├── tailwind.config.js               # Arcade color tokens & pixel shadows
├── vite.config.ts                   # Vite configuration
└── package.json
```

---

## 🏆 Hackathon Tracks Targeted

1. **Web-Slinger Track (Grand Prize · NVIDIA DGX Spark)**:
   - Deepest implementation of Bright Data Scraper Studio (`bdata` CLI, `c_*` Collector IDs, and automated `bdata scraper heal` loop).
2. **Suit-Up Track (Best UI · Apple iPad for Every Team Member)**:
   - High-fidelity, responsive Retro Arcade Pixel Art UI with CRT scanlines, 8-bit synthesizer audio, health gauges, and interactive visual DOM diffs.
3. **Spider-Sense Track (Best Clean Code · Keychron Keyboard)**:
   - Modular TypeScript architecture, robust edge-case handling, zero runtime errors.

---

## 📜 License
MIT License · Built with passion for **WeMakeDevs & Bright Data Hackathon 2026**.
