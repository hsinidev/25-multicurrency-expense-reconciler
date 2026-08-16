use rusqlite::{params, Connection, Result};

pub fn seed_initial_treasury(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM bank_accounts", [], |row| row.get(0))?;
    if count == 0 {
        conn.execute(
            "INSERT INTO bank_accounts (id, account_name, bank_name, base_currency, account_number_mask) VALUES (?1, ?2, ?3, ?4, ?5)",
            params!["acc_chase", "Chase Corporate USD", "JPMorgan Chase", "USD", "****4821"],
        )?;
        conn.execute(
            "INSERT INTO bank_accounts (id, account_name, bank_name, base_currency, account_number_mask) VALUES (?1, ?2, ?3, ?4, ?5)",
            params!["acc_revolut", "Revolut Business EUR", "Revolut Bank UAB", "EUR", "****9102"],
        )?;
        conn.execute(
            "INSERT INTO bank_accounts (id, account_name, bank_name, base_currency, account_number_mask) VALUES (?1, ?2, ?3, ?4, ?5)",
            params!["acc_wise", "Wise Multi-Currency GBP", "Wise Payments Ltd", "GBP", "****1145"],
        )?;

        conn.execute(
            "INSERT INTO bank_transactions (id, account_id, transaction_date, description, amount_original, currency_original, amount_base_usd, reconciled_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
            params![
                "tx_chase_8819",
                "acc_chase",
                "2026-08-14",
                "GITHUB INC SAN FRANCISCO CA",
                420.00,
                "USD",
                420.00,
                "matched"
            ],
        )?;

        conn.execute(
            "INSERT INTO bank_transactions (id, account_id, transaction_date, description, amount_original, currency_original, amount_base_usd, reconciled_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
            params![
                "tx_revolut_3310",
                "acc_revolut",
                "2026-08-12",
                "HETZNER ONLINE GMBH GUNZENHAUSEN",
                245.50,
                "EUR",
                268.63,
                "unmatched"
            ],
        )?;

        conn.execute(
            "INSERT INTO bank_transactions (id, account_id, transaction_date, description, amount_original, currency_original, amount_base_usd, reconciled_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
            params![
                "tx_wise_9912",
                "acc_wise",
                "2026-08-10",
                "CANVA PTY LTD SURRY HILLS",
                89.00,
                "GBP",
                114.28,
                "unmatched"
            ],
        )?;

        conn.execute(
            "INSERT INTO receipts (id, vendor_name, receipt_date, amount, currency, file_path, is_matched) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
            params![
                "rcpt_hetzner_aug26",
                "Hetzner Online GmbH",
                "2026-08-01",
                245.50,
                "EUR",
                "C:/Receipts/2026/Hetzner_Invoice_Aug2026.pdf",
                0
            ],
        )?;
    }

    Ok(())
}
