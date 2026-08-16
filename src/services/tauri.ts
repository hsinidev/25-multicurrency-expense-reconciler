import { 
  BankTransaction, 
  ReceiptMatch 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_TRANSACTIONS: BankTransaction[] = [
  {
    id: 'tx_chase_8819',
    account_name: 'Chase Corporate USD',
    transaction_date: '2026-08-14',
    description: 'GITHUB INC SAN FRANCISCO CA',
    amount_original: 420.00,
    currency_original: 'USD',
    amount_base_usd: 420.00,
    reconciled_status: 'matched',
  },
  {
    id: 'tx_revolut_3310',
    account_name: 'Revolut Business EUR',
    transaction_date: '2026-08-12',
    description: 'HETZNER ONLINE GMBH GUNZENHAUSEN',
    amount_original: 245.50,
    currency_original: 'EUR',
    amount_base_usd: 268.63,
    reconciled_status: 'unmatched',
  },
  {
    id: 'tx_wise_9912',
    account_name: 'Wise Multi-Currency GBP',
    transaction_date: '2026-08-10',
    description: 'CANVA PTY LTD SURRY HILLS',
    amount_original: 89.00,
    currency_original: 'GBP',
    amount_base_usd: 114.28,
    reconciled_status: 'unmatched',
  },
  {
    id: 'tx_revolut_3311',
    account_name: 'Revolut Business EUR',
    transaction_date: '2026-08-08',
    description: 'SCALEWAY SAS PARIS',
    amount_original: 520.00,
    currency_original: 'EUR',
    amount_base_usd: 568.98,
    reconciled_status: 'matched',
  }
];

export const INITIAL_RECEIPT_MATCH: ReceiptMatch = {
  receipt_id: 'rcpt_hetzner_aug26',
  vendor_name: 'Hetzner Online GmbH',
  receipt_date: '2026-08-01',
  amount: 245.50,
  currency: 'EUR',
  invoice_fx_rate: 1.0820,
  settlement_fx_rate: 1.0942,
  realized_fx_gain_loss: -2.99,
  confidence_score: 98,
};

export async function fetchBankTransactions(): Promise<BankTransaction[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<BankTransaction[]>('fetch_bank_transactions');
    } catch (e) {
      console.warn('Tauri IPC fetch_bank_transactions fallback:', e);
    }
  }
  return INITIAL_TRANSACTIONS;
}

export async function getReceiptMatch(transactionId: string): Promise<ReceiptMatch> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ReceiptMatch>('get_receipt_match', { transactionId });
    } catch (e) {
      console.warn('Tauri IPC get_receipt_match fallback:', e);
    }
  }
  return INITIAL_RECEIPT_MATCH;
}
