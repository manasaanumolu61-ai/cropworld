import React from 'react';
import { Language, WeatherData } from '../types';
import { translations } from '../data/translations';
import { Cloud, CloudRain, Thermometer, Droplets, Wind, Calendar, AlertTriangle } from 'lucide-react';

interface WeatherCardProps {
  language: Language;
  weather: WeatherData;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ language, weather }) => {
  const t = translations[language];

  const getRainRiskBadge = (prob: number) => {
    if (prob >= 60) {
      return { label: "High Rain Risk", color: "bg-red-100 text-red-800 border-red-300" };
    }
    if (prob >= 35) {
      return { label: "Moderate Rain Risk", color: "bg-amber-100 text-amber-800 border-amber-300" };
    }
    return { label: "Low Rain Risk", color: "bg-emerald-100 text-emerald-800 border-emerald-300" };
  };

  const rainBadge = getRainRiskBadge(weather.rainProbability);

  return (
    <div className="weather-gradient-polish rounded-xl p-5 sm:p-6 shadow-sm border border-emerald-900/40">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/20">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center font-bold text-sm">
            4
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-emerald-300" />
              {t.weatherTitle}
            </h2>
            <p className="text-xs opacity-80">{weather.location}</p>
          </div>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${rainBadge.color}`}>
          {rainBadge.label}
        </span>
      </div>

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
        {/* Temperature */}
        <div className="bg-white/10 border border-white/10 rounded-lg p-3 flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-md bg-orange-500/30 text-orange-200 flex items-center justify-center shrink-0">
            <Thermometer className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{t.temperature}</span>
            <span className="text-base font-bold text-white">{weather.temp}°C</span>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-white/10 border border-white/10 rounded-lg p-3 flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-md bg-blue-500/30 text-blue-200 flex items-center justify-center shrink-0">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{t.humidity}</span>
            <span className="text-base font-bold text-white">{weather.humidity}%</span>
          </div>
        </div>

        {/* Rain Probability */}
        <div className="bg-white/10 border border-white/10 rounded-lg p-3 flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-md bg-indigo-500/30 text-indigo-200 flex items-center justify-center shrink-0">
            <CloudRain className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{t.rainProb}</span>
            <span className="text-base font-bold text-white">{weather.rainProbability}%</span>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-white/10 border border-white/10 rounded-lg p-3 flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-md bg-teal-500/30 text-teal-200 flex items-center justify-center shrink-0">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{t.windSpeed}</span>
            <span className="text-base font-bold text-white">{weather.windSpeed} <span className="text-[10px] font-normal">km/h</span></span>
          </div>
        </div>
      </div>

      {/* Weather Alert Bar if rain probability high */}
      {weather.rainProbability >= 50 && (
        <div className="mb-4 p-3 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-100 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
          <span>High rain chance ({weather.rainProbability}%). Avoid immediate chemical spray to prevent nutrient runoff.</span>
        </div>
      )}

      {/* 3-Day Forecast */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-wider opacity-80 mb-2 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-emerald-300" />
          {t.threeDayForecast}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {weather.forecast.map((fc, idx) => (
            <div key={idx} className="bg-white/10 border border-white/10 rounded-lg p-2 text-center">
              <span className="text-xs font-semibold block opacity-90">{fc.day}</span>
              <div className="my-1 text-sm font-bold text-white">
                {fc.tempHigh}° <span className="text-xs font-normal opacity-70">/ {fc.tempLow}°</span>
              </div>
              <div className="flex items-center justify-center gap-1 text-[10px] opacity-80">
                <CloudRain className="w-3 h-3" />
                <span>{fc.rainProb}% rain</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
