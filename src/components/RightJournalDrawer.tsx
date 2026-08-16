import React, { useState } from 'react';
import { 
  BookOpen, 
  Download, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';

export const RightJournalDrawer: React.FC = () => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExport = (target: 'quickbooks' | 'xero' | 'json') => {
    const filename = `journal_entry_${target}_${Date.now()}.${target === 'json' ? 'json' : 'csv'}`;
    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#110e0a] border-l border-[#2a2218] flex flex-col h-[calc(100vh-4rem-2.5rem)] p-4 space-y-4 overflow-y-auto select-none">
      {/* Header */}
      <div className="flex items-center space-x-2 pb-3 border-b border-[#2a2218]">
        <BookOpen className="w-4 h-4 text-[#fbbf24]" />
        <h2 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
          Double-Entry Journal Deck
        </h2>
      </div>

      {/* Double Entry Table Preview */}
      <div className="space-y-3 flex-1 overflow-y-auto font-mono text-xs">
        <div className="text-[10px] text-[#a8a29e] uppercase font-bold">
          Pending Post: Entry #JE-2026-881
        </div>

        <div className="bg-[#080604] p-3 rounded-lg border border-[#2a2218] space-y-2 text-[10px]">
          <div className="flex justify-between border-b border-[#2a2218] pb-1 text-[#a8a29e] font-bold">
            <span>Account</span>
            <span>Debit / Credit</span>
          </div>

          <div className="flex justify-between text-white">
            <span className="truncate max-w-[150px]">6120 Hosting Expense</span>
            <span className="text-[#10b981]">DR $265.64</span>
          </div>

          <div className="flex justify-between text-white">
            <span className="truncate max-w-[150px]">8010 Realized FX Loss</span>
            <span className="text-[#10b981]">DR $2.99</span>
          </div>

          <div className="flex justify-between text-white pt-1 border-t border-[#2a2218]/50">
            <span className="truncate max-w-[150px]">1020 Revolut EUR</span>
            <span className="text-[#fbbf24]">CR $268.63</span>
          </div>
        </div>

        <div className="bg-[#080604] p-2.5 rounded-lg border border-[#2a2218] text-[10px] text-[#a8a29e] leading-relaxed">
          Balanced: <strong className="text-[#10b981]">Total DR $268.63 = Total CR $268.63</strong>. FX rate timestamped to official European Central Bank reference feed.
        </div>
      </div>

      {/* Exporters */}
      <div className="space-y-2 pt-2 border-t border-[#2a2218]">
        <label className="text-[10px] font-mono text-[#a8a29e] uppercase font-bold flex items-center justify-between">
          <span>Accounting Exporters:</span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#10b981]" />
        </label>

        <button
          onClick={() => handleExport('quickbooks')}
          className="w-full bg-[#1a1610] hover:bg-[#2a2218] text-[#fbbf24] border border-[#d97706]/40 py-2 rounded-lg font-mono text-xs transition flex items-center justify-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>QuickBooks Multi-Currency CSV</span>
        </button>

        <button
          onClick={() => handleExport('xero')}
          className="w-full bg-[#1a1610] hover:bg-[#2a2218] text-[#10b981] border border-[#10b981]/40 py-2 rounded-lg font-mono text-xs transition flex items-center justify-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Xero Journal Import CSV</span>
        </button>
      </div>

      {exportNotice && (
        <div className="text-[11px] text-[#10b981] font-mono flex items-center space-x-1 pt-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" />
          <span>{exportNotice}</span>
        </div>
      )}
    </aside>
  );
};
