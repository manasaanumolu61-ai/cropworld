import React from 'react';
import { Language, DiagnosisResult } from '../types';
import { translations } from '../data/translations';
import { Stethoscope, Leaf, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

interface TreatmentCardProps {
  language: Language;
  treatment: DiagnosisResult['treatment'];
}

export const TreatmentCard: React.FC<TreatmentCardProps> = ({ language, treatment }) => {
  const t = translations[language];

  return (
    <div className="card-polish p-5 sm:p-6">
      <div className="flex items-center space-x-2.5 mb-4 pb-3 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-green-soft text-green-primary flex items-center justify-center font-bold text-sm">
          6
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-green-primary" />
            {t.treatmentTitle}
          </h2>
          <p className="text-xs text-gray-500">Actionable steps, dosage, organic remedies & field safety</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-5">
        {/* Recommended Spray Treatment */}
        <div className="flex-1 md:border-r border-gray-100 md:pr-6">
          <h3 className="font-bold text-green-primary mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-green-primary" />
            {t.recommendedTreatment}
          </h3>
          <ul className="space-y-2 text-sm text-gray-600 mb-4">
            {treatment.recommended.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-red-50 p-3 rounded-lg border border-red-100">
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider block mb-1">
              ⚠️ {t.safetyWarning}
            </span>
            <p className="text-[11px] text-red-700">
              {treatment.safetyNote}
            </p>
          </div>
        </div>

        {/* Organic Alternatives & Prevention */}
        <div className="flex-1">
          <h3 className="font-bold text-green-primary mb-2 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-green-primary" />
            {t.organicAlternatives}
          </h3>
          <ul className="space-y-2 text-sm text-gray-600 mb-4">
            {treatment.organicOptions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            {t.preventionSteps}
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            {treatment.prevention.map((prev, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>{prev}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
