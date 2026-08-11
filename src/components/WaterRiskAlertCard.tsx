import React from 'react';
import { Language, WeatherData, DiagnosisResult, SoilAnalysisResult } from '../types';
import { translations } from '../data/translations';
import { CloudRain, AlertOctagon, Droplets, Wind, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface WaterRiskAlertCardProps {
  language: Language;
  weather: WeatherData | null;
  diagnosis?: DiagnosisResult | null;
  soilData?: SoilAnalysisResult | null;
}

export const WaterRiskAlertCard: React.FC<WaterRiskAlertCardProps> = ({
  language,
  weather,
  diagnosis,
  soilData
}) => {
  const t = translations[language];

  const humidity = weather?.humidity ?? 78;
  const rainProb = weather?.rainProbability ?? 40;
  const temp = weather?.temp ?? 28;

  // Calculate Water-logging risk
  const isHighWaterRisk = rainProb >= 60 || (soilData?.moistureLevel?.toLowerCase().includes('high') ?? false);
  const isModerateWaterRisk = rainProb >= 30 && rainProb < 60;

  // Calculate Fungal Spore risk
  const isFungalSporeRisk = humidity >= 75 && temp >= 22 && temp <= 32;

  return (
    <div className="card-polish p-5 space-y-4 bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDF4] border-blue-200/90 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-blue-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 border border-blue-300">
            <CloudRain className="w-5 h-5 text-blue-700" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-blue-950 flex items-center gap-2">
              <span>{t.waterRiskTitle || "Water-Logging & Fungal Spore Risk Alert"}</span>
            </h3>
            <p className="text-xs text-blue-800 font-medium">
              Real-time field moisture analysis & disease outbreak risk predictor
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {isHighWaterRisk ? (
            <span className="px-3 py-1 rounded-full text-xs font-black bg-red-100 text-red-900 border border-red-300 flex items-center gap-1">
              <AlertOctagon className="w-3.5 h-3.5 text-red-700" /> High Water-Logging Risk
            </span>
          ) : isModerateWaterRisk ? (
            <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-amber-700" /> Moderate Moisture Alert
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> Optimal Drainage
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Risk Metric 1: Water-logging Probability */}
        <div className="bg-white p-3.5 rounded-xl border border-blue-200 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">Water-Logging Risk</span>
            <span className={`text-xs font-black ${isHighWaterRisk ? 'text-red-700' : 'text-blue-900'}`}>
              {isHighWaterRisk ? 'HIGH' : isModerateWaterRisk ? 'MODERATE' : 'LOW'}
            </span>
          </div>
          <p className="text-xs text-gray-700 font-medium">
            {isHighWaterRisk
              ? "Heavy rain expected. Inspect field bunds and ensure open drainage channels immediately."
              : "Moisture levels stable. Normal canal or drip irrigation schedule permitted."}
          </p>
        </div>

        {/* Risk Metric 2: Fungal Spore Proliferation */}
        <div className="bg-white p-3.5 rounded-xl border border-blue-200 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">Fungal Spore Risk</span>
            <span className={`text-xs font-black ${isFungalSporeRisk ? 'text-amber-800' : 'text-emerald-800'}`}>
              {isFungalSporeRisk ? 'CRITICAL (Humidity > 75%)' : 'STABLE'}
            </span>
          </div>
          <p className="text-xs text-gray-700 font-medium">
            {isFungalSporeRisk
              ? "High humidity creates ideal environment for Phytophthora & Sigatoka fungal spores."
              : "Low humidity limits leaf spore germination rate."}
          </p>
        </div>

        {/* Risk Metric 3: Drainage & Field Protocol */}
        <div className="bg-white p-3.5 rounded-xl border border-blue-200 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">Recommended Field Action</span>
            <span className="text-[10px] font-bold text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
              Hydrology Advice
            </span>
          </div>
          <p className="text-xs text-gray-800 font-medium">
            {isHighWaterRisk
              ? "Withhold flood irrigation for 48 hours. Clear furrows to drain standing root water."
              : "Maintain mulch cover around plant base to preserve healthy soil moisture."}
          </p>
        </div>
      </div>
    </div>
  );
};
