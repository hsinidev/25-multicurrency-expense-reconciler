import React, { useState } from 'react';
import { 
  Check, 
  CheckCircle, 
  XCircle, 
  ArrowRightLeft, 
  TrendingDown, 
  Receipt, 
  Landmark 
} from 'lucide-react';
import { BankTransaction, ReceiptMatch } from '../types/ipc';

interface CenterMatcherStudioProps {
  transaction: BankTransaction;
  match: ReceiptMatch;
  onApproveMatch: (txId: string) => void;
  onRejectMatch: (txId: string) => void;
}

export const CenterMatcherStudio: React.FC<CenterMatcherStudioProps> = ({
  transaction,
  match,
  onApproveMatch,
  onRejectMatch,
}) => {
  const [notice, setNotice] = useState<string | null>(null);

  const handleApprove = () => {
    onApproveMatch(transaction.id);
    setNotice(`Reconciliation confirmed for ${transaction.id}`);
    setTimeout(() => setNotice(null), 3000);
  };

  const handleReject = () => {
    onRejectMatch(transaction.id);
    setNotice(`Unlinked match for ${transaction.id}`);
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#080604] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#2a2218] select-none">
      {/* Top Toolbar */}
      <div className="p-3 border-b border-[#2a2218] bg-[#110e0a] flex items-center justify-between font-mono text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-[#a8a29e] uppercase font-bold">Fuzzy Match Candidate:</span>
          <span className="text-white font-bold">{transaction.id}</span>
          <span className="bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40 px-1.5 py-0.5 rounded font-bold">
            {match.confidence_score}% Confidence
          </span>
        </div>

        <div className="text-[#fbbf24] font-bold">
          ECB Daily Rate Synced
        </div>
      </div>

      {/* Side-by-Side Match Matrix */}
      <div className="flex-1 p-6 overflow-y-auto space-y-5 font-mono text-xs">
        <div className="grid grid-cols-2 gap-4">
          {/* Left Column: Bank Statement Side */}
          <div className="bg-[#110e0a] p-4 rounded-xl border border-[#2a2218] space-y-3 shadow-lg">
            <div className="flex items-center space-x-2 text-[#d97706] pb-2 border-b border-[#2a2218]">
              <Landmark className="w-4 h-4" />
              <h3 className="font-bold uppercase text-[11px]">Bank Statement Record</h3>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between text-[#a8a29e]">
                <span>Bank Account:</span>
                <span className="text-white">{transaction.account_name}</span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Settlement Date:</span>
                <span className="text-white">{transaction.transaction_date}</span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Settlement Amount:</span>
                <span className="text-[#fbbf24] font-bold">
                  {transaction.currency_original} {transaction.amount_original.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Settlement FX Rate:</span>
                <span className="text-white">1 {transaction.currency_original} = {match.settlement_fx_rate} USD</span>
              </div>
            </div>
          </div>

          {/* Right Column: Matched Invoice / Receipt */}
          <div className="bg-[#110e0a] p-4 rounded-xl border border-[#2a2218] space-y-3 shadow-lg">
            <div className="flex items-center space-x-2 text-[#fbbf24] pb-2 border-b border-[#2a2218]">
              <Receipt className="w-4 h-4" />
              <h3 className="font-bold uppercase text-[11px]">Uploaded Receipt / Invoice</h3>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between text-[#a8a29e]">
                <span>Vendor:</span>
                <span className="text-white">{match.vendor_name}</span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Invoice Date:</span>
                <span className="text-white">{match.receipt_date}</span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Invoice Amount:</span>
                <span className="text-[#fbbf24] font-bold">
                  {match.currency} {match.amount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#a8a29e]">
                <span>Invoice FX Rate:</span>
                <span className="text-white">1 {match.currency} = {match.invoice_fx_rate} USD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Realized FX Gain/Loss Summary Card */}
        <div className="bg-[#1a1610] p-5 rounded-xl border border-[#d97706]/40 space-y-3 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ArrowRightLeft className="w-4 h-4 text-[#d97706]" />
              <h4 className="font-bold uppercase text-xs text-white">
                Realized Foreign Exchange Gain / Loss Calculation
              </h4>
            </div>

            <div className="flex items-center space-x-1.5 text-[#f43f5e] font-bold">
              <TrendingDown className="w-4 h-4" />
              <span>{match.realized_fx_gain_loss.toFixed(2)} USD (Realized Loss)</span>
            </div>
          </div>

          <p className="text-[11px] text-[#a8a29e] leading-relaxed">
            The exchange rate shifted between invoice date ({match.invoice_fx_rate}) and bank settlement date ({match.settlement_fx_rate}). An FX loss of <strong className="text-[#f43f5e]">${Math.abs(match.realized_fx_gain_loss).toFixed(2)} USD</strong> will automatically be credited to <em>Realized Foreign Exchange Gain/Loss (Account #8010)</em> upon reconciliation approval.
          </p>
        </div>
      </div>

      {/* Action Deck */}
      <div className="p-3 bg-[#110e0a] border-t border-[#2a2218] flex items-center justify-between select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleApprove}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg font-mono font-bold text-xs bg-[#10b981] hover:bg-[#059669] text-[#080604] shadow-lg shadow-emerald-500/20 transition"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Approve & Post FX Journal Entry</span>
          </button>

          <button
            onClick={handleReject}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg font-mono font-medium text-xs bg-[#1a1610] hover:bg-[#2a2218] text-[#f43f5e] border border-[#f43f5e]/40 transition"
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>Unlink Match</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="bg-[#fbbf24] text-[#080604] font-mono font-bold text-center text-xs py-1 flex items-center justify-center space-x-1">
          <Check className="w-3.5 h-3.5" />
          <span>{notice}</span>
        </div>
      )}
    </main>
  );
};
