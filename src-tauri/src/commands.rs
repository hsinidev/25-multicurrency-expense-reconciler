use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_bank_transactions(
    db: State<'_, DatabaseState>,
) -> Result<Vec<Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_bank_transactions(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_receipt_match(
    transaction_id: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_receipt_match(&conn, &transaction_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn reconcile_match(
    transaction_id: String,
    receipt_id: String,
    settlement_rate: f64,
    invoice_rate: f64,
    realized_gain_loss: f64,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    conn.execute(
        "UPDATE bank_transactions SET reconciled_status = 'matched' WHERE id = ?1",
        rusqlite::params![transaction_id],
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT OR REPLACE INTO reconciled_entries (id, transaction_id, receipt_id, settlement_fx_rate, invoice_fx_rate, realized_fx_gain_loss) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        rusqlite::params![
            uuid::Uuid::new_v4().to_string(),
            transaction_id,
            receipt_id,
            settlement_rate,
            invoice_rate,
            realized_gain_loss
        ],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}
