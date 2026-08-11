import React, { useState } from 'react';
import { Language, DiagnosisResult, SoilAnalysisResult } from '../types';
import { translations } from '../data/translations';
import { CalendarCheck, CheckSquare, Square, ShieldCheck, Sparkles, ChevronRight } from 'lucide-react';

interface FarmerActionPlanCardProps {
  language: Language;
  diagnosis: DiagnosisResult | null;
  soilData: SoilAnalysisResult | null;
}

export const FarmerActionPlanCard: React.FC<FarmerActionPlanCardProps> = ({
  language,
  diagnosis,
  soilData
}) => {
  const t = translations[language];

  // Default step checklists
  const initialSteps = [
    {
      id: 'step-1',
      day: 'Day 1: Isolation & Preparation',
      title: 'Quarantine Infected Crop Leaves & Prepare Sprayer',
      desc: diagnosis
        ? 'Prune heavily infected leaves, clean field tools with disinfectant, and inspect sprayer nozzle.'
        : 'Clear weeds and prepare field beds for soil amendment mixing.',
      completed: true
    },
    {
      id: 'step-2',
      day: 'Day 2: Primary Spraying / Fertilizer Application',
      title: diagnosis ? 'Foliar Fungicide / Insecticide Application' : 'Basal Soil Fertilizer Dosing',
      desc: diagnosis
        ? diagnosis.treatment.recommended[0] || 'Spray recommended chemical fungicide during morning window.'
        : soilData?.amendments.chemicalOrFertilizer[0] || 'Incorporate NPK dosage evenly around plant root zone.',
      completed: false
    },
    {
      id: 'step-3',
      day: 'Day 4: Field Inspection & Progress Audit',
      title: 'Check Leaf Lesions & Moisture Levels',
      desc: 'Inspect target plants for active spore spreading or new spots. Verify no chemical burn occurred.',
      completed: false
    },
    {
      id: 'step-4',
      day: 'Day 7: Bio-Booster & Soil Recovery',
      title: 'Organic Booster & Long-term Protection',
      desc: diagnosis
        ? diagnosis.treatment.organicOptions[0] || 'Apply Neem oil (3ml/L) or Trichoderma bio-agent to prevent re-infection.'
        : soilData?.amendments.organic[0] || 'Apply compost or FYM to build soil organic carbon.',
      completed: false
    }
  ];

  const [steps, setSteps] = useState(initialSteps);

  const toggleStep = (id: string) => {
    setSteps(prev =>
      prev.map(step => (step.id === id ? { ...step, completed: !step.completed } : step))
    );
  };

  const completedCount = steps.filter(s => s.completed).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="card-polish p-5 space-y-4 bg-gradient-to-br from-[#F0FDF4] via-white to-[#ECFDF5] border-emerald-300 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-green-soft text-green-primary flex items-center justify-center shrink-0 border border-emerald-300">
            <CalendarCheck className="w-5 h-5 text-green-primary" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
              <span>{t.farmerActionPlanTitle || "7-Day Farmer Action Plan & Recovery Checklist"}</span>
            </h3>
            <p className="text-xs text-gray-700 font-medium">
              Step-by-step checklist to restore crop health & track field recovery
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-emerald-300">
          <span className="text-xs font-extrabold text-emerald-950">
            Progress: {completedCount}/{steps.length} Steps
          </span>
          <div className="w-20 bg-emerald-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-green-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {steps.map((step) => (
          <div
            key={step.id}
            onClick={() => toggleStep(step.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              step.completed
                ? 'bg-emerald-50/80 border-emerald-400 shadow-2xs'
                : 'bg-white border-emerald-200 hover:border-emerald-300 hover:shadow-2xs'
            }`}
          >
            <button
              type="button"
              className="mt-0.5 shrink-0 text-emerald-800 hover:text-emerald-900 focus:outline-hidden"
            >
              {step.completed ? (
                <CheckSquare className="w-5 h-5 text-green-primary fill-emerald-100" />
              ) : (
                <Square className="w-5 h-5 text-gray-400" />
              )}
            </button>

            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-300">
                {step.day}
              </span>
              <h4 className={`text-xs font-extrabold ${step.completed ? 'line-through text-gray-500' : 'text-emerald-950'}`}>
                {step.title}
              </h4>
              <p className="text-xs text-gray-700 font-medium leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
