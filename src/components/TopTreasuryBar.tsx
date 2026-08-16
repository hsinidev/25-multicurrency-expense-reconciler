import React from 'react';
import { 
  Landmark, 
  TrendingUp, 
  RefreshCw, 
  CheckCircle2, 
  Settings 
} from 'lucide-react';

interface TopTreasuryBarProps {
  reconciledPercent: number;
  unmatchedCount: number;
  onSyncFxRates: () => void;
  onOpenAISettings: () => void;
}

export const TopTreasuryBar: React.FC<TopTreasuryBarProps> = ({
  reconciledPercent,
  unmatchedCount,
  onSyncFxRates,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#110e0a] border-b border-[#2a2218] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Studio Title */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#080604] border border-[#d97706] flex items-center justify-center shadow-lg shadow-amber-500/10">
          <Landmark className="w-5 h-5 text-[#d97706]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-[#fffbeb] tracking-wide uppercase font-mono">
              Forex Gold
            </h1>
            <span className="text-[10px] bg-[#1a1610] text-[#fbbf24] border border-[#d97706]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              FX-25
            </span>
          </div>
          <p className="text-[11px] text-[#a8a29e] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Multi-Currency Accounting & ECB FX Gain/Loss Reconciler</span>
          </p>
        </div>
      </div>

      {/* Live ECB FX Rates & Balances */}
      <div className="hidden lg:flex items-center space-x-4">
        {/* Treasury Currencies */}
        <div className="flex items-center space-x-3 bg-[#080604] px-3 py-1.5 rounded-lg border border-[#2a2218] text-xs font-mono">
          <span className="text-[#a8a29e]">Treasury:</span>
          <span className="text-white font-bold">$84.2k USD</span>
          <span className="text-[#fbbf24] font-bold">€32.4k EUR</span>
          <span className="text-[#10b981] font-bold">£14.8k GBP</span>
        </div>

        {/* Live ECB Rates */}
        <div className="flex items-center space-x-3 bg-[#080604] px-3 py-1.5 rounded-lg border border-[#2a2218] text-xs font-mono">
          <TrendingUp className="w-4 h-4 text-[#fbbf24]" />
          <div className="flex items-center space-x-2 text-[11px]">
            <span>EUR/USD <strong className="text-white">1.0942</strong></span>
            <span className="text-[#2a2218]">|</span>
            <span>GBP/USD <strong className="text-white">1.2840</strong></span>
          </div>
        </div>

        {/* Reconciled Progress */}
        <div className="flex items-center space-x-2 bg-[#080604] px-3 py-1.5 rounded-lg border border-[#10b981]/40">
          <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#a8a29e] uppercase font-mono font-bold">Reconciled</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">
              {reconciledPercent}% ({unmatchedCount} Unmatched)
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onSyncFxRates}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#1a1610] hover:bg-[#2a2218] text-[#fbbf24] border border-[#d97706]/40 transition shadow-sm"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Sync ECB Rates</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#1a1610] hover:bg-[#2a2218] text-[#a8a29e] hover:text-white border border-[#2a2218] rounded-lg transition shadow-sm"
          title="Configure AI Reconciler"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
