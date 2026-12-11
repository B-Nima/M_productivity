export type UserRole = 'manager' | 'veterinarian' | 'operator';

export interface Animal {
  id: number;
  inventoryNumber: string;
  rfid: string;
  breed: string;
  birthDate: string;
  status: 'active' | 'dry' | 'sick' | 'sold';
  location: string;
  parity: number;
  daysInMilk: number;
  avgDailyYield: number;
  lastMilking: string;
}

export interface MilkingRecord {
  id: number;
  animalId: number;
  timestamp: string;
  volumeLiters: number;
  fatPercent: number;
  proteinPercent: number;
  somaticCells: number;
  conductivityMs: number;
}

export interface HealthAlert {
  id: string;
  animalId: number;
  animalName: string;
  riskClass: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  probability: number;
  modelType: string;
  timestamp: string;
  topFeatures: string[];
  recommendedAction: string;
  confidenceInterval: [number, number];
}

export interface IoTReading {
  timestamp: string;
  deviceId: string;
  sensorType: 'activity' | 'rumination' | 'temperature' | 'conductivity';
  value: number;
  unit: string;
}

export interface KPIData {
  avgDailyYield: number;
  totalYield: number;
  cowsInHeat: number;
  costPerKg: number;
  healthScore: number;
  alertCount: number;
}

export interface PredictionResult {
  requestId: string;
  modelVersion: string;
  animalId: number;
  riskClass: string;
  probability: number;
  topContributingFeatures: string[];
  recommendedAction: string;
  confidenceInterval: [number, number];
  processingTimeMs: number;
}

export interface LactationCurve {
  day: number;
  yield: number;
  predicted: number;
}
