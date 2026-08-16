import { useState, useEffect } from 'react';
import { TopTreasuryBar } from './components/TopTreasuryBar';
import { LeftBankFeed } from './components/LeftBankFeed';
import { CenterMatcherStudio } from './components/CenterMatcherStudio';
import { RightJournalDrawer } from './components/RightJournalDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';
import { BankTransaction, ReceiptMatch } from './types/ipc';
import { 
  fetchBankTransactions, 
  getReceiptMatch, 
  INITIAL_TRANSACTIONS, 
  INITIAL_RECEIPT_MATCH 
} from './services/tauri';

export function App() {
  const [transactions, setTransactions] = useState<BankTransaction[]>(INITIAL_TRANSACTIONS);
  const [selectedTxId, setSelectedTxId] = useState<string>(INITIAL_TRANSACTIONS[1].id);
  const [match, setMatch] = useState<ReceiptMatch>(INITIAL_RECEIPT_MATCH);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchBankTransactions().then((txs) => {
      if (txs && txs.length > 0) {
        setTransactions(txs);
      }
    });
  }, []);

  const selectedTransaction = transactions.find((t) => t.id === selectedTxId) || transactions[0];

  const handleSelectTransaction = async (tx: BankTransaction) => {
    setSelectedTxId(tx.id);
    const m = await getReceiptMatch(tx.id);
    setMatch(m);
  };

  const handleApproveMatch = (txId: string) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txId ? { ...t, reconciled_status: 'matched' } : t
      )
    );
  };

  const handleRejectMatch = (txId: string) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txId ? { ...t, reconciled_status: 'unmatched' } : t
      )
    );
  };

  const unmatchedCount = transactions.filter((t) => t.reconciled_status === 'unmatched').length;
  const reconciledPercent = Math.round(
    ((transactions.length - unmatchedCount) / transactions.length) * 100
  );

  return (
    <div className="h-screen w-screen flex flex-col bg-[#080604] text-[#fffbeb] overflow-hidden select-none">
      {/* Top Treasury Bar */}
      <TopTreasuryBar
        reconciledPercent={reconciledPercent}
        unmatchedCount={unmatchedCount}
        onSyncFxRates={() => alert('Synced latest ECB foreign exchange reference rates for 32 currency pairs.')}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Bank Feed */}
        <LeftBankFeed
          transactions={transactions}
          selectedTransactionId={selectedTxId}
          onSelectTransaction={handleSelectTransaction}
        />

        {/* Center Matcher Studio */}
        <CenterMatcherStudio
          transaction={selectedTransaction}
          match={match}
          onApproveMatch={handleApproveMatch}
          onRejectMatch={handleRejectMatch}
        />

        {/* Right Journal & Exporters */}
        <RightJournalDrawer />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
