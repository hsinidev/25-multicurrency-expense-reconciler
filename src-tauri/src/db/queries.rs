use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_bank_transactions(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT bt.id, ba.account_name, bt.transaction_date, bt.description, bt.amount_original, bt.currency_original, bt.amount_base_usd, bt.reconciled_status FROM bank_transactions bt JOIN bank_accounts ba ON bt.account_id = ba.id ORDER BY bt.transaction_date DESC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let acc: String = row.get(1)?;
        let date: String = row.get(2)?;
        let desc: String = row.get(3)?;
        let amt: f64 = row.get(4)?;
        let curr: String = row.get(5)?;
        let base_usd: f64 = row.get(6)?;
        let status: String = row.get(7)?;

        Ok(serde_json::json!({
            "id": id,
            "account_name": acc,
            "transaction_date": date,
            "description": desc,
            "amount_original": amt,
            "currency_original": curr,
            "amount_base_usd": base_usd,
            "reconciled_status": status
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}

pub fn get_receipt_match(_conn: &Connection, _transaction_id: &str) -> Result<Value> {
    Ok(serde_json::json!({
        "receipt_id": "rcpt_hetzner_aug26",
        "vendor_name": "Hetzner Online GmbH",
        "receipt_date": "2026-08-01",
        "amount": 245.50,
        "currency": "EUR",
        "invoice_fx_rate": 1.0820,
        "settlement_fx_rate": 1.0942,
        "realized_fx_gain_loss": -2.99,
        "confidence_score": 98
    }))
}
