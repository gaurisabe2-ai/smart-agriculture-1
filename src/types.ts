export type Language = 'en' | 'mr';

export type PageRoute =
  | 'home'
  | 'auth'
  | 'dashboard'
  | 'weather'
  | 'crops'
  | 'tech'
  | 'disease'
  | 'schemes'
  | 'feedback';

export interface Farmer {
  id: string;
  name: string;
  mobile: string;
  village: string;
  district: string;
  createdAt: string;
}

export interface WeatherForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  rainfallMm: number;
  rainProbability: number;
  condition: string;
  conditionMr: string;
  icon: string;
}

export interface WeatherData {
  provider: string;
  location: string;
  latitude: number;
  longitude: number;
  current: {
    temperatureC: number;
    feelsLikeC: number;
    humidityPct: number;
    windKmh: number;
    rainfallMm: number;
    condition: string;
    conditionMr: string;
    icon: string;
  };
  daily: WeatherForecastDay[];
  updatedAt: string;
}

export interface BilingualText {
  en: string;
  mr: string;
}

export interface BilingualList {
  en: string[];
  mr: string[];
}

export interface CropInfo {
  id: string;
  name: BilingualText;
  season: 'kharif' | 'rabi' | 'annual';
  seasonLabel: BilingualText;
  duration: BilingualText;
  soilType: BilingualText;
  climate: BilingualText;
  tempRange: string;
  rainfallRange: string;
  waterNeed: BilingualText;
  cultivationSteps: BilingualList;
  fertilizerTip: BilingualText;
  harvesting: BilingualText;
  expectedYield: BilingualText;
}

export interface SmartTechItem {
  id: string;
  title: BilingualText;
  category: BilingualText;
  summary: BilingualText;
  howItWorks: BilingualText;
  benefits: BilingualList;
  costAndSubsidy: BilingualText;
  image?: string;
}

export interface CommonDisease {
  id: string;
  name: BilingualText;
  affectedCrops: BilingualText;
  symptoms: BilingualText;
  prevention: BilingualList;
  management: BilingualText;
  severity: 'Low' | 'Moderate' | 'High';
}

export interface LeafAnalysisResult {
  isLeafImage: boolean;
  detectedCrop: string;
  diseaseName: string;
  status: 'healthy' | 'diseased' | 'unclear';
  confidenceLevel: string;
  severity: string;
  summary: string;
  symptoms: string[];
  causes: string[];
  preventionSteps: string[];
  organicManagement: string[];
  chemicalManagement: string[];
}

export interface SchemeInfo {
  id: string;
  name: BilingualText;
  category: 'income' | 'insurance' | 'irrigation' | 'soil_machinery';
  categoryLabel: BilingualText;
  benefit: BilingualText;
  eligibility: BilingualList;
  documents: BilingualList;
  applyUrl: string;
  portalName: string;
}

export interface FeedbackItem {
  id: string;
  farmerId: string | null;
  farmerName: string;
  village: string;
  district: string;
  rating: number;
  awarenessLevel: 'Beginner' | 'Aware' | 'Practicing';
  adoptedTech: string[];
  interestedTech: string[];
  suggestion: string;
  createdAt: string;
}

export interface FeedbackStats {
  totalResponses: number;
  averageRating: number;
  techAdoption: Record<string, number>;
  awarenessDistribution: {
    Beginner: number;
    Aware: number;
    Practicing: number;
  };
}
