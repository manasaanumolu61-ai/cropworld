import React, { useState } from 'react';
import { Language, WeatherData } from '../types';
import {
  INITIAL_DASHBOARD_STATS,
  RECENT_SCAN_HISTORY,
  SECTOR_HEALTH_METRICS,
  WEEKLY_SCAN_TRENDS,
  DISEASE_DISTRIBUTION,
  REGIONAL_SOIL_SUMMARY
} from '../data/dashboardData';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  Activity, Leaf, Layers, ShieldAlert, Sun, CloudRain, Wind,
  CheckCircle2, AlertTriangle, ArrowUpRight, Filter, RefreshCw,
  TrendingUp, Sparkles, Sprout, Calendar, MapPin
} from 'lucide-react';

interface DashboardProps {
  language: Language;
  weather: WeatherData | null;
  onNavigateToScanner: (mode?: 'leaf' | 'soil') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  language,
  weather,
  onNavigateToScanner
}) => {
  const [historyFilter, setHistoryFilter] = useState<'all' | 'leaf' | 'soil'>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('Guntur, AP');

  const filteredHistory = RECENT_SCAN_HISTORY.filter(item => {
    if (historyFilter === 'leaf') return item.type === 'leaf';
    if (historyFilter === 'soil') return item.type === 'soil';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="card-polish p-5 sm:p-6 bg-gradient-to-r from-[#1B3B2B] via-[#244A37] to-[#1B3B2B] text-white relative overflow-hidden shadow-md border-emerald-900">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/60 border border-emerald-500/30 text-emerald-200 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Agri-Analytics & Crop Health Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Farm Executive Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
              Real-time monitoring of crop disease outbreaks, field soil NPK levels, micro-climate spraying advisories, and diagnostic scan histories across all crop sectors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateToScanner('leaf')}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Leaf className="w-4 h-4" />
              <span>Scan Crop Leaf</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateToScanner('soil')}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-extrabold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Test Soil NPK</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Scans */}
        <div className="card-polish p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Total AI Scans</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-200/80 text-emerald-900 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-black text-emerald-950">
              {INITIAL_DASHBOARD_STATS.totalScans}
            </div>
            <div className="flex items-center gap-2 mt-1.5 text-xs">
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold border border-emerald-300">
                {INITIAL_DASHBOARD_STATS.leafScansCount} Leaves
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold border border-amber-300">
                {INITIAL_DASHBOARD_STATS.soilScansCount} Soil
              </span>
            </div>
          </div>
        </div>

        {/* Metric 2: Crop Health Score */}
        <div className="card-polish p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Field Health Index</span>
            <div className="w-9 h-9 rounded-xl bg-green-soft text-green-primary flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-emerald-950">
                {INITIAL_DASHBOARD_STATS.avgHealthScore}%
              </span>
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> +4% vs last week
              </span>
            </div>
            <div className="w-full bg-emerald-200/60 rounded-full h-2 mt-2 overflow-hidden">
              <div
                className="bg-green-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${INITIAL_DASHBOARD_STATS.avgHealthScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 3: Active Pathogen Alerts */}
        <div className="card-polish p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Active Disease Alerts</span>
            <div className="w-9 h-9 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-amber-950">
                {INITIAL_DASHBOARD_STATS.activeAlertsCount}
              </span>
              <span className="text-xs font-semibold text-amber-800">Requires Action</span>
            </div>
            <p className="text-[11px] text-gray-700 mt-1 line-clamp-1">
              Late Blight in Tomato & Black Sigatoka in Banana
            </p>
          </div>
        </div>

        {/* Metric 4: Spraying Window Index */}
        <div className="card-polish p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Spray Safety Status</span>
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-emerald-950">
                OPTIMAL
              </span>
            </div>
            <p className="text-[11px] text-emerald-800 font-semibold mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Safe spraying window next 6 hours
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Sector Diagnostic Volume & Health */}
        <div className="lg:col-span-7 card-polish p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-200/80">
            <div>
              <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
                <BarChart className="w-5 h-5 text-green-primary" />
                <span>Crop Sector Diagnostic Breakdown</span>
              </h3>
              <p className="text-xs text-gray-700">Healthy vs Diseased leaf scans by agricultural sector</p>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SECTOR_HEALTH_METRICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="sector" tick={{ fontSize: 11, fill: '#1B2E1D' }} />
                <YAxis tick={{ fontSize: 11, fill: '#1B2E1D' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1B3B2B', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="healthyCount" name="Healthy Crops" fill="#2D6A4F" radius={[4, 4, 0, 0]} />
                <Bar dataKey="diseasedCount" name="Pathogen Detected" fill="#D97706" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Disease Prevalence Donut */}
        <div className="lg:col-span-5 card-polish p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-200/80">
            <div>
              <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-800" />
                <span>Identified Pathogens Share</span>
              </h3>
              <p className="text-xs text-gray-700">Prevalence of detected leaf diseases</p>
            </div>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DISEASE_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {DISEASE_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1B3B2B', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                  formatter={(value) => <span className="text-emerald-950 font-semibold">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Regional Field Soil NPK Matrix */}
      <div className="card-polish p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-200/80">
          <div>
            <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-800" />
              <span>Tested Fields Soil NPK & pH Matrix</span>
            </h3>
            <p className="text-xs text-gray-700">Summary of recent AI soil nutrient scans by farm plot</p>
          </div>

          <span className="text-xs font-bold text-emerald-800 bg-[#D6ECDF] px-3 py-1 rounded-lg border border-emerald-300 self-start sm:self-auto">
            Avg Soil pH: 7.0 (Optimal Neutral)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REGIONAL_SOIL_SUMMARY.map((soil, idx) => (
            <div key={idx} className="bg-[#DDF0E1] p-4 rounded-xl border border-emerald-300 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-emerald-950 text-sm">{soil.field}</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-white text-emerald-900 border border-emerald-300">
                  pH {soil.pH}
                </span>
              </div>
              <p className="text-xs text-gray-700 font-medium">Type: {soil.soilType}</p>

              <div className="grid grid-cols-4 gap-1.5 pt-1 text-center">
                <div className="bg-white p-1.5 rounded border border-emerald-200">
                  <span className="text-[9px] font-bold text-gray-500 block">N</span>
                  <span className={`text-[11px] font-extrabold ${soil.n === 'Low' ? 'text-amber-800' : 'text-emerald-800'}`}>
                    {soil.n}
                  </span>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-200">
                  <span className="text-[9px] font-bold text-gray-500 block">P</span>
                  <span className="text-[11px] font-extrabold text-emerald-800">{soil.p}</span>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-200">
                  <span className="text-[9px] font-bold text-gray-500 block">K</span>
                  <span className="text-[11px] font-extrabold text-emerald-800">{soil.k}</span>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-200">
                  <span className="text-[9px] font-bold text-gray-500 block">Organic</span>
                  <span className="text-[10px] font-extrabold text-emerald-900">{soil.organicCarbon}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Field Scan History Table */}
      <div className="card-polish p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-200/80">
          <div>
            <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-primary" />
              <span>Recent Scan Audit Log</span>
            </h3>
            <p className="text-xs text-gray-700">Chronological history of leaf disease diagnoses & soil tests</p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#DDF0E1] p-1 rounded-xl border border-emerald-300">
            <button
              type="button"
              onClick={() => setHistoryFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                historyFilter === 'all'
                  ? 'bg-green-primary text-white shadow-xs'
                  : 'text-gray-800 hover:text-emerald-950'
              }`}
            >
              All Scans
            </button>
            <button
              type="button"
              onClick={() => setHistoryFilter('leaf')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                historyFilter === 'leaf'
                  ? 'bg-green-primary text-white shadow-xs'
                  : 'text-gray-800 hover:text-emerald-950'
              }`}
            >
              Leaves
            </button>
            <button
              type="button"
              onClick={() => setHistoryFilter('soil')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                historyFilter === 'soil'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'text-gray-800 hover:text-emerald-950'
              }`}
            >
              Soil Tests
            </button>
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#DDF0E1] text-emerald-950 border-b border-emerald-300 font-extrabold uppercase tracking-wider">
                <th className="py-2.5 px-3">Scan Type</th>
                <th className="py-2.5 px-3">Crop / Soil</th>
                <th className="py-2.5 px-3">Result / Diagnosis</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Spray Verdict</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-200/80">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-[#DDF0E1]/50 transition-colors">
                  <td className="py-3 px-3 font-semibold text-gray-900">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                      item.type === 'leaf'
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : 'bg-amber-100 text-amber-900 border-amber-300'
                    }`}>
                      {item.type === 'leaf' ? <Leaf className="w-3 h-3 text-green-primary" /> : <Layers className="w-3 h-3 text-amber-700" />}
                      {item.type === 'leaf' ? 'Leaf' : 'Soil'}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-extrabold text-emerald-950">
                    {item.cropName}
                  </td>
                  <td className="py-3 px-3 font-semibold text-gray-800">
                    {item.resultTitle}
                  </td>
                  <td className="py-3 px-3 text-gray-700 font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                    <span>{item.location}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      item.status === 'Critical'
                        ? 'bg-red-100 text-red-800 border-red-300'
                        : item.status === 'Warning'
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    {item.actionVerdict && (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black border ${
                        item.actionVerdict === 'ACT NOW'
                          ? 'bg-emerald-800 text-white border-emerald-900'
                          : 'bg-gray-200 text-gray-700 border-gray-300'
                      }`}>
                        {item.actionVerdict}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigateToScanner(item.type)}
                      className="px-2.5 py-1 rounded bg-white hover:bg-emerald-100 text-emerald-950 font-bold border border-emerald-300 transition-colors cursor-pointer"
                    >
                      View Scanner
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
