import React, { useState, useEffect } from 'react';
import { Language, FarmerProfile, ScanHistoryItem } from '../types';
import { translations } from '../data/translations';
import { RECENT_SCAN_HISTORY } from '../data/dashboardData';
import {
  User, Phone, MapPin, Award, Sprout, ShieldCheck, Edit3, Save,
  CheckCircle2, Layers, Droplets, Wrench, Calendar, Plus, Trash2,
  FileText, Sparkles, Check, ArrowRight
} from 'lucide-react';

interface FarmerProfilePageProps {
  language: Language;
  onNavigateToScanner: (mode?: 'leaf' | 'soil') => void;
  onLanguageChange: (lang: Language) => void;
}

const DEFAULT_PROFILE: FarmerProfile = {
  fullName: 'Venkateswara Rao Anumolu',
  phone: '+91 98480 12345',
  village: 'Duggirala',
  mandalDistrict: 'Guntur District',
  state: 'Andhra Pradesh',
  preferredLanguage: 'te',
  farmSizeAcres: 8.5,
  primarySoilType: 'Alluvial Loam & Black Cotton',
  primaryCrops: ['Tomato', 'Rice / Paddy', 'Cotton', 'Turmeric', 'Chilli'],
  irrigationType: 'Borewell & Drip Fertigation System',
  soilHealthCardNumber: 'SHC-AP-GNT-2025-8842',
  paddyKisanId: 'PMK-AP-994821',
  membershipTier: 'Progressive Farmer',
  joinedDate: 'March 2024',
  equipmentOwned: [
    '16L Battery Knapsack Sprayer',
    '45 HP Agricultural Tractor',
    'Drip Fertigation Injector Venturi',
    'Rotavator & Disc Harrow'
  ]
};

export const FarmerProfilePage: React.FC<FarmerProfilePageProps> = ({
  language,
  onNavigateToScanner,
  onLanguageChange
}) => {
  const t = translations[language];

  const [profile, setProfile] = useState<FarmerProfile>(() => {
    const saved = localStorage.getItem('cropworld_farmer_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<FarmerProfile>(profile);
  const [newCropInput, setNewCropInput] = useState('');
  const [newEquipInput, setNewEquipInput] = useState('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  const handleSaveProfile = () => {
    setProfile(editedProfile);
    localStorage.setItem('cropworld_farmer_profile', JSON.stringify(editedProfile));
    setIsEditing(false);
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 3000);
  };

  const handleAddCrop = () => {
    if (!newCropInput.trim()) return;
    if (editedProfile.primaryCrops.includes(newCropInput.trim())) return;
    setEditedProfile(prev => ({
      ...prev,
      primaryCrops: [...prev.primaryCrops, newCropInput.trim()]
    }));
    setNewCropInput('');
  };

  const handleRemoveCrop = (cropName: string) => {
    setEditedProfile(prev => ({
      ...prev,
      primaryCrops: prev.primaryCrops.filter(c => c !== cropName)
    }));
  };

  const handleAddEquip = () => {
    if (!newEquipInput.trim()) return;
    setEditedProfile(prev => ({
      ...prev,
      equipmentOwned: [...prev.equipmentOwned, newEquipInput.trim()]
    }));
    setNewEquipInput('');
  };

  const handleRemoveEquip = (equipName: string) => {
    setEditedProfile(prev => ({
      ...prev,
      equipmentOwned: prev.equipmentOwned.filter(e => e !== equipName)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Main Identity Card */}
      <div className="card-polish p-6 bg-gradient-to-r from-[#0A192F] via-[#1E3A8A] to-[#0F172A] text-white relative overflow-hidden shadow-lg border-blue-900">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 p-1 shadow-xl shrink-0">
              <div className="w-full h-full rounded-xl bg-[#0B132B] flex items-center justify-center text-white">
                <User className="w-10 h-10 sm:w-12 sm:h-12 text-sky-300" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-900/80 text-sky-200 border border-blue-400/40 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-300" /> {profile.membershipTier}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-400/20 text-sky-100 border border-sky-400/40 text-[11px] font-bold">
                  Joined {profile.joinedDate}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-black bg-white/95 px-3.5 py-1 rounded-xl shadow-xs border border-blue-200 tracking-tight inline-block">
                {profile.fullName}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-900 font-extrabold pt-1">
                <span className="flex items-center gap-1.5 bg-white/95 text-slate-900 px-3 py-1 rounded-lg border border-blue-200 shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                  {profile.village}, {profile.mandalDistrict}, {profile.state}
                </span>
                <span className="flex items-center gap-1.5 bg-white/95 text-slate-900 px-3 py-1 rounded-lg border border-blue-200 shadow-2xs">
                  <Phone className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                  {profile.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Edit / Save Action Button */}
          <div className="shrink-0 flex items-center gap-3">
            {saveSuccessMsg && (
              <span className="px-3 py-1.5 rounded-xl bg-blue-900 text-sky-200 text-xs font-bold flex items-center gap-1.5 animate-fade-in border border-blue-400">
                <Check className="w-4 h-4 text-sky-300" /> Profile Saved!
              </span>
            )}

            {isEditing ? (
              <button
                type="button"
                onClick={handleSaveProfile}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => { setEditedProfile(profile); setIsEditing(true); }}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <Edit3 className="w-4 h-4 text-sky-300" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Profile Form / View Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Personal & Land Particulars */}
        <div className="lg:col-span-7 space-y-6">
          {/* Farm Land Details */}
          <div className="card-polish p-5 space-y-4 border-blue-200/80">
            <div className="flex items-center justify-between pb-3 border-b border-blue-200">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-blue-800" />
                <span>Farm Land & Soil Holdings</span>
              </h3>
              <span className="text-xs font-bold text-blue-950 bg-blue-100 px-3 py-1 rounded-lg border border-blue-300">
                {profile.farmSizeAcres} Acres Total Holding
              </span>
            </div>

            {isEditing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editedProfile.fullName}
                    onChange={e => setEditedProfile({ ...editedProfile, fullName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={editedProfile.phone}
                    onChange={e => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Village</label>
                  <input
                    type="text"
                    value={editedProfile.village}
                    onChange={e => setEditedProfile({ ...editedProfile, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 mb-1">District / Mandal</label>
                  <input
                    type="text"
                    value={editedProfile.mandalDistrict}
                    onChange={e => setEditedProfile({ ...editedProfile, mandalDistrict: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Farm Land Size (Acres)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={editedProfile.farmSizeAcres}
                    onChange={e => setEditedProfile({ ...editedProfile, farmSizeAcres: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 mb-1">Primary Soil Type</label>
                  <input
                    type="text"
                    value={editedProfile.primarySoilType}
                    onChange={e => setEditedProfile({ ...editedProfile, primarySoilType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-900 mb-1">Irrigation System</label>
                  <input
                    type="text"
                    value={editedProfile.irrigationType}
                    onChange={e => setEditedProfile({ ...editedProfile, irrigationType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-blue-200 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">Acreage & Holding</span>
                  <div className="text-base font-black text-slate-900 flex items-center gap-1.5">
                    <Sprout className="w-4 h-4 text-blue-700" /> {profile.farmSizeAcres} Acres
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-blue-200 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">Primary Soil Category</span>
                  <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-amber-700" /> {profile.primarySoilType}
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-blue-200 space-y-1 sm:col-span-2">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">Irrigation Infrastructure</span>
                  <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-blue-600" /> {profile.irrigationType}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Primary Crops Cultivated */}
          <div className="card-polish p-5 space-y-4 border-blue-200/80">
            <div className="flex items-center justify-between pb-3 border-b border-blue-200">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-indigo-700" />
                <span>Primary Crops Cultivated</span>
              </h3>
              <span className="text-xs font-bold text-blue-900">
                {(isEditing ? editedProfile : profile).primaryCrops.length} Crops Active
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {(isEditing ? editedProfile : profile).primaryCrops.map((crop) => (
                <span
                  key={crop}
                  className="px-3 py-1.5 rounded-xl bg-blue-900 text-white border border-blue-950 font-extrabold text-xs flex items-center gap-2 shadow-2xs"
                >
                  🌱 {crop}
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCrop(crop)}
                      className="text-red-300 hover:text-red-100 focus:outline-hidden cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </span>
              ))}
            </div>

            {isEditing && (
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  value={newCropInput}
                  onChange={e => setNewCropInput(e.target.value)}
                  placeholder="Add new crop (e.g. Papaya, Sugarcane)..."
                  className="flex-1 px-3 py-2 rounded-xl border border-blue-300 text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddCrop}
                  className="px-3 py-2 rounded-xl bg-blue-900 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            )}
          </div>

          {/* Equipment & Farm Machinery */}
          <div className="card-polish p-5 space-y-4 border-blue-200/80">
            <div className="flex items-center justify-between pb-3 border-b border-blue-200">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-700" />
                <span>Equipment & Farm Machinery</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(isEditing ? editedProfile : profile).equipmentOwned.map((equip, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-blue-200 flex items-center justify-between gap-2 shadow-2xs text-xs font-bold text-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    {equip}
                  </span>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => handleRemoveEquip(equip)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  value={newEquipInput}
                  onChange={e => setNewEquipInput(e.target.value)}
                  placeholder="Add farm equipment (e.g. Solar Pest Trap)..."
                  className="flex-1 px-3 py-2 rounded-xl border border-blue-300 text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddEquip}
                  className="px-3 py-2 rounded-xl bg-blue-900 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Government IDs, Soil Health Card & Diagnostic Scan Records */}
        <div className="lg:col-span-5 space-y-6">
          {/* Government Soil Health Card & Subsidy Registrations */}
          <div className="card-polish p-5 space-y-4 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B192C] text-white border-blue-900 shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-blue-800">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-400" />
                <span>Government & Subsidy Passbook</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-600 text-white border border-blue-400">
                Verified
              </span>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-blue-800/80 space-y-1 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Soil Health Card ID</span>
                <div className="text-xs font-black text-sky-200 flex items-center justify-between">
                  <span>{profile.soilHealthCardNumber}</span>
                  <span className="text-[10px] font-bold text-sky-300 bg-blue-900/90 px-2 py-0.5 rounded border border-blue-700">
                    Valid till Dec 2027
                  </span>
                </div>
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-blue-800/80 space-y-1 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">PM-KISAN / Rythu Bandhu ID</span>
                <div className="text-xs font-black text-sky-200 flex items-center justify-between">
                  <span>{profile.paddyKisanId}</span>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded border border-emerald-700">
                    Active Transfer
                  </span>
                </div>
              </div>

              <div className="bg-blue-950/90 p-3 rounded-xl border border-blue-700 text-xs text-sky-100 font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Eligible for 50% Subsidy on Nano-Urea & Bio-Pesticides</span>
              </div>
            </div>
          </div>

          {/* Farmer's Saved Diagnostics Scan Log */}
          <div className="card-polish p-5 space-y-4 border-blue-200/80">
            <div className="flex items-center justify-between pb-3 border-b border-blue-200">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-800" />
                <span>Saved Field Scan Records</span>
              </h3>
              <button
                type="button"
                onClick={() => onNavigateToScanner('leaf')}
                className="text-xs font-extrabold text-blue-800 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>New Scan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {RECENT_SCAN_HISTORY.slice(0, 4).map((scan) => (
                <div
                  key={scan.id}
                  className="p-3 rounded-xl bg-slate-50 border border-blue-200 flex items-center justify-between gap-3 shadow-2xs hover:border-blue-300 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-900">{scan.cropName}</span>
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${
                        scan.status === 'Critical' ? 'bg-red-100 text-red-800 border-red-300' : 'bg-blue-100 text-blue-900 border-blue-300'
                      }`}>
                        {scan.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-700 font-medium line-clamp-1">
                      {scan.resultTitle}
                    </p>
                    <span className="text-[10px] text-gray-500 font-medium">{scan.timestamp} • {scan.location}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateToScanner(scan.type)}
                    className="px-2.5 py-1 rounded bg-blue-900 hover:bg-blue-800 text-white font-bold text-[11px] border border-blue-950 transition-colors shrink-0 cursor-pointer"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
