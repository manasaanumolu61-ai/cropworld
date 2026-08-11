export type Language = 'en' | 'te' | 'hi';

export interface WeatherData {
  location: string;
  temp: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  condition: string;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  day: string;
  tempHigh: number;
  tempLow: number;
  rainProb: number;
  condition: string;
}

export interface DiagnosisResult {
  cropName: string;
  diseaseName: string;
  confidence: number;
  isHealthy: boolean;
  symptoms: string[];
  possibleCauses: string[];
  treatment: {
    recommended: string[];
    organicOptions: string[];
    prevention: string[];
    safetyNote: string;
  };
  climateAction: {
    verdict: 'ACT NOW' | 'WAIT';
    reasoning: string;
    bestWindow: string;
  };
}

export interface SoilAnalysisResult {
  soilType: string;
  texture: string;
  phLevel: number;
  phCategory: string;
  moistureLevel: string;
  npkStatus: {
    nitrogen: 'Low' | 'Medium' | 'Optimal' | 'High';
    phosphorus: 'Low' | 'Medium' | 'Optimal' | 'High';
    potassium: 'Low' | 'Medium' | 'Optimal' | 'High';
    organicCarbon: string;
  };
  suitableCrops: string[];
  amendments: {
    organic: string[];
    chemicalOrFertilizer: string[];
    irrigationAdvice: string;
  };
  healthScore: number;
}

export interface CropSector {
  id: string;
  name: string;
  icon: string;
  description: string;
  crops: string[];
}

export interface SampleLeaf {
  id: string;
  cropName: string;
  diseaseName: string;
  title: string;
  imageUrl: string;
  sectorId: string;
  sampleData: DiagnosisResult;
}

export interface SampleSoil {
  id: string;
  soilType: string;
  title: string;
  imageUrl: string;
  sampleData: SoilAnalysisResult;
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  type: 'leaf' | 'soil';
  cropName: string;
  sectorName?: string;
  resultTitle: string;
  status: 'Critical' | 'Warning' | 'Optimal' | 'Healthy';
  location: string;
  actionVerdict?: 'ACT NOW' | 'WAIT';
  imageUrl?: string;
}

export interface DashboardStats {
  totalScans: number;
  leafScansCount: number;
  soilScansCount: number;
  avgHealthScore: number;
  activeAlertsCount: number;
  safeSprayingWindowsCount: number;
}

export interface FarmerProfile {
  fullName: string;
  phone: string;
  village: string;
  mandalDistrict: string;
  state: string;
  preferredLanguage: Language;
  farmSizeAcres: number;
  primarySoilType: string;
  primaryCrops: string[];
  irrigationType: string;
  soilHealthCardNumber: string;
  paddyKisanId: string;
  membershipTier: 'Progressive Farmer' | 'Agri Club Member' | 'Organic Certified';
  joinedDate: string;
  equipmentOwned: string[];
}

