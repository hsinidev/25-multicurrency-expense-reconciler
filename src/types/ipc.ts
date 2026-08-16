export interface BankTransaction {
  id: string;
  account_name: string;
  transaction_date: string;
  description: string;
  amount_original: number;
  currency_original: string;
  amount_base_usd: number;
  reconciled_status: 'unmatched' | 'matched' | 'ignored';
}

export interface ReceiptMatch {
  receipt_id: string;
  vendor_name: string;
  receipt_date: string;
  amount: number;
  currency: string;
  invoice_fx_rate: number;
  settlement_fx_rate: number;
  realized_fx_gain_loss: number;
  confidence_score: number;
}
