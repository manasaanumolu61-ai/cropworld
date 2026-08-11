import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Sprout, Volume2, VolumeX, Languages, RefreshCw, LayoutDashboard, ScanLine, User } from 'lucide-react';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onReset: () => void;
  activeView: 'scanner' | 'dashboard' | 'profile';
  onViewChange: (view: 'scanner' | 'dashboard' | 'profile') => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  isAudioPlaying,
  onToggleAudio,
  onReset,
  activeView,
  onViewChange
}) => {
  const t = translations[language];

  return (
    <header className="bg-[#E2EFE2] border-b border-emerald-200/80 shadow-xs sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Brand Logo & View Switcher */}
        <div className="flex flex-wrap items-center justify-between md:justify-start gap-3">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { onReset(); onViewChange('scanner'); }}>
            <div className="w-10 h-10 rounded-xl bg-green-soft flex items-center justify-center shrink-0 border border-emerald-200/60 shadow-2xs">
              <Sprout className="w-6 h-6 text-green-primary" />
            </div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-emerald-950 flex items-center gap-1.5">
                🌱 {t.appName}
              </h1>
              <div className="hidden lg:block h-5 w-px bg-emerald-300" />
              <p className="hidden lg:block text-xs text-emerald-800 font-bold">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* View Switcher Tabs */}
          <div className="flex items-center bg-white p-1 rounded-xl border border-emerald-300/80 shadow-2xs">
            <button
              type="button"
              onClick={() => onViewChange('scanner')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                activeView === 'scanner'
                  ? 'bg-green-primary text-white shadow-2xs'
                  : 'text-gray-700 hover:text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span>AI Scanner</span>
            </button>
            <button
              type="button"
              onClick={() => onViewChange('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                activeView === 'dashboard'
                  ? 'bg-green-primary text-white shadow-2xs'
                  : 'text-gray-700 hover:text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Farm Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => onViewChange('profile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                activeView === 'profile'
                  ? 'bg-green-primary text-white shadow-2xs'
                  : 'text-gray-700 hover:text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{t.farmerProfile || "Farmer Profile"}</span>
            </button>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center justify-between md:justify-end space-x-2 sm:space-x-3 pt-2 md:pt-0 border-t md:border-t-0 border-emerald-200/60">
          {/* Text to Speech Toggle Button */}
          <button
            onClick={onToggleAudio}
            id="tts-toggle-btn"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all border ${
              isAudioPlaying
                ? 'bg-amber-500 text-amber-950 border-amber-400 animate-pulse'
                : 'bg-green-soft hover:bg-emerald-100 text-green-primary border-emerald-200/80'
            }`}
            title={isAudioPlaying ? t.stopAudio : t.listenAudio}
          >
            {isAudioPlaying ? (
              <>
                <VolumeX className="w-4 h-4 text-amber-950" />
                <span>{t.stopAudio}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-green-primary" />
                <span className="hidden sm:inline">{t.listenAudio}</span>
                <span className="sm:hidden">Voice</span>
              </>
            )}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative flex items-center bg-white rounded-lg px-2.5 py-1 border border-emerald-300 text-gray-700">
            <Languages className="w-4 h-4 text-green-primary mr-1.5 shrink-0" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              id="language-selector"
              className="bg-transparent text-xs sm:text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer py-0.5"
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>

          {/* Reset App Button */}
          <button
            onClick={onReset}
            id="reset-app-btn"
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors cursor-pointer"
            title="Reset analysis"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
