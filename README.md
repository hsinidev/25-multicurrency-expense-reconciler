# Forex Gold — Multi-Currency Expense & Bank Reconciler

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-25-gold?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-Multi--Currency%20FX%20Reconciler-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![ECB Feed](https://img.shields.io/badge/FX%20Rates-European%20Central%20Bank-amber?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Multi-Currency Treasury Management, Bank Statement Reconciliation, Realized FX Gain/Loss Calculation, and Automated Double-Entry Journal Export.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Forex Gold (`25-multicurrency-expense-reconciler`)** is an enterprise multi-currency accounting and treasury workstation built for Global Agency Founders, Remote Teams, and Financial Controllers. Powered by **Tauri v2**, an embedded **Rust Statement Parser and Fuzzy Matcher**, **SQLite WAL Foreign Exchange Rate Ledger**, and a **React 19 Forex Gold Treasury Studio**, it automates multi-currency bank reconciliation across USD, EUR, GBP, and calculates exact realized FX gains/losses against official European Central Bank (ECB) reference rates.

---

## 🎨 Visual Identity: "Forex Gold (Multi-Currency Reconciliation Studio)"

- **Deep Treasury Obsidian (`#080604`)**: High-end private banking backdrop.
- **Dark Velvet Panels (`#110e0a` / `#1a1610`)**: Elevated statement tables and double-entry ledger cards.
- **Primary Bullion Gold (`#d97706`)**: Treasury highlights and primary action buttons.
- **Live Sand FX (`#fbbf24`)**: Active currency pair indicators and exchange rate ticker.
- **Reconciled Match Emerald (`#10b981`)**: Balanced double-entry credits and verified matches.
- **FX Loss Rose (`#f43f5e`)**: Foreign exchange variance and realized loss alerts.

---


---

## 📸 Application Showcase

![Forex Gold — Multi-Currency Expense & Bank Reconciler](./25.png)

---

## 🌟 Key Capabilities & Highlights

- 💱 **Multi-Currency Treasury Dashboard**: Live tracking of aggregated liquidity across USD (`$84,200`), EUR (`€32,450`), and GBP (`£14,800`).
- 📈 **Official European Central Bank (ECB) Feed**: Automatically syncs and indexes historical daily exchange rates for 32 international currency pairs.
- 🔍 **Rust Fuzzy Reconciliation Engine**: Pairs bank statement lines against uploaded invoices by fuzzy vendor name matching and date-adjusted currency conversion.
- 📉 **Automated Realized FX Gain/Loss Math**: Instantly calculates foreign exchange gains or losses between invoice creation date and bank settlement date.
- 📖 **Balanced Double-Entry Journal Deck**: Previews debit/credit distributions to expense, bank, and FX gain/loss GL accounts.
- 📊 **3-Format Accounting Exporters**: 1-click export to QuickBooks Multi-Currency Journal CSV, Xero Journal CSV, and Reconciliation Audit JSON.
- 📦 **100% Offline Standalone Windows Executable**: Zero external cloud dependency with local SQLite storage.

---

## 🏗️ Architecture & Pipeline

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

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `bank_accounts` | Account definitions, banks, and base currency flags | Primary Key |
| `daily_fx_rates` | ECB reference exchange rates by date and currency pair | Composite `(rate_date, from_currency, to_currency)` |
| `bank_transactions` | Ingested bank lines, original amounts, and base USD values | `idx_bt_status`, `idx_bt_account` |
| `receipts` | Invoices and receipts metadata | Primary Key |
| `reconciled_entries` | Linked pairs with settlement and invoice rates and FX variance | Unique constraints |

---

## 📦 Dual-Distribution Directory Structure

```
apps/25-multicurrency-expense-reconciler/dist/
├── desktop/
│   └── 25-multicurrency-expense-reconciler.exe     # Standalone Offline Windows Binary
└── web/
    ├── index.html                                 # Production SPA entrypoint
    ├── profile.png                                # Developer Avatar Asset
    └── assets/                                    # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
