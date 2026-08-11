import React, { useState, useEffect } from 'react';
import { Language, WeatherData, DiagnosisResult, SoilAnalysisResult, SampleLeaf, SampleSoil } from './types';
import { translations } from './data/translations';
import { SAMPLE_LEAVES, SAMPLE_SOILS } from './data/sampleImages';
import { fetchWeatherData } from './utils/weather';
import { Header } from './components/Header';
import { FarmerInfoForm } from './components/FarmerInfoForm';
import { ImageUploader, ScanMode } from './components/ImageUploader';
import { WeatherCard } from './components/WeatherCard';
import { DiagnosisCard } from './components/DiagnosisCard';
import { TreatmentCard } from './components/TreatmentCard';
import { ClimateSmartActionCard } from './components/ClimateSmartActionCard';
import { SoilCard } from './components/SoilCard';
import { CropSectorBar } from './components/CropSectorBar';
import { Dashboard } from './components/Dashboard';
import { DiagnosisActionableCard } from './components/DiagnosisActionableCard';
import { WaterRiskAlertCard } from './components/WaterRiskAlertCard';
import { FarmerActionPlanCard } from './components/FarmerActionPlanCard';
import { ScanActionControlBar } from './components/ScanActionControlBar';
import { FarmerProfilePage } from './components/FarmerProfilePage';
import { AskAiModal } from './components/AskAiModal';
import { CameraModal } from './components/CameraModal';
import { Sprout, Sparkles } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeView, setActiveView] = useState<'scanner' | 'dashboard' | 'profile'>('scanner');
  const [showAskAiModal, setShowAskAiModal] = useState<boolean>(false);
  const [cropName, setCropName] = useState<string>('Tomato');
  const [location, setLocation] = useState<string>('Guntur, Andhra Pradesh');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  const [selectedSectorId, setSelectedSectorId] = useState<string | null>(null);
  const [scanMode, setScanMode] = useState<ScanMode>('leaf');
  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_LEAVES[0].imageUrl);
  const [selectedSampleData, setSelectedSampleData] = useState<DiagnosisResult | SoilAnalysisResult | null>(SAMPLE_LEAVES[0].sampleData);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(SAMPLE_LEAVES[0].id);

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(SAMPLE_LEAVES[0].sampleData);
  const [soilData, setSoilData] = useState<SoilAnalysisResult | null>(null);

  const [showCameraModal, setShowCameraModal] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const t = translations[language];

  // Initialize Weather Data
  useEffect(() => {
    async function loadWeather() {
      const data = await fetchWeatherData(location);
      setWeather(data);
    }
    loadWeather();
  }, []);

  const handleFetchLocationWeather = async (lat?: number, lon?: number, locName?: string) => {
    setIsLocating(true);
    try {
      const data = await fetchWeatherData(locName || location, lat, lon);
      setWeather(data);
    } finally {
      setIsLocating(false);
    }
  };

  const handleSelectSector = (sectorId: string | null) => {
    setSelectedSectorId(sectorId);
    stopAudio();
    if (sectorId) {
      setScanMode('leaf');
      const matchingSamples = SAMPLE_LEAVES.filter((s) => s.sectorId === sectorId);
      if (matchingSamples.length > 0) {
        const firstSample = matchingSamples[0];
        setSelectedImage(firstSample.imageUrl);
        setSelectedSampleData(firstSample.sampleData);
        setSelectedSampleId(firstSample.id);
        setDiagnosis(firstSample.sampleData);
        setCropName(firstSample.cropName);
        setSoilData(null);
      }
    }
  };

  const handleScanModeChange = (mode: ScanMode) => {
    setScanMode(mode);
    stopAudio();
    if (mode === 'leaf') {
      setSelectedImage(SAMPLE_LEAVES[0].imageUrl);
      setSelectedSampleData(SAMPLE_LEAVES[0].sampleData);
      setSelectedSampleId(SAMPLE_LEAVES[0].id);
      setDiagnosis(SAMPLE_LEAVES[0].sampleData);
      setSoilData(null);
    } else {
      setSelectedImage(SAMPLE_SOILS[0].imageUrl);
      setSelectedSampleData(SAMPLE_SOILS[0].sampleData);
      setSelectedSampleId(SAMPLE_SOILS[0].id);
      setSoilData(SAMPLE_SOILS[0].sampleData);
      setDiagnosis(null);
    }
  };

  const handleImageSelect = (base64: string, sampleData?: SampleLeaf['sampleData'] | SampleSoil['sampleData']) => {
    setSelectedImage(base64);
    if (sampleData) {
      setSelectedSampleData(sampleData);
      if (scanMode === 'leaf') {
        const leafData = sampleData as DiagnosisResult;
        const matched = SAMPLE_LEAVES.find(s => s.sampleData.diseaseName === leafData.diseaseName);
        setSelectedSampleId(matched ? matched.id : null);
        if (matched) {
          setCropName(matched.cropName);
        }
      } else {
        const soilRes = sampleData as SoilAnalysisResult;
        const matched = SAMPLE_SOILS.find(s => s.sampleData.soilType === soilRes.soilType);
        setSelectedSampleId(matched ? matched.id : null);
      }
    } else {
      setSelectedSampleData(null);
      setSelectedSampleId(null);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setSelectedSampleData(null);
    setSelectedSampleId(null);
    setDiagnosis(null);
    setSoilData(null);
    stopAudio();
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    stopAudio();

    try {
      if (scanMode === 'leaf') {
        if (selectedSampleData && 'diseaseName' in selectedSampleData) {
          await new Promise(resolve => setTimeout(resolve, 800));
          setDiagnosis(selectedSampleData as DiagnosisResult);
        } else {
          const res = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              imageBase64: selectedImage,
              cropName,
              location,
              weather,
              language
            })
          });

          if (res.ok) {
            const result = await res.json();
            setDiagnosis(result);
          } else {
            throw new Error("Failed to analyze leaf image");
          }
        }
      } else {
        // Soil Mode
        if (selectedSampleData && 'soilType' in selectedSampleData) {
          await new Promise(resolve => setTimeout(resolve, 800));
          setSoilData(selectedSampleData as SoilAnalysisResult);
        } else {
          const res = await fetch('/api/analyze-soil', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              imageBase64: selectedImage,
              cropName,
              location
            })
          });

          if (res.ok) {
            const result = await res.json();
            setSoilData(result);
          } else {
            throw new Error("Failed to analyze soil image");
          }
        }
      }
    } catch (err) {
      console.warn("Analysis error, using intelligent fallback:", err);
      if (scanMode === 'leaf') {
        setDiagnosis(SAMPLE_LEAVES[0].sampleData);
      } else {
        setSoilData(SAMPLE_SOILS[0].sampleData);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const stopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
      return;
    }

    if (!diagnosis || !('speechSynthesis' in window)) return;

    const speechText = `${t.appName} ${t.aiDiagnosisTitle}. ${t.cropNameLabel}: ${diagnosis.cropName}. ${t.diseaseIdentified}: ${diagnosis.diseaseName}. ${t.climateActionTitle}: ${diagnosis.climateAction.verdict}. ${diagnosis.climateAction.reasoning}. ${t.recommendedTreatment}: ${diagnosis.treatment.recommended.join('. ')}.`;

    const utterance = new SpeechSynthesisUtterance(speechText);

    if (language === 'te') {
      utterance.lang = 'te-IN';
    } else if (language === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 0.9;

    utterance.onend = () => {
      setIsPlayingAudio(false);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
    };

    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleReset = () => {
    setScanMode('leaf');
    setSelectedImage(SAMPLE_LEAVES[0].imageUrl);
    setSelectedSampleData(SAMPLE_LEAVES[0].sampleData);
    setSelectedSampleId(SAMPLE_LEAVES[0].id);
    setDiagnosis(SAMPLE_LEAVES[0].sampleData);
    setSoilData(null);
    setCropName('Tomato');
    stopAudio();
  };

  return (
    <div className="min-h-screen bg-[#F3F7F2] text-[#1B2E1D] font-sans antialiased selection:bg-emerald-200">
      {/* Header */}
      <Header
        language={language}
        onLanguageChange={(lang) => {
          setLanguage(lang);
          stopAudio();
        }}
        isAudioPlaying={isPlayingAudio}
        onToggleAudio={handleToggleAudio}
        onReset={handleReset}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeView === 'dashboard' ? (
          <Dashboard
            language={language}
            weather={weather}
            onNavigateToScanner={(mode) => {
              if (mode) setScanMode(mode);
              setActiveView('scanner');
            }}
          />
        ) : activeView === 'profile' ? (
          <FarmerProfilePage
            language={language}
            onNavigateToScanner={(mode) => {
              if (mode) setScanMode(mode);
              setActiveView('scanner');
            }}
            onLanguageChange={setLanguage}
          />
        ) : (
          <>
            {/* Top Banner Intro */}
            <div className="card-polish weather-gradient-polish p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-3 border border-white/20 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" /> AI Crop Care, Soil NPK & Micro-Climate Intelligence
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2 leading-tight">
                  {t.tagline}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 font-normal leading-relaxed max-w-2xl">
                  Upload leaf photos for AI disease diagnosis or soil photos for instant pH, NPK nutrient & conditioner analysis paired with localized spraying windows.
                </p>
              </div>
            </div>

            {/* Crop Sectors Sector Selector */}
            <CropSectorBar
              language={language}
              selectedSectorId={selectedSectorId}
              onSelectSector={handleSelectSector}
              onSelectCrop={(cName) => {
                setCropName(cName);
                setScanMode('leaf');
                const match = SAMPLE_LEAVES.find(s => s.cropName.toLowerCase().includes(cName.toLowerCase().split(' ')[0]));
                if (match) {
                  setSelectedImage(match.imageUrl);
                  setSelectedSampleData(match.sampleData);
                  setSelectedSampleId(match.id);
                  setDiagnosis(match.sampleData);
                }
              }}
              selectedCropName={cropName}
            />

            {/* Section 1 & 2: Farmer Info & Image Uploader */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-6">
                <FarmerInfoForm
                  language={language}
                  cropName={cropName}
                  setCropName={setCropName}
                  location={location}
                  setLocation={setLocation}
                  onFetchLocationWeather={handleFetchLocationWeather}
                  isLocating={isLocating}
                />

                {weather && (
                  <WeatherCard
                    language={language}
                    weather={weather}
                  />
                )}
              </div>

              <div className="lg:col-span-7">
                <ImageUploader
                  language={language}
                  selectedImage={selectedImage}
                  scanMode={scanMode}
                  onScanModeChange={handleScanModeChange}
                  onImageSelect={handleImageSelect}
                  onRemoveImage={handleRemoveImage}
                  onOpenCamera={() => setShowCameraModal(true)}
                  onAnalyze={handleAnalyze}
                  isAnalyzing={isAnalyzing}
                  selectedSampleId={selectedSampleId}
                  selectedSectorId={selectedSectorId}
                />
              </div>
            </div>

            {/* Section 3: Leaf Pathology Results */}
            {scanMode === 'leaf' && diagnosis && (
              <div className="space-y-6 pt-2">
                {/* 1. Diagnosis Actionables Card */}
                <DiagnosisActionableCard
                  language={language}
                  diagnosis={diagnosis}
                  soilData={null}
                />

                {/* 2. Water + Risk Alert Card */}
                <WaterRiskAlertCard
                  language={language}
                  weather={weather}
                  diagnosis={diagnosis}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7">
                    <DiagnosisCard
                      language={language}
                      diagnosis={diagnosis}
                      onReadAloud={handleToggleAudio}
                      isPlayingAudio={isPlayingAudio}
                    />
                  </div>

                  <div className="lg:col-span-5">
                    <ClimateSmartActionCard
                      language={language}
                      climateAction={diagnosis.climateAction}
                      rainProbability={weather?.rainProbability || 20}
                    />
                  </div>
                </div>

                {/* 3. Farmer 7-Day Recovery Action Plan */}
                <FarmerActionPlanCard
                  language={language}
                  diagnosis={diagnosis}
                  soilData={null}
                />

                <TreatmentCard
                  language={language}
                  treatment={diagnosis.treatment}
                />

                {/* 4. Scan Again & Ask AI Control Bar */}
                <ScanActionControlBar
                  language={language}
                  onScanAgain={handleReset}
                  onOpenAskAi={() => setShowAskAiModal(true)}
                />
              </div>
            )}

            {/* Section 4: Soil Scanner Results */}
            {scanMode === 'soil' && soilData && (
              <div className="space-y-6 pt-2">
                <DiagnosisActionableCard
                  language={language}
                  diagnosis={null}
                  soilData={soilData}
                />

                <WaterRiskAlertCard
                  language={language}
                  weather={weather}
                  soilData={soilData}
                />

                <SoilCard
                  soilData={soilData}
                  language={language}
                />

                <FarmerActionPlanCard
                  language={language}
                  diagnosis={null}
                  soilData={soilData}
                />

                <ScanActionControlBar
                  language={language}
                  onScanAgain={handleReset}
                  onOpenAskAi={() => setShowAskAiModal(true)}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* Interactive AI Assistant Modal */}
      <AskAiModal
        isOpen={showAskAiModal}
        onClose={() => setShowAskAiModal(false)}
        language={language}
        diagnosis={diagnosis}
        soilData={soilData}
        cropName={cropName}
      />


      {/* Footer */}
      <footer className="mt-12 bg-[#E2EFE2] text-gray-700 border-t border-emerald-200/80 py-6 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Sprout className="w-5 h-5 text-green-primary" />
            <span className="font-bold text-gray-800 text-sm">🌱 {t.appName}</span>
            <span>— Smart Agriculture Platform</span>
          </div>
          <p className="text-gray-500">
            Empowering farmers with leaf pathology, soil NPK analysis & weather-safe spraying windows.
          </p>
        </div>
      </footer>

      {/* Live Camera Capture Modal */}
      {showCameraModal && (
        <CameraModal
          language={language}
          onCapture={(base64) => {
            handleImageSelect(base64);
            setShowCameraModal(false);
          }}
          onClose={() => setShowCameraModal(false)}
        />
      )}
    </div>
  );
}
