import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { RefreshCw, MessageSquare, Sparkles, Bot, ScanLine } from 'lucide-react';

interface ScanActionControlBarProps {
  language: Language;
  onScanAgain: () => void;
  onOpenAskAi: () => void;
}

export const ScanActionControlBar: React.FC<ScanActionControlBarProps> = ({
  language,
  onScanAgain,
  onOpenAskAi
}) => {
  const t = translations[language];

  return (
    <div className="card-polish p-4 bg-gradient-to-r from-[#1B3B2B] via-[#244A37] to-[#1B3B2B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md border-emerald-900 my-4">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-500/30">
          <Sparkles className="w-5 h-5 text-amber-300" />
        </div>
        <div>
          <h4 className="font-extrabold text-sm sm:text-base text-white">
            Need Further Clarification or Action?
          </h4>
          <p className="text-xs text-emerald-100/90">
            Ask our AI voice assistant questions in Telugu, Hindi or English, or perform a new scan.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Scan Again Button */}
        <button
          type="button"
          onClick={onScanAgain}
          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-emerald-300" />
          <span>{t.scanAgain || "Scan Another Crop / Soil"}</span>
        </button>

        {/* Ask AI Button */}
        <button
          type="button"
          onClick={onOpenAskAi}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
        >
          <Bot className="w-4 h-4 text-amber-950" />
          <span>{t.askAiAssistant || "Ask AI Crop Assistant"}</span>
        </button>
      </div>
    </div>
  );
};
