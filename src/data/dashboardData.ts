import { ScanHistoryItem, DashboardStats } from '../types';

export const INITIAL_DASHBOARD_STATS: DashboardStats = {
  totalScans: 148,
  leafScansCount: 96,
  soilScansCount: 52,
  avgHealthScore: 84,
  activeAlertsCount: 3,
  safeSprayingWindowsCount: 5
};

export const RECENT_SCAN_HISTORY: ScanHistoryItem[] = [
  {
    id: 'scan-101',
    timestamp: '10 mins ago',
    type: 'leaf',
    cropName: 'Tomato',
    sectorName: 'Vegetables & Solanaceous',
    resultTitle: 'Tomato Late Blight (Phytophthora)',
    status: 'Critical',
    location: 'Guntur, Andhra Pradesh',
    actionVerdict: 'ACT NOW'
  },
  {
    id: 'scan-102',
    timestamp: '1 hour ago',
    type: 'soil',
    cropName: 'Rice / Paddy',
    sectorName: 'Cereals & Food Grains',
    resultTitle: 'Alluvial Loam - NPK Balance (pH 6.8)',
    status: 'Optimal',
    location: 'Krishna District, AP',
    actionVerdict: 'ACT NOW'
  },
  {
    id: 'scan-103',
    timestamp: '3 hours ago',
    type: 'leaf',
    cropName: 'Banana',
    sectorName: 'Fruits & Plantation',
    resultTitle: 'Black Sigatoka Leaf Streak',
    status: 'Warning',
    location: 'Guntur, Andhra Pradesh',
    actionVerdict: 'ACT NOW'
  },
  {
    id: 'scan-104',
    timestamp: '5 hours ago',
    type: 'leaf',
    cropName: 'Maize / Corn',
    sectorName: 'Cereals & Food Grains',
    resultTitle: 'Healthy Leaf (No Pathogen)',
    status: 'Healthy',
    location: 'Tenali, AP',
    actionVerdict: 'WAIT'
  },
  {
    id: 'scan-105',
    timestamp: 'Yesterday',
    type: 'soil',
    cropName: 'Cotton',
    sectorName: 'Cash & Industrial Crops',
    resultTitle: 'Black Cotton Soil - Low Nitrogen (pH 7.8)',
    status: 'Warning',
    location: 'Prakasam, AP',
    actionVerdict: 'ACT NOW'
  },
  {
    id: 'scan-106',
    timestamp: 'Yesterday',
    type: 'leaf',
    cropName: 'Turmeric',
    sectorName: 'Spices & Commercial',
    resultTitle: 'Taphrina Leaf Spot',
    status: 'Warning',
    location: 'Duggirala, AP',
    actionVerdict: 'ACT NOW'
  }
];

export const SECTOR_HEALTH_METRICS = [
  { sector: 'Vegetables', totalScans: 45, healthyCount: 28, diseasedCount: 17, avgHealth: 78 },
  { sector: 'Cereals', totalScans: 38, healthyCount: 30, diseasedCount: 8, avgHealth: 88 },
  { sector: 'Cash Crops', totalScans: 26, healthyCount: 16, diseasedCount: 10, avgHealth: 81 },
  { sector: 'Fruits', totalScans: 22, healthyCount: 15, diseasedCount: 7, avgHealth: 85 },
  { sector: 'Spices', totalScans: 17, healthyCount: 11, diseasedCount: 6, avgHealth: 82 }
];

export const WEEKLY_SCAN_TRENDS = [
  { day: 'Mon', leafScans: 12, soilScans: 6, healthIndex: 82 },
  { day: 'Tue', leafScans: 18, soilScans: 9, healthIndex: 80 },
  { day: 'Wed', leafScans: 14, soilScans: 8, healthIndex: 85 },
  { day: 'Thu', leafScans: 22, soilScans: 11, healthIndex: 79 },
  { day: 'Fri', leafScans: 16, soilScans: 7, healthIndex: 86 },
  { day: 'Sat', leafScans: 20, soilScans: 10, healthIndex: 84 },
  { day: 'Sun', leafScans: 15, soilScans: 5, healthIndex: 88 }
];

export const DISEASE_DISTRIBUTION = [
  { name: 'Late / Early Blight', value: 32, fill: '#E53E3E' },
  { name: 'Leaf Curl Virus', value: 24, fill: '#DD6B20' },
  { name: 'Bacterial Blight', value: 18, fill: '#D69E2E' },
  { name: 'Anthracnose & Spots', value: 16, fill: '#319795' },
  { name: 'Healthy / No Pathogen', value: 58, fill: '#38A169' }
];

export const REGIONAL_SOIL_SUMMARY = [
  { field: 'Field Alpha (North)', soilType: 'Red Sandy Loam', pH: 6.5, n: 'Low', p: 'Optimal', k: 'Medium', organicCarbon: '0.42%' },
  { field: 'Field Beta (Riverbank)', soilType: 'Alluvial Silt', pH: 6.8, n: 'Optimal', p: 'Optimal', k: 'Optimal', organicCarbon: '0.78%' },
  { field: 'Field Gamma (South)', soilType: 'Black Cotton', pH: 7.8, n: 'Low', p: 'Medium', k: 'High', organicCarbon: '0.55%' }
];
