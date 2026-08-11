import React from 'react';
import { Language } from '../types';
import { CROP_SECTORS, SECTOR_TRANSLATIONS } from '../data/cropSectors';
import { Carrot, Wheat, Banknote, Apple, Sparkles, Layers, CheckCircle2 } from 'lucide-react';

interface CropSectorBarProps {
  language: Language;
  selectedSectorId: string | null;
  onSelectSector: (sectorId: string | null) => void;
  onSelectCrop: (cropName: string) => void;
  selectedCropName: string;
}

export const CropSectorBar: React.FC<CropSectorBarProps> = ({
  language,
  selectedSectorId,
  onSelectSector,
  onSelectCrop,
  selectedCropName
}) => {
  const t = SECTOR_TRANSLATIONS[language] || SECTOR_TRANSLATIONS.en;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Carrot':
        return <Carrot className="w-4 h-4 text-emerald-800" />;
      case 'Wheat':
        return <Wheat className="w-4 h-4 text-amber-800" />;
      case 'Banknote':
        return <Banknote className="w-4 h-4 text-emerald-900" />;
      case 'Apple':
        return <Apple className="w-4 h-4 text-red-700" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-amber-700" />;
      default:
        return <Layers className="w-4 h-4 text-emerald-800" />;
    }
  };

  const activeSector = CROP_SECTORS.find((s) => s.id === selectedSectorId);

  return (
    <div className="card-polish p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-emerald-200/80">
        <div>
          <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
            <Layers className="w-5 h-5 text-green-primary" />
            <span>{t.selectSector}</span>
          </h3>
          <p className="text-xs text-gray-700">
            {t.sectorSubtitle}
          </p>
        </div>

        {selectedSectorId && (
          <button
            type="button"
            onClick={() => onSelectSector(null)}
            className="self-start sm:self-auto text-xs text-emerald-800 hover:text-emerald-950 font-bold underline cursor-pointer"
          >
            Show All Sectors
          </button>
        )}
      </div>

      {/* Sector Pill Badges */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onSelectSector(null)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer border ${
            selectedSectorId === null
              ? 'bg-[#D6ECDF] text-emerald-950 border-emerald-400 shadow-2xs ring-1 ring-emerald-500/30'
              : 'bg-[#EBF5EC] hover:bg-[#DDF0E1] text-gray-800 border-emerald-200'
          }`}
        >
          <Layers className="w-4 h-4 text-emerald-700" />
          <span>{t.allSectors}</span>
        </button>

        {CROP_SECTORS.map((sector) => {
          const isSelected = selectedSectorId === sector.id;
          return (
            <button
              key={sector.id}
              type="button"
              onClick={() => onSelectSector(sector.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-[#D6ECDF] text-emerald-950 border-emerald-400 shadow-2xs ring-2 ring-emerald-500/40'
                  : 'bg-[#EBF5EC] hover:bg-[#DDF0E1] text-gray-800 border-emerald-200'
              }`}
            >
              {renderIcon(sector.icon)}
              <span>{t[sector.id] || sector.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sector Details & Included Crops */}
      {activeSector && (
        <div className="bg-[#DDF0E1] p-3.5 rounded-xl border border-emerald-300 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-primary" />
              {t.scannerForSector} <strong className="text-emerald-900">{activeSector.name}</strong>
            </span>
          </div>
          <p className="text-gray-700">{activeSector.description}</p>
          
          <div className="pt-2 border-t border-emerald-200/80">
            <span className="font-bold text-gray-800 block mb-1.5">{t.cropsIncluded}</span>
            <div className="flex flex-wrap gap-1.5">
              {activeSector.crops.map((crop) => {
                const isCropSelected = selectedCropName.toLowerCase().includes(crop.toLowerCase().split(' ')[0]);
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => onSelectCrop(crop)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      isCropSelected
                        ? 'bg-green-primary text-white border-green-primary shadow-2xs'
                        : 'bg-white hover:bg-emerald-100 text-emerald-950 border-emerald-300'
                    }`}
                  >
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
