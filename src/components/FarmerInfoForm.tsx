import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { MapPin, Navigation, Sprout, Check } from 'lucide-react';

interface FarmerInfoFormProps {
  language: Language;
  cropName: string;
  setCropName: (val: string) => void;
  location: string;
  setLocation: (val: string) => void;
  onFetchLocationWeather: (lat?: number, lon?: number, locName?: string) => void;
  isLocating: boolean;
}

const POPULAR_CROPS = [
  "Tomato",
  "Mango",
  "Rice / Paddy",
  "Cotton",
  "Wheat",
  "Maize / Corn",
  "Chili Pepper",
  "Potato",
  "Sugarcane",
  "Banana",
  "Groundnut / Peanut",
  "Soybean",
  "Mustard",
  "Apple",
  "Grapes",
  "Onion",
  "Papaya",
  "Citrus / Orange",
  "Turmeric",
  "Coffee",
  "Tea"
];

export const FarmerInfoForm: React.FC<FarmerInfoFormProps> = ({
  language,
  cropName,
  setCropName,
  location,
  setLocation,
  onFetchLocationWeather,
  isLocating
}) => {
  const t = translations[language];
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleUseLocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          // Attempt reverse geocoding via free OpenStreetMap API
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          if (res.ok) {
            const data = await res.json();
            const address = data.address;
            const place = address.city || address.town || address.village || address.county || address.state || "My Field Location";
            const state = address.state ? `, ${address.state}` : "";
            const formatted = `${place}${state}`;
            setLocation(formatted);
            onFetchLocationWeather(latitude, longitude, formatted);
          } else {
            const locStr = `Lat ${latitude.toFixed(2)}, Lon ${longitude.toFixed(2)}`;
            setLocation(locStr);
            onFetchLocationWeather(latitude, longitude, locStr);
          }
        } catch (err) {
          const locStr = `GPS (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`;
          setLocation(locStr);
          onFetchLocationWeather(latitude, longitude, locStr);
        }
      },
      (err) => {
        console.warn("Geolocation error:", err);
        setGeoError("Location permission denied or unavailable. Please type your location.");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="card-polish p-5 sm:p-6">
      <div className="flex items-center space-x-2.5 mb-4 pb-3 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-green-soft text-green-primary flex items-center justify-center font-bold text-sm">
          1
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-green-primary" />
            {t.farmerInfoTitle}
          </h2>
          <p className="text-xs text-gray-500">Provide crop & field details for micro-climate advice</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Crop Name Input */}
        <div>
          <label htmlFor="crop-name-input" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            {t.cropNameLabel} <span className="text-green-primary">*</span>
          </label>
          <input
            id="crop-name-input"
            type="text"
            value={cropName}
            onChange={(e) => setCropName(e.target.value)}
            placeholder={t.cropNamePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-300 focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm text-gray-900 bg-[#DDF0E1]/60 transition-all font-medium"
          />

          {/* Quick Select Crop Chips */}
          <div className="mt-2.5">
            <span className="text-[11px] font-semibold text-gray-400 block mb-1 uppercase tracking-wider">
              {t.quickCropSelect}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_CROPS.map((crop) => {
                const isSelected = cropName.toLowerCase().startsWith(crop.split(' ')[0].toLowerCase());
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => setCropName(crop)}
                    className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-green-primary text-white shadow-xs font-semibold'
                        : 'bg-green-soft text-green-primary hover:bg-emerald-100 border border-emerald-200/60'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Location Input & Geolocation */}
        <div>
          <label htmlFor="location-input" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            {t.locationLabel} <span className="text-green-primary">*</span>
          </label>
          <div className="relative">
            <input
              id="location-input"
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                onFetchLocationWeather(undefined, undefined, e.target.value);
              }}
              placeholder={t.locationPlaceholder}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-emerald-300 focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 text-sm text-gray-900 bg-[#DDF0E1]/60 transition-all font-medium"
            />
            <MapPin className="w-4 h-4 text-green-primary absolute left-3 top-3.5" />
          </div>

          <div className="mt-2.5 flex items-center justify-between">
            <button
              type="button"
              id="use-current-location-btn"
              onClick={handleUseLocation}
              disabled={isLocating}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-green-primary hover:text-emerald-900 bg-green-soft hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200/80 transition-colors cursor-pointer"
            >
              <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin text-green-primary' : ''}`} />
              {isLocating ? "Detecting GPS..." : t.useCurrentLocation}
            </button>
          </div>

          {geoError && (
            <p className="mt-1.5 text-xs text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
              {geoError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
