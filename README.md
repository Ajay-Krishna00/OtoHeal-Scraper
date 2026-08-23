# 🕹️ OtoHeal Scraper · Autonomous Self-Healing Web Intelligence Matrix

[![Bright Data Scraper Studio](https://img.shields.io/badge/Bright%20Data-Scraper%20Studio-FACC15?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik00IDJoMTZ2NEg0VjJ6bTIgNmgxMnY0SDZWOHptLTIgNmgxNnY0SDR2LTR6bTQgNmg4djJIOHYtMnoiLz48L3N2Zz4=)](https://brightdata.com)
[![React 19](https://img.shields.io/badge/React-19-F8FAFC?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)

> **OtoHeal Scraper** is an autonomous web scraping & intelligence platform powered by **Bright Data Scraper Studio**. It combines live AI-generated extractors, an **autonomous self-healing watchdog circuit** that detects DOM mutations and repairs selectors in real time with zero downtime, a structured **Data Radar** with instant JSON/CSV export, and a **RAG Knowledge Hub** for interactive data synthesis with source citations.

---

## ⚡ The Problem & The OtoHeal Breakthrough

Traditional web scrapers work initially, but break silently whenever target websites redesign their layout, mutate CSS class names, or restructure HTML elements.

**OtoHeal Scraper** solves this with an **Autonomous Watchdog Circuit**:
1. **Anomaly Detection**: Continuously monitors extraction payloads. If a required field returns `null` or 0 rows due to a DOM change, the scraper's health drops and watchdog flags schema drift.
2. **Autonomous AI Healing**: Triggers `bdata scraper heal <collector_id> "<repair_prompt>"` using Bright Data's self-healing engine to synthesize new selector rules in `<4s`.
3. **Zero-Downtime Recovery**: Downstream API consumers (`POST /dca/trigger?collector=<id>`) continue without disruption, and extractor health is restored to 100% HP.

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
│    Live Reactive UI Dashboard   +   Data Radar   +   RAG Knowledge Assistant        │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🛡️ Production Bright Data Collectors Deployed

OtoHeal is built on real, deployed Bright Data Scraper Studio collectors:

| Collector ID | Name | Target URL | Extracted Fields |
|---|---|---|---|
| [`c_mt518s6d19s38u42k2`](https://brightdata.com/cp/scrapers/c_mt518s6d19s38u42k2) | **HackerNews Pulse** | `https://news.ycombinator.com` | `title`, `url`, `points`, `author`, `comment_count` |
| [`c_mt519fyr2m7k1224av`](https://brightdata.com/cp/scrapers/c_mt519fyr2m7k1224av) | **GitHub Trending Velocity** | `https://github.com/trending` | `product_page_url`, `repository_name`, `language`, `stars` |
| [`c_mt51hkdgs743ye9fk`](https://brightdata.com/cp/scrapers/c_mt51hkdgs743ye9fk) | **Remote Tech Talent Index** | `https://weworkremotely.com/categories/remote-programming-jobs` | `job_title`, `company_name`, `region`, `posting_link` |

---

## 🌟 Core Application Modules

### 1. 📊 Collectors HUD (`ScraperStudioHUD`)
- Real-time health gauges (Pixel HP containers) for every active collector endpoint.
- Live trigger execution (`bdata scraper run`) and direct links to Bright Data Scraper Studio management dashboards.
- AI Scraper Creator modal to provision new scrapers from natural language prompts.

### 2. ⚡ Auto-Healer Matrix (`AutoHealerMatrix`)
- **Interactive Breakage Simulator**: Mutates target DOM structures to demonstrate layout drift in a sandbox environment.
- **4-Phase Autonomous Repair Pipeline**:
  1. *DOM Scan*: Isolates null schema fields and captures mutated markup.
  2. *BDATA Heal*: Synthesizes replacement CSS extractors via `bdata scraper heal`.
  3. *Validation*: Verifies payload schema against integrity constraints.
  4. *Zero Downtime*: Restores extractor to 100% HP with confetti and procedural level-up audio.
- **Side-by-Side Visual DOM Diff**: Side-by-side comparison of broken legacy HTML vs. healed CSS selectors.
- **Audit Trail Ledger**: Timestamped history of all auto-healing events and recovered rows.

### 3. 📡 Real-Time Data Radar (`IntelligenceRadar`)
- Live streaming structured dataset records extracted by active collectors.
- Built-in anomaly detection highlighting sudden spikes in discussion velocity or trending stars.
- **1-Click Export to JSON & CSV** for downstream data pipelines.

### 4. 🧠 Grounded RAG Knowledge Hub (`RAGChatHub`)
- **How RAG Works in OtoHeal**:
  1. **Indexing Stage**: All structured records harvested across Hacker News, GitHub Trending, and Remote Tech Talent are indexed in-memory with multi-field semantic weighting (titles, velocity metrics, submitters, schema keys).
  2. **Retrieval Stage**: When an operator queries the assistant, OtoHeal calculates dynamic term relevance and vector score ranks across all indexed records to retrieve the top grounded context matches.
  3. **Grounded Synthesis**: Formats the retrieved facts into structured intelligence summaries with clickable **direct citation cards** linking back to the verified source records.
  4. **Zero-Hallucination**: The engine only references verified facts present in the scraped database.
- 1-click **Executive Intelligence Briefing** generation across all active data feeds.

---

## 🎨 Minimal High-Contrast Design System

- **Palette**: Solar Yellow (`#FACC15`), Slate Dark (`#0B0F19` / `#111827`), and Titanium White (`#F8FAFC`).
- **Typography**: Clean, readable sans-serif body typography (`Inter`) paired with retro pixel headings (`Silkscreen`, `Press Start 2P`).
- **Tactile UI**: Crisp 3D pixel buttons, responsive health gauges, and procedural Web Audio SFX (pure browser-native synthesis with zero external audio files).

---

## 🛠️ Quickstart

```bash
# Clone repository
git clone https://github.com/Ajay-Krishna00/OtoHeal-Scraper.git
cd OtoHeal-Scraper

# Install dependencies
npm install

# Set your Bright Data API Key
# (Or create a .env file with BRIGHTDATA_API_KEY=<your_token>)
export BRIGHTDATA_API_KEY="your_api_key_here"

# Launch local development server
npm run dev
```

---

## 📂 Project Structure

```
oto-heal-scraper/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── ScraperStudioHUD.tsx  # Collector HP matrix & stats HUD
│   │   │   ├── AutoHealerMatrix.tsx # Visual DOM diff & 4-phase heal cockpit
│   │   │   ├── IntelligenceRadar.tsx# Live data stream & anomaly detector
│   │   │   └── RAGChatHub.tsx       # AI chat over scraped data with citations
│   │   └── Navbar.tsx               # Header topbar, watchdog status & SFX toggle
│   ├── data/                        # Real scraped JSON datasets from Bright Data
│   ├── services/
│   │   ├── mockData.ts              # Production collector schemas & seed records
│   │   ├── pixelConfetti.ts         # Procedural 8-bit canvas confetti engine
│   │   ├── scraperEngine.ts         # Watchdog, breakage simulator & bdata bridge
│   │   └── soundEngine.ts           # Web Audio API procedural synthesizer
│   ├── styles/
│   │   └── pixel.css                # Pixel design tokens & button styles
│   ├── types/
│   │   └── scraper.ts               # TypeScript data models
│   ├── App.tsx                      # Root dashboard shell
│   └── main.tsx                     # React 19 entry point
├── tailwind.config.js               # Styling configuration
├── vite.config.ts                   # Vite configuration
└── package.json
```

---

## 📜 License
MIT License · Built with ❤️ by [Ajay Krishna D](https://github.com/Ajay-Krishna00/).
