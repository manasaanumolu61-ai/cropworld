import React from 'react';
import { Language, DiagnosisResult } from '../types';
import { translations } from '../data/translations';
import { Sun, Clock, CheckCircle2, AlertOctagon, CloudRain, Wind } from 'lucide-react';

interface ClimateSmartActionCardProps {
  language: Language;
  climateAction: DiagnosisResult['climateAction'];
  rainProbability: number;
}

export const ClimateSmartActionCard: React.FC<ClimateSmartActionCardProps> = ({
  language,
  climateAction,
  rainProbability
}) => {
  const t = translations[language];
  const isActNow = climateAction.verdict === 'ACT NOW';

  return (
    <div className="card-polish p-5 flex flex-col h-full">
      <div className="mb-4 text-center">
        <div className={`status-badge mb-2 inline-block ${
          isActNow
            ? 'bg-green-100 text-green-700'
            : 'bg-amber-100 text-amber-800'
        }`}>
          Climate Status: {isActNow ? 'Optimal' : 'Caution'}
        </div>
        <h3 className="text-lg font-bold text-gray-800">{t.climateActionTitle}</h3>
      </div>

      <div className={`p-6 rounded-xl text-center flex flex-col items-center justify-center flex-1 shadow-sm ${
        isActNow
          ? 'bg-green-primary text-white'
          : 'bg-amber-700 text-white'
      }`}>
        <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Recommendation</div>
        <div className="text-3xl sm:text-4xl font-black mb-2">{isActNow ? t.actNow : t.wait}</div>
        <p className="text-xs opacity-90 leading-relaxed max-w-xs">{climateAction.reasoning}</p>

        <div className="mt-6 w-full pt-4 border-t border-white/20 flex justify-between items-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">{t.bestTreatmentWindow}</span>
          <span className="text-sm font-bold">{climateAction.bestWindow}</span>
        </div>
      </div>
    </div>
  );
};
