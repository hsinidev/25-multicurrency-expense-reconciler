import React, { useState } from 'react';
import { 
  CreditCard, 
  Layers 
} from 'lucide-react';
import { BankTransaction } from '../types/ipc';

interface LeftBankFeedProps {
  transactions: BankTransaction[];
  selectedTransactionId: string;
  onSelectTransaction: (tx: BankTransaction) => void;
}

export const LeftBankFeed: React.FC<LeftBankFeedProps> = ({
  transactions,
  selectedTransactionId,
  onSelectTransaction,
}) => {
  const [filterAccount, setFilterAccount] = useState<string>('all');

  const filteredTransactions = transactions.filter((t) => {
    if (filterAccount === 'all') return true;
    return t.account_name.toLowerCase().includes(filterAccount.toLowerCase());
  });

  return (
    <aside className="w-96 bg-[#110e0a] border-r border-[#2a2218] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Filter */}
      <div className="p-3 border-b border-[#2a2218] bg-[#080604] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#d97706]" />
            <span>Bank Feeds</span>
          </div>
          <span className="text-[10px] bg-[#1a1610] text-[#fbbf24] border border-[#d97706]/40 px-1.5 py-0.5 rounded font-mono font-bold">
            {filteredTransactions.length} Transactions
          </span>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-1 bg-[#110e0a] p-1 rounded-lg border border-[#2a2218] text-[10px] font-mono">
          {(['all', 'chase', 'revolut', 'wise'] as const).map((acc) => (
            <button
              key={acc}
              onClick={() => setFilterAccount(acc)}
              className={`py-1 text-center rounded capitalize transition font-bold ${
                filterAccount === acc
                  ? 'bg-[#d97706] text-[#080604]'
                  : 'text-[#a8a29e] hover:text-white'
              }`}
            >
              {acc}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2 text-xs">
        {filteredTransactions.map((tx) => {
          const isSelected = selectedTransactionId === tx.id;

          return (
            <div
              key={tx.id}
              onClick={() => onSelectTransaction(tx)}
              className={`p-3 rounded-lg border cursor-pointer transition space-y-1.5 ${
                isSelected
                  ? 'bg-[#1a1610] border-[#fbbf24] shadow-lg shadow-amber-500/10'
                  : 'bg-[#080604] border-[#2a2218] hover:border-[#d97706]/40'
              }`}
            >
              {/* Account and Status */}
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#a8a29e] flex items-center space-x-1 truncate max-w-[190px]">
                  <CreditCard className="w-3 h-3 text-[#d97706]" />
                  <span>{tx.account_name}</span>
                </span>

                <span
                  className={`px-1.5 py-0.5 rounded font-bold uppercase ${
                    tx.reconciled_status === 'matched'
                      ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40'
                      : 'bg-[#f43f5e]/20 text-[#f43f5e] border border-[#f43f5e]/40'
                  }`}
                >
                  {tx.reconciled_status}
                </span>
              </div>

              {/* Description & Date */}
              <div>
                <div className="text-xs font-bold text-[#fffbeb] truncate">
                  {tx.description}
                </div>
                <div className="text-[10px] text-[#a8a29e] font-mono">
                  Settled: {tx.transaction_date}
                </div>
              </div>

              {/* Amounts in Original & Base USD */}
              <div className="flex items-center justify-between text-[11px] font-mono pt-1 border-t border-[#2a2218]/60">
                <span className="text-[#fbbf24] font-bold">
                  {tx.currency_original} {tx.amount_original.toFixed(2)}
                </span>
                <span className="text-[#a8a29e]">
                  ≈ ${tx.amount_base_usd.toFixed(2)} USD
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
