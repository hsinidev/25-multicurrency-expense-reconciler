# Multi-Currency Expense & Bank Reconciler (`25-multicurrency-expense-reconciler`)

**Application ID**: `25`  
**Domain**: Multi-Currency Accounting, Bank Statement Reconciliation & FX Gain/Loss Calculation  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Forex Gold (Multi-Currency Reconciliation Studio)"
Designed to feel like a high-end private banking and FX treasury workstation, pairing rich bullion golds with warm sand highlights, dark velvet charcoal surfaces, and clean side-by-side reconciliation diff columns.

- **Primary Color Palette**:
  - `bg-base`: `#080604` (Deep Treasury Obsidian)
  - `surface-bank`: `#110e0a` (Dark Velvet Canvas)
  - `surface-card`: `#1a1610` (Elevated Transaction & FX Card)
  - `accent-gold`: `#d97706` (Primary Bullion Gold Accent)
  - `accent-sand`: `#fbbf24` (Live FX Rate Indicator)
  - `accent-emerald`: `#10b981` (100% Reconciled Match Green)
  - `accent-rose`: `#f43f5e` (Unmatched Discrepancy / FX Loss Red)
  - `border-gold`: `#2a2218` (Subtle 1px Warm Gold Border)
  - `text-primary`: `#fffbeb` (High-Contrast Warm White)
  - `text-secondary`: `#a8a29e` (Muted Warm Stone)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace FX Font: `JetBrains Mono` (for exchange rates `1 EUR = 1.0942 USD`, IBANs, and multi-currency amounts `¥42,500`)
  - Currency Badges: Distinctive currency pills (`USD $`, `EUR €`, `GBP £`, `JPY ¥`)

- **Window Layout & Structure (Multi-Currency Reconciliation Deck)**:
  - **Zone 1 (Top FX Rates & Treasury Balance Ribbon - 72px fixed)**:
    - Multi-Currency Treasury Balances: `USD $84,200.00` | `EUR €32,450.00` | `GBP £14,800.00`.
    - Live ECB FX Ticker: `EUR/USD 1.0942` (▲ 0.2%), `GBP/USD 1.2840` (▼ 0.1%), `USD/JPY 154.20`.
    - Reconciliation Progress: `88% Reconciled (14 Pending Review)`.
  - **Zone 2 (Left Bank Statement Feed - 460px fixed)**:
    - Ingested Bank Transactions: Statement Source (`Chase USD`, `Revolut EUR`, `Wise Multi-Currency`), Date, Raw Description (`GITHUB INC SAN FRANCISCO CA`), Original Currency, Converted Base Currency.
  - **Zone 3 (Right Fuzzy Receipt Matcher & FX Gain/Loss Ledger - Fluid Flex-1)**:
    - Fuzzy Match Suggestions: High-confidence pairings with uploaded PDF receipts.
    - Automated FX Realized Gain/Loss Calculator: Calculates difference between invoice date FX rate and payment settlement FX rate.
    - 1-Click Action: `Approve Match`, `Split Transaction`, `Export Multi-Currency Journal to QuickBooks / Xero`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
International businesses and remote agencies receive revenue and pay vendors in multiple currencies (USD, EUR, GBP). Reconciling credit card feeds against foreign currency receipts, calculating accurate realized foreign exchange gains/losses, and formatting multi-currency journal entries takes days of manual spreadsheet math at month-end.

### Operational Solution
A native desktop reconciler that parses OFX, QIF, and CSV bank feeds, pulls official European Central Bank (ECB) exchange rates on transaction dates, executes fuzzy string and currency-converted amount matching in Rust, and exports compliant multi-currency journal entries to QuickBooks and Xero.

```mermaid
graph TD
    A["Bank Statements (OFX / CSV / QIF)"] --> B["Rust Statement Parser"]
    C["Uploaded Receipts / Invoices (PDF/Image)"] --> D["OCR Text & Currency Extractor"]
    E["European Central Bank (ECB) FX Daily Feed"] --> F["Rust FX Rate Cache (SQLite)"]
    B & D & F --> G["Fuzzy Reconciliation & FX Math Engine (Rust)"]
    G -->|"Calculate Realized FX Gain / Loss"| H["Local SQLite Reconciliation DB"]
    H --> I["React 19 Forex Gold UI"]
    I -->|"1-Click Export"| J["QuickBooks / Xero Multi-Currency Journal CSV"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: multicurrency_reconciler.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS bank_accounts (
    id TEXT PRIMARY KEY,                       -- UUID v4
    account_name TEXT NOT NULL,                -- e.g. "Chase Business USD", "Wise EUR"
    bank_name TEXT NOT NULL,
    base_currency TEXT DEFAULT 'USD',
    account_number_mask TEXT NOT NULL,         -- e.g. "****4821"
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS daily_fx_rates (
    rate_date DATE NOT NULL,
    from_currency TEXT NOT NULL,
    to_currency TEXT NOT NULL,
    exchange_rate REAL NOT NULL,
    source TEXT DEFAULT 'ECB',
    PRIMARY KEY(rate_date, from_currency, to_currency)
);

CREATE TABLE IF NOT EXISTS bank_transactions (
    id TEXT PRIMARY KEY,                       -- SHA-256 of row
    account_id TEXT NOT NULL REFERENCES bank_accounts(id) ON DELETE CASCADE,
    transaction_date DATE NOT NULL,
    description TEXT NOT NULL,
    amount_original REAL NOT NULL,
    currency_original TEXT NOT NULL,
    amount_base_usd REAL NOT NULL,
    reconciled_status TEXT CHECK(reconciled_status IN ('unmatched', 'matched', 'ignored')) DEFAULT 'unmatched',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS receipts (
    id TEXT PRIMARY KEY,                       -- UUID v4
    vendor_name TEXT NOT NULL,
    receipt_date DATE NOT NULL,
    amount REAL NOT NULL,
    currency TEXT NOT NULL,
    file_path TEXT NOT NULL,
    is_matched INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS reconciled_entries (
    id TEXT PRIMARY KEY,                       -- UUID v4
    transaction_id TEXT NOT NULL UNIQUE REFERENCES bank_transactions(id) ON DELETE CASCADE,
    receipt_id TEXT NOT NULL UNIQUE REFERENCES receipts(id) ON DELETE CASCADE,
    settlement_fx_rate REAL NOT NULL,
    invoice_fx_rate REAL NOT NULL,
    realized_fx_gain_loss REAL DEFAULT 0.0,
    matched_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_trans_status ON bank_transactions(reconciled_status, transaction_date);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct BankTransactionDTO {
    pub id: String,
    pub date: String,
    pub description: String,
    pub amount_orig: f64,
    pub currency_orig: String,
    pub amount_usd: f64,
    pub matched_receipt_name: Option<String>,
    pub fx_gain_loss: Option<f64>,
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct MatchSuggestionDTO {
    pub transaction_id: String,
    pub receipt_id: String,
    pub confidence: f32,
    pub computed_fx_gain_loss: f64,
}

#[command]
pub async fn import_bank_csv(file_path: String, account_id: String) -> Result<u32, String> {
    // Ingests CSV statement, queries ECB FX cache, and populates SQLite
    Ok(84)
}

#[command]
pub async fn run_fuzzy_reconciliation() -> Result<Vec<MatchSuggestionDTO>, String> {
    // Runs Levenshtein vendor name match and converted currency tolerance checks
    Ok(vec![])
}

#[command]
pub async fn export_xero_multi_currency_journal(output_path: String) -> Result<bool, String> {
    // Exports clean CSV with Unrealized/Realized FX gain accounts mapped
    Ok(true)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface BankTransaction {
  id: string;
  date: string;
  description: string;
  amount_orig: number;
  currency_orig: string;
  amount_usd: number;
  matched_receipt_name: string | null;
  fx_gain_loss: number | null;
  status: 'unmatched' | 'matched' | 'ignored';
}

export interface MatchSuggestion {
  transaction_id: string;
  receipt_id: string;
  confidence: number;
  computed_fx_gain_loss: number;
}
```

---

## 🌐 5. External APIs, Foreign Exchange Feeds & File Parsers

| Component | Protocol | Implementation |
| :--- | :--- | :--- |
| **ECB Foreign Exchange Feed** | HTTPS XML / JSON | `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` |
| **OFX / QIF Statement Parser** | Native Rust Parser | Reads bank statement wire formats directly in `< 15 ms` |
| **Fuzzy String Matcher** | `strsim` Rust Crate | Jaro-Winkler & Levenshtein similarity metrics |
| **QuickBooks / Xero Exporter** | Native CSV Writer | Generates multi-currency general ledger journals |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [European Central Bank FX Reference Rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) - *Official daily FX rates*
- [OFX (Open Financial Exchange) Specification](https://www.ofx.net/) - *Banking export standards*
- [Xero Multi-Currency Journal Guide](https://developer.xero.com/documentation/api/accounting/manualjournals) - *FX gain/loss journal formats*

### Reference GitHub Repositories
- [dbrgn/strsim-rs](https://github.com/dbrgn/strsim-rs) - *Rust string similarity algorithms*
- [mre/ecb-rs](https://github.com/mre/ecb-rs) - *Rust ECB client*

### Realistic Multi-Currency Reconciliation Mock Payload (`test_data/reconciliation_match.json`)
```json
{
  "bank_transaction": {
    "id": "tx_chase_99182",
    "date": "2026-08-10",
    "description": "GITHUB INC SAN FRANCISCO CA",
    "amount_original": 450.00,
    "currency_original": "EUR",
    "amount_settled_usd": 492.39,
    "settlement_fx_rate": 1.0942
  },
  "receipt": {
    "id": "rcpt_github_aug26",
    "vendor": "GitHub, Inc.",
    "invoice_date": "2026-08-01",
    "invoice_amount": 450.00,
    "currency": "EUR",
    "invoice_fx_rate": 1.0880,
    "invoice_base_usd": 489.60
  },
  "reconciliation_analysis": {
    "match_confidence": 0.98,
    "realized_fx_gain_loss_usd": -2.79,
    "fx_category": "REALIZED_FX_LOSS",
    "status": "matched"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Format Bank Statement Ingestor in Rust**:
  - Parse CSV, OFX, and QIF statements from major global banks (Chase, Wise, Revolut).
  - Clean and normalize raw transaction descriptions.
- [ ] **Phase 2: Automated ECB Daily FX Rate Synchronizer**:
  - Ingest historical and daily FX rates from European Central Bank into local SQLite cache.
  - Compute exact conversion values on any transaction date.
- [ ] **Phase 3: Fuzzy Matching & Realized FX Math Engine**:
  - Pair bank charges with receipts using string distance and FX-adjusted amount windows.
  - Automatically calculate realized FX gains and losses for GAAP/IFRS compliance.
- [ ] **Phase 4: Forex Gold React 19 Frontend**:
  - Design multi-currency treasury balance deck with live rate tickers.
  - Build side-by-side reconciliation matrix with green match approvals.
- [ ] **Phase 5: QuickBooks & Xero Journal Exporter**:
  - Export compliant multi-currency general ledger journal entries.
- [ ] **Phase 6: Multi-Account Treasury Analytics**:
  - Visualize currency exposure risks and historical FX fluctuation impact.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Reconciliation Speed**: 1,000 transactions matched against receipts in `< 120 ms`.
- **Memory Footprint**: `< 46 MB` RAM in active matching mode.
- **FX Precision**: 6 decimal place precision for exchange rate calculations.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/25-multicurrency-expense-reconciler/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`25-multicurrency-expense-reconciler.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
