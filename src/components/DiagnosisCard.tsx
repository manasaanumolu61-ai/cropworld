import React from 'react';
import { Language, DiagnosisResult } from '../types';
import { translations } from '../data/translations';
import { Activity, CheckCircle2, AlertTriangle, ShieldCheck, Volume2, HelpCircle } from 'lucide-react';

interface DiagnosisCardProps {
  language: Language;
  diagnosis: DiagnosisResult;
  onReadAloud: () => void;
  isPlayingAudio: boolean;
}

export const DiagnosisCard: React.FC<DiagnosisCardProps> = ({
  language,
  diagnosis,
  onReadAloud,
  isPlayingAudio
}) => {
  const t = translations[language];

  return (
    <div className="card-polish p-5 sm:p-6 border-l-4 border-l-orange-400">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-green-soft text-green-primary flex items-center justify-center font-bold text-sm">
            5
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-primary" />
              {t.aiDiagnosisTitle}
            </h2>
            <p className="text-xs text-gray-500">AI Pathology classification for {diagnosis.cropName}</p>
          </div>
        </div>

        {/* Listen Voice Button */}
        <button
          type="button"
          onClick={onReadAloud}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
            isPlayingAudio
              ? 'bg-amber-500 text-amber-950 animate-pulse'
              : 'bg-green-soft hover:bg-emerald-100 text-green-primary border border-emerald-200/80'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{isPlayingAudio ? t.stopAudio : t.listenAudio}</span>
        </button>
      </div>

      {/* Disease Banner & Confidence */}
      <div className={`p-4 rounded-xl border mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        diagnosis.isHealthy
          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
          : 'bg-orange-50 border-orange-100 text-orange-900'
      }`}>
        <div className="flex items-start space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
            diagnosis.isHealthy ? 'bg-emerald-600 text-white' : 'bg-orange-500 text-white'
          }`}>
            {diagnosis.isHealthy ? <ShieldCheck className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
              {t.diseaseIdentified}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800">
              {diagnosis.diseaseName}
            </h3>
            <p className="text-xs text-gray-600 mt-0.5">
              Crop: <span className="font-semibold text-green-primary">{diagnosis.cropName}</span>
            </p>
          </div>
        </div>

        {/* Confidence Percentage Badge */}
        <div className="flex items-center sm:flex-col items-end shrink-0">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2 sm:mr-0">{t.confidence}</span>
          <div className="text-2xl sm:text-3xl font-bold text-green-primary">
            {diagnosis.confidence}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Symptoms */}
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-primary" />
            {t.symptoms}
          </h4>
          <ul className="text-sm space-y-1.5 text-gray-600">
            {diagnosis.symptoms.map((symptom, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-primary">•</span>
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Possible Causes */}
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-orange-400" />
            {t.possibleCauses}
          </h4>
          <ul className="text-sm space-y-1.5 text-gray-600">
            {diagnosis.possibleCauses.map((cause, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-orange-400">•</span>
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
