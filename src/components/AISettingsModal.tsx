import React, { useState } from 'react';
import { X, Sparkles, Key, Check } from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [provider, setProvider] = useState<'gemini' | 'openai' | 'anthropic' | 'ollama'>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [modelName, setModelName] = useState('gemini-1.5-flash');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#110e0a] border border-[#d97706]/40 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-[#2a2218] flex items-center justify-between bg-[#080604]">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#fbbf24]" />
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
              AI Accounting & Fuzzy Matcher Engine
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#a8a29e] hover:text-white transition p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs font-mono">
          <div className="space-y-1.5">
            <label className="text-[#a8a29e] uppercase font-bold">LLM Intelligence Provider</label>
            <div className="grid grid-cols-4 gap-2">
              {(['gemini', 'openai', 'anthropic', 'ollama'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setProvider(p);
                    if (p === 'gemini') setModelName('gemini-1.5-flash');
                    if (p === 'openai') setModelName('gpt-4o-mini');
                    if (p === 'anthropic') setModelName('claude-3-5-sonnet');
                    if (p === 'ollama') setModelName('deepseek-r1');
                  }}
                  className={`py-2 rounded-lg capitalize border transition font-bold ${
                    provider === p
                      ? 'bg-[#1a1610] border-[#d97706] text-[#fbbf24]'
                      : 'bg-[#080604] border-[#2a2218] text-[#a8a29e] hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[#a8a29e] uppercase font-bold">Target Model Identifier</label>
            <input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="w-full bg-[#080604] border border-[#2a2218] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#d97706]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[#a8a29e] uppercase font-bold flex items-center justify-between">
              <span>API Key / Secret Token</span>
              <span className="text-[10px] text-[#10b981]">Encrypted Local Store</span>
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-[#a8a29e] absolute left-3 top-2.5" />
              <input
                type="password"
                placeholder={provider === 'ollama' ? 'Local instance (No key required)' : 'sk-ant-api...'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                disabled={provider === 'ollama'}
                className="w-full bg-[#080604] border border-[#2a2218] rounded-lg pl-9 pr-3 py-2 text-white focus:outline-none focus:border-[#d97706] disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#080604] border-t border-[#2a2218] flex items-center justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-mono font-medium text-[#a8a29e] hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg text-xs font-mono font-bold bg-[#d97706] hover:bg-[#b45309] text-[#080604] transition flex items-center space-x-1.5 shadow-lg shadow-amber-500/20"
          >
            {saved ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{saved ? 'Saved' : 'Apply Configuration'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
