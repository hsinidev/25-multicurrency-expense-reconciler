pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS bank_accounts (
    id TEXT PRIMARY KEY,
    account_name TEXT NOT NULL,
    bank_name TEXT NOT NULL,
    base_currency TEXT DEFAULT 'USD',
    account_number_mask TEXT NOT NULL,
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
    id TEXT PRIMARY KEY,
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
    id TEXT PRIMARY KEY,
    vendor_name TEXT NOT NULL,
    receipt_date DATE NOT NULL,
    amount REAL NOT NULL,
    currency TEXT NOT NULL,
    file_path TEXT NOT NULL,
    is_matched INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS reconciled_entries (
    id TEXT PRIMARY KEY,
    transaction_id TEXT NOT NULL UNIQUE REFERENCES bank_transactions(id) ON DELETE CASCADE,
    receipt_id TEXT NOT NULL UNIQUE REFERENCES receipts(id) ON DELETE CASCADE,
    settlement_fx_rate REAL NOT NULL,
    invoice_fx_rate REAL NOT NULL,
    realized_fx_gain_loss REAL DEFAULT 0.0,
    matched_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_bt_account ON bank_transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_bt_status ON bank_transactions(reconciled_status);
"#;
