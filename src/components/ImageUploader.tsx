import React, { useRef, useState } from 'react';
import { Language, SampleLeaf, SampleSoil } from '../types';
import { translations } from '../data/translations';
import { SAMPLE_LEAVES, SAMPLE_SOILS } from '../data/sampleImages';
import { Upload, Camera, Image as ImageIcon, Trash2, Sparkles, AlertCircle, Leaf, Layers } from 'lucide-react';

export type ScanMode = 'leaf' | 'soil';

interface ImageUploaderProps {
  language: Language;
  selectedImage: string | null;
  scanMode: ScanMode;
  onScanModeChange: (mode: ScanMode) => void;
  onImageSelect: (base64: string, sampleData?: SampleLeaf['sampleData'] | SampleSoil['sampleData']) => void;
  onRemoveImage: () => void;
  onOpenCamera: () => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  selectedSampleId: string | null;
  selectedSectorId?: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  language,
  selectedImage,
  scanMode,
  onScanModeChange,
  onImageSelect,
  onRemoveImage,
  onOpenCamera,
  onAnalyze,
  isAnalyzing,
  selectedSampleId,
  selectedSectorId
}) => {
  const t = translations[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setErrorMsg(null);
    if (!file.type.startsWith('image/')) {
      setErrorMsg("Please upload a valid image file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("Image size should be under 15MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSelect(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="card-polish p-5 sm:p-6 space-y-4">
      {/* Scanner Mode Toggle Tabs */}
      <div className="flex bg-emerald-900/10 p-1 rounded-xl border border-emerald-200/80">
        <button
          type="button"
          onClick={() => onScanModeChange('leaf')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            scanMode === 'leaf'
              ? 'bg-[#D6ECDF] text-green-primary shadow-xs border border-emerald-300'
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          <Leaf className="w-4 h-4 text-green-primary" />
          <span>{t.scanModeLeaf}</span>
        </button>
        <button
          type="button"
          onClick={() => onScanModeChange('soil')}
          className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            scanMode === 'soil'
              ? 'bg-[#FEF6E8] text-amber-900 shadow-xs border border-amber-300'
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-700" />
          <span>{t.scanModeSoil}</span>
        </button>
      </div>

      {/* Mode Header Description */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center space-x-2.5">
          <div className={`w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center ${
            scanMode === 'leaf' ? 'bg-green-soft text-green-primary' : 'bg-amber-100 text-amber-900'
          }`}>
            2
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              {scanMode === 'leaf' ? (
                <>
                  <Leaf className="w-5 h-5 text-green-primary" />
                  {t.diseaseDetectionTitle}
                </>
              ) : (
                <>
                  <Layers className="w-5 h-5 text-amber-700" />
                  {t.soilTitle}
                </>
              )}
            </h2>
            <p className="text-xs text-gray-500">
              {scanMode === 'leaf'
                ? "Upload or capture a close-up picture of the affected crop leaf"
                : "Upload or capture a photograph of your field soil sample"}
            </p>
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        id="image-file-input"
      />

      {/* Upload Drop Zone / Image Preview */}
      {!selectedImage ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-emerald-600 bg-green-soft scale-[0.99]'
              : scanMode === 'soil'
              ? 'border-amber-300 bg-amber-50/30 hover:bg-amber-50/60'
              : 'border-emerald-300 bg-[#DDF0E1]/70 hover:bg-[#DDF0E1]'
          }`}
        >
          <div className={`w-14 h-14 mx-auto mb-3 rounded-full flex items-center justify-center ${
            scanMode === 'soil' ? 'bg-amber-100 text-amber-800' : 'bg-green-soft text-green-primary'
          }`}>
            <Upload className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-gray-800 mb-1">
            {scanMode === 'leaf' ? t.dragDropText : "Drag & drop field soil photo here"}
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-4">
            {scanMode === 'leaf' ? t.dragDropSubtext : "Or capture a photo of field soil in natural daylight"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                scanMode === 'soil' ? 'bg-amber-800 hover:bg-amber-900' : 'bg-green-primary hover:bg-emerald-800'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              {scanMode === 'leaf' ? t.orUploadFromDevice : "Upload Soil Photo"}
            </button>
            <button
              type="button"
              onClick={onOpenCamera}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6ECDF] hover:bg-emerald-200 text-emerald-950 border border-emerald-300 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
            >
              <Camera className="w-4 h-4 text-gray-700" />
              {t.useCamera}
            </button>
          </div>
        </div>
      ) : (
        /* Image Preview Box */
        <div className="relative rounded-xl overflow-hidden border border-emerald-200 bg-gray-900 shadow-sm group">
          <img
            src={selectedImage}
            alt="Uploaded sample"
            className="w-full h-64 sm:h-80 object-contain bg-black/80"
          />
          <div className="absolute top-3 right-3 flex items-center space-x-2">
            <button
              type="button"
              onClick={onRemoveImage}
              id="remove-image-btn"
              className="bg-red-600/90 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.removeImage}
            </button>
          </div>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
            <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              {scanMode === 'leaf' ? "Leaf image ready for AI disease analysis" : "Soil photo ready for AI nutrient & pH analysis"}
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Try Sample Images (Leaf or Soil depending on mode) */}
      <div className="pt-3 border-t border-emerald-200/60">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            {scanMode === 'leaf'
              ? (selectedSectorId ? `Sector Samples (${selectedSectorId}):` : t.trySamplePhotos)
              : "Try Sample Field Soil Samples:"}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {scanMode === 'leaf'
            ? (selectedSectorId
                ? SAMPLE_LEAVES.filter((s) => s.sectorId === selectedSectorId)
                : SAMPLE_LEAVES
              ).map((sample) => {
                const isSelected = selectedSampleId === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onImageSelect(sample.imageUrl, sample.sampleData)}
                    className={`flex flex-col items-center p-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 bg-[#D6ECDF] ring-2 ring-emerald-500/50'
                        : 'border-emerald-200 hover:border-emerald-400 bg-[#EBF5EC] hover:bg-[#DDF0E1]'
                    }`}
                  >
                    <img
                      src={sample.imageUrl}
                      alt={sample.title}
                      className="w-full h-16 sm:h-20 object-cover rounded-md mb-1.5 shadow-xs"
                    />
                    <span className="text-[11px] font-bold text-gray-900 line-clamp-1 w-full text-center">
                      {sample.title}
                    </span>
                    <span className="text-[10px] text-emerald-800 font-semibold text-center">
                      {sample.cropName}
                    </span>
                  </button>
                );
              })
            : SAMPLE_SOILS.map((sample) => {
                const isSelected = selectedSampleId === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => onImageSelect(sample.imageUrl, sample.sampleData)}
                    className={`flex flex-col items-center p-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-amber-600 bg-amber-100 ring-2 ring-amber-500/50'
                        : 'border-amber-200 hover:border-amber-400 bg-amber-50/50 hover:bg-amber-100/60'
                    }`}
                  >
                    <img
                      src={sample.imageUrl}
                      alt={sample.title}
                      className="w-full h-16 sm:h-20 object-cover rounded-md mb-1.5 shadow-xs"
                    />
                    <span className="text-[11px] font-bold text-gray-900 line-clamp-1 w-full text-center">
                      {sample.title}
                    </span>
                    <span className="text-[10px] text-amber-900 font-semibold">
                      {sample.soilType}
                    </span>
                  </button>
                );
              })}
        </div>
      </div>

      {/* Analyze Button */}
      <div className="pt-2">
        <button
          type="button"
          id="analyze-crop-btn"
          onClick={onAnalyze}
          disabled={isAnalyzing || !selectedImage}
          className={`w-full py-3.5 px-6 rounded-lg font-semibold text-sm sm:text-base shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
            !selectedImage
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed border border-gray-300'
              : isAnalyzing
              ? 'bg-emerald-900 text-emerald-200 cursor-wait'
              : scanMode === 'soil'
              ? 'bg-amber-900 hover:bg-amber-950 text-white shadow-amber-950/10 hover:shadow-md'
              : 'bg-green-primary hover:bg-emerald-800 text-white shadow-emerald-900/10 hover:shadow-md'
          }`}
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{scanMode === 'leaf' ? t.analyzingButton : "Analyzing Soil pH & NPK Nutrients..."}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>{scanMode === 'leaf' ? t.analyzeButton : "Run AI Soil Health & NPK Scanner"}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
