import React from 'react';
import { SoilAnalysisResult, Language } from '../types';
import { translations } from '../data/translations';
import { Layers, Droplets, Gauge, Sprout, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface SoilCardProps {
  soilData: SoilAnalysisResult;
  language: Language;
}

export const SoilCard: React.FC<SoilCardProps> = ({ soilData, language }) => {
  const t = translations[language];

  const getNpkBadgeColor = (status: string) => {
    switch (status) {
      case 'High':
      case 'Optimal':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Low':
      default:
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  return (
    <div className="card-polish p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg">
            🪴
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              {t.soilTitle}
            </h2>
            <p className="text-xs text-gray-500">AI Soil Texture, pH & NPK Nutrient Profile</p>
          </div>
        </div>

        {/* Soil Health Score Badge */}
        <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-700 to-green-800 text-white px-4 py-2 rounded-xl shadow-xs self-start sm:self-auto">
          <Gauge className="w-5 h-5 text-amber-300" />
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider block opacity-80">{t.healthScore}</span>
            <span className="text-base font-black">{soilData.healthScore} / 100</span>
          </div>
        </div>
      </div>

      {/* Main Soil Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Soil Type & Texture */}
        <div className="bg-[#DDF0E1]/80 p-4 rounded-xl border border-emerald-200">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4 text-amber-700" />
            {t.soilType}
          </div>
          <h3 className="text-base font-extrabold text-gray-800 mb-1">{soilData.soilType}</h3>
          <p className="text-xs text-gray-600 leading-relaxed">{soilData.texture}</p>
        </div>

        {/* Soil pH Level */}
        <div className="bg-[#DDF0E1]/80 p-4 rounded-xl border border-emerald-200">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            {t.phLevel}
          </div>
          <div className="flex items-baseline space-x-2 mb-1">
            <span className="text-2xl font-black text-emerald-800">{soilData.phLevel}</span>
            <span className="text-xs font-semibold text-emerald-700">pH</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">{soilData.phCategory}</p>
        </div>

        {/* Soil Moisture */}
        <div className="bg-[#DDF0E1]/80 p-4 rounded-xl border border-emerald-200">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">
            <Droplets className="w-4 h-4 text-blue-600" />
            {t.moisture}
          </div>
          <h3 className="text-sm font-extrabold text-gray-800 mb-1">{soilData.moistureLevel}</h3>
          <p className="text-xs text-gray-500">{t.organicCarbon}: <span className="font-bold text-gray-700">{soilData.npkStatus.organicCarbon}</span></p>
        </div>
      </div>

      {/* NPK Status Breakdown */}
      <div className="bg-emerald-100/60 p-4 rounded-xl border border-emerald-200">
        <h3 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-green-primary" />
          {t.npkStatus}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Nitrogen */}
          <div className="bg-[#D8ECDF] p-3 rounded-lg border border-emerald-200 text-center">
            <span className="text-[10px] font-bold text-emerald-900/70 block uppercase">Nitrogen (N)</span>
            <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold border mt-1 ${getNpkBadgeColor(soilData.npkStatus.nitrogen)}`}>
              {soilData.npkStatus.nitrogen}
            </span>
          </div>

          {/* Phosphorus */}
          <div className="bg-[#D8ECDF] p-3 rounded-lg border border-emerald-200 text-center">
            <span className="text-[10px] font-bold text-emerald-900/70 block uppercase">Phosphorus (P)</span>
            <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold border mt-1 ${getNpkBadgeColor(soilData.npkStatus.phosphorus)}`}>
              {soilData.npkStatus.phosphorus}
            </span>
          </div>

          {/* Potassium */}
          <div className="bg-[#D8ECDF] p-3 rounded-lg border border-emerald-200 text-center">
            <span className="text-[10px] font-bold text-emerald-900/70 block uppercase">Potassium (K)</span>
            <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold border mt-1 ${getNpkBadgeColor(soilData.npkStatus.potassium)}`}>
              {soilData.npkStatus.potassium}
            </span>
          </div>

          {/* Organic Carbon */}
          <div className="bg-[#D8ECDF] p-3 rounded-lg border border-emerald-200 text-center">
            <span className="text-[10px] font-bold text-emerald-900/70 block uppercase">{t.organicCarbon}</span>
            <span className="inline-block px-2 py-1 rounded-md text-xs font-bold bg-green-soft text-green-primary border border-emerald-200 mt-1">
              {soilData.npkStatus.organicCarbon}
            </span>
          </div>
        </div>
      </div>

      {/* Top Crop Recommendations */}
      <div>
        <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
          <Sprout className="w-4 h-4 text-green-primary" />
          {t.suitableCrops}
        </h3>
        <div className="flex flex-wrap gap-2">
          {soilData.suitableCrops.map((crop, idx) => (
            <span key={idx} className="bg-green-soft text-green-primary border border-emerald-200/80 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {crop}
            </span>
          ))}
        </div>
      </div>

      {/* Soil Amendments & Conditioners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Organic Amendments */}
        <div className="bg-[#D8ECDF] p-4 rounded-xl border border-emerald-200">
          <h4 className="text-xs font-bold text-green-primary uppercase tracking-wider mb-2">
            🌱 Organic Amendments & Compost
          </h4>
          <ul className="space-y-2 text-xs text-gray-800">
            {soilData.amendments.organic.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-700 font-bold mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Chemical/Fertilizer Balancers */}
        <div className="bg-[#FEF6E8] p-4 rounded-xl border border-amber-200">
          <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">
            ⚡ Fertilizer & Lime/Gypsum Prescription
          </h4>
          <ul className="space-y-2 text-xs text-gray-800">
            {soilData.amendments.chemicalOrFertilizer.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-700 font-bold mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Irrigation Recommendation */}
      <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-100 flex items-start space-x-3 text-blue-900">
        <Droplets className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-950 mb-0.5">
            Irrigation & Field Moisture Advice
          </h4>
          <p className="text-xs text-blue-900/90 leading-relaxed font-medium">
            {soilData.amendments.irrigationAdvice}
          </p>
        </div>
      </div>
    </div>
  );
};
