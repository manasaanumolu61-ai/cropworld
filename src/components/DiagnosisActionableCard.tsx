import React from 'react';
import { Language, DiagnosisResult, SoilAnalysisResult } from '../types';
import { translations } from '../data/translations';
import { Zap, AlertTriangle, ShieldCheck, Droplets, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface DiagnosisActionableCardProps {
  language: Language;
  diagnosis: DiagnosisResult | null;
  soilData: SoilAnalysisResult | null;
}

export const DiagnosisActionableCard: React.FC<DiagnosisActionableCardProps> = ({
  language,
  diagnosis,
  soilData
}) => {
  const t = translations[language];

  if (!diagnosis && !soilData) return null;

  return (
    <div className="card-polish p-5 space-y-4 bg-gradient-to-br from-[#FEFCE8] via-white to-[#F0FDF4] border-amber-300/80 shadow-xs">
      <div className="flex items-center justify-between pb-3 border-b border-amber-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-900 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-amber-800" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-amber-950 flex items-center gap-2">
              <span>{t.diagnosisActionableTitle || "Immediate Field Actions Required"}</span>
            </h3>
            <p className="text-xs text-amber-800 font-medium">
              Priority steps to execute within 24 hours to protect field yield
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-200 text-amber-950 border border-amber-400">
          ⚡ High Priority
        </span>
      </div>

      {diagnosis && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* Actionable 1: Spray Dosage & Chemical */}
          <div className="bg-white p-3.5 rounded-xl border border-amber-200 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
              <Droplets className="w-4 h-4 text-amber-700 shrink-0" />
              <span>1. Recommended Spray & Dosage</span>
            </div>
            <p className="text-xs text-gray-800 font-medium leading-relaxed">
              {diagnosis.treatment.recommended[0] || "Apply recommended fungicide spray early morning."}
            </p>
            <div className="bg-amber-50 p-2 rounded-lg text-[11px] text-amber-900 font-semibold border border-amber-200">
              💧 Dilution: 1.5 - 2g per Liter of clear water
            </div>
          </div>

          {/* Actionable 2: Quarantine & Field Hygiene */}
          <div className="bg-white p-3.5 rounded-xl border border-amber-200 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
              <span>2. Field Containment Protocol</span>
            </div>
            <p className="text-xs text-gray-800 font-medium leading-relaxed">
              Uproot heavily blighted leaves or stalks. Burn or bury infected matter away from field irrigation lines.
            </p>
            <div className="bg-amber-50 p-2 rounded-lg text-[11px] text-amber-900 font-semibold border border-amber-200">
              🚫 Avoid overhead sprinklers to prevent spore splash
            </div>
          </div>

          {/* Actionable 3: Farmer Protection & Gear */}
          <div className="bg-white p-3.5 rounded-xl border border-amber-200 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>3. Farmer Safety Gear</span>
            </div>
            <p className="text-xs text-gray-800 font-medium leading-relaxed">
              {diagnosis.treatment.safetyNote || "Wear N95 protective mask, rubber gloves, and eye goggles during foliar chemical spray."}
            </p>
            <div className="bg-emerald-50 p-2 rounded-lg text-[11px] text-emerald-900 font-semibold border border-emerald-300">
              🌿 Wash hands and face with soap after spraying
            </div>
          </div>
        </div>
      )}

      {soilData && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="bg-white p-3.5 rounded-xl border border-emerald-300 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-950">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Immediate Soil Fertilizer Application</span>
            </div>
            <p className="text-xs text-gray-800 font-medium">
              {soilData.amendments.chemicalOrFertilizer[0] || "Apply balanced NPK chemical fertilizer based on soil deficiency."}
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-emerald-300 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-950">
              <Droplets className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Irrigation Strategy</span>
            </div>
            <p className="text-xs text-gray-800 font-medium">
              {soilData.amendments.irrigationAdvice}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
