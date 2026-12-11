import { Animal, HealthAlert, KPIData, LactationCurve, MilkingRecord, IoTReading } from '../types';

export const animals: Animal[] = [
  {
    id: 10045,
    inventoryNumber: 'RU-2023-0891',
    rfid: '643098000010045',
    breed: 'Голштинская',
    birthDate: '2021-03-15',
    status: 'active',
    location: 'Корпус А, Секция 3',
    parity: 2,
    daysInMilk: 145,
    avgDailyYield: 28.5,
    lastMilking: '2026-12-11T06:30:00Z'
  },
  {
    id: 10046,
    inventoryNumber: 'RU-2023-0892',
    rfid: '643098000010046',
    breed: 'Голштинская',
    birthDate: '2020-07-22',
    status: 'active',
    location: 'Корпус А, Секция 3',
    parity: 3,
    daysInMilk: 210,
    avgDailyYield: 32.1,
    lastMilking: '2026-12-11T06:30:00Z'
  },
  {
    id: 10047,
    inventoryNumber: 'RU-2023-0893',
    rfid: '643098000010047',
    breed: 'Черно-пестрая',
    birthDate: '2022-01-10',
    status: 'sick',
    location: 'Корпус Б, Секция 1',
    parity: 1,
    daysInMilk: 89,
    avgDailyYield: 22.3,
    lastMilking: '2026-12-11T06:45:00Z'
  },
  {
    id: 10048,
    inventoryNumber: 'RU-2022-0756',
    rfid: '643098000010048',
    breed: 'Голштинская',
    birthDate: '2019-11-05',
    status: 'active',
    location: 'Корпус А, Секция 2',
    parity: 4,
    daysInMilk: 305,
    avgDailyYield: 25.8,
    lastMilking: '2026-12-11T06:30:00Z'
  },
  {
    id: 10049,
    inventoryNumber: 'RU-2023-0901',
    rfid: '643098000010049',
    breed: 'Джерсейская',
    birthDate: '2021-09-18',
    status: 'active',
    location: 'Корпус В, Секция 1',
    parity: 2,
    daysInMilk: 178,
    avgDailyYield: 19.4,
    lastMilking: '2026-12-11T06:30:00Z'
  },
  {
    id: 10050,
    inventoryNumber: 'RU-2023-0905',
    rfid: '643098000010050',
    breed: 'Голштинская',
    birthDate: '2022-04-25',
    status: 'active',
    location: 'Корпус А, Секция 1',
    parity: 1,
    daysInMilk: 62,
    avgDailyYield: 24.7,
    lastMilking: '2026-12-11T06:30:00Z'
  }
];

export const healthAlerts: HealthAlert[] = [
  {
    id: 'alert-001',
    animalId: 10045,
    animalName: 'RU-2023-0891',
    riskClass: 'HIGH',
    probability: 0.87,
    modelType: 'mastitis_risk_v1',
    timestamp: '2026-12-11T10:30:00Z',
    topFeatures: ['milk_conductivity_ms', 'yield_deviation_pct'],
    recommendedAction: 'Внеочередной ветеринарный осмотр. Отбор проб молока на мастит.',
    confidenceInterval: [0.81, 0.92]
  },
  {
    id: 'alert-002',
    animalId: 10047,
    animalName: 'RU-2023-0893',
    riskClass: 'CRITICAL',
    probability: 0.94,
    modelType: 'mastitis_risk_v1',
    timestamp: '2026-12-11T09:15:00Z',
    topFeatures: ['somatic_cells_k_per_ml', 'milk_conductivity_ms', 'avg_temperature_c'],
    recommendedAction: 'Срочная изоляция. Лечение субклинического мастита. Прекращение реализации молока.',
    confidenceInterval: [0.90, 0.97]
  },
  {
    id: 'alert-003',
    animalId: 10048,
    animalName: 'RU-2022-0756',
    riskClass: 'MEDIUM',
    probability: 0.52,
    modelType: 'ketosis_risk_v1',
    timestamp: '2026-12-11T08:00:00Z',
    topFeatures: ['rumination_minutes', 'activity_index', 'yield_deviation_pct'],
    recommendedAction: 'Контроль рациона. Добавление пропиленгликоля. Повторный анализ через 48ч.',
    confidenceInterval: [0.45, 0.59]
  },
  {
    id: 'alert-004',
    animalId: 10050,
    animalName: 'RU-2023-0905',
    riskClass: 'LOW',
    probability: 0.23,
    modelType: 'lameness_risk_v1',
    timestamp: '2026-12-11T07:30:00Z',
    topFeatures: ['activity_index'],
    recommendedAction: 'Наблюдение. Плановый осмотр копыт через 7 дней.',
    confidenceInterval: [0.18, 0.29]
  }
];

export const kpiData: KPIData = {
  avgDailyYield: 27.3,
  totalYield: 4892,
  cowsInHeat: 12,
  costPerKg: 28.5,
  healthScore: 87,
  alertCount: 4
};

export const lactationCurves: LactationCurve[] = [
  { day: 30, yield: 22.1, predicted: 23.5 },
  { day: 60, yield: 28.5, predicted: 29.2 },
  { day: 90, yield: 31.2, predicted: 30.8 },
  { day: 120, yield: 30.1, predicted: 29.5 },
  { day: 150, yield: 28.5, predicted: 27.8 },
  { day: 180, yield: 26.3, predicted: 25.9 },
  { day: 210, yield: 24.1, predicted: 24.2 },
  { day: 240, yield: 22.5, predicted: 22.1 },
  { day: 270, yield: 20.8, predicted: 20.5 },
  { day: 305, yield: 18.2, predicted: 18.8 }
];

export const milkingRecords: MilkingRecord[] = [
  { id: 1, animalId: 10045, timestamp: '2026-12-11T06:30:00Z', volumeLiters: 14.2, fatPercent: 3.8, proteinPercent: 3.2, somaticCells: 420, conductivityMs: 5.8 },
  { id: 2, animalId: 10045, timestamp: '2026-12-10T18:30:00Z', volumeLiters: 13.8, fatPercent: 3.9, proteinPercent: 3.1, somaticCells: 380, conductivityMs: 5.2 },
  { id: 3, animalId: 10045, timestamp: '2026-12-10T06:30:00Z', volumeLiters: 14.5, fatPercent: 3.7, proteinPercent: 3.3, somaticCells: 350, conductivityMs: 4.9 },
  { id: 4, animalId: 10046, timestamp: '2026-12-11T06:30:00Z', volumeLiters: 16.1, fatPercent: 3.6, proteinPercent: 3.0, somaticCells: 180, conductivityMs: 4.1 },
  { id: 5, animalId: 10047, timestamp: '2026-12-11T06:45:00Z', volumeLiters: 11.2, fatPercent: 4.1, proteinPercent: 3.4, somaticCells: 890, conductivityMs: 7.2 }
];

export const iotReadings: IoTReading[] = Array.from({ length: 24 }, (_, i) => ({
  timestamp: new Date(2026, 11, 11, i).toISOString(),
  deviceId: 'SENSOR-10045-ACT',
  sensorType: 'activity' as const,
  value: 35 + Math.random() * 25,
  unit: 'steps/h'
}));

export const yieldHistory = [
  { date: '01.12', yield: 26.8, predicted: 27.1 },
  { date: '02.12', yield: 27.2, predicted: 27.0 },
  { date: '03.12', yield: 27.5, predicted: 27.3 },
  { date: '04.12', yield: 26.9, predicted: 27.1 },
  { date: '05.12', yield: 27.8, predicted: 27.5 },
  { date: '06.12', yield: 28.1, predicted: 27.8 },
  { date: '07.12', yield: 27.3, predicted: 27.6 },
  { date: '08.12', yield: 27.0, predicted: 27.4 },
  { date: '09.12', yield: 26.5, predicted: 27.2 },
  { date: '10.12', yield: 27.1, predicted: 27.0 },
  { date: '11.12', yield: 27.3, predicted: 27.3 }
];

export const rocCurveData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.01, tpr: 0.45 },
  { fpr: 0.05, tpr: 0.72 },
  { fpr: 0.1, tpr: 0.85 },
  { fpr: 0.2, tpr: 0.92 },
  { fpr: 0.3, tpr: 0.95 },
  { fpr: 0.4, tpr: 0.97 },
  { fpr: 0.5, tpr: 0.98 },
  { fpr: 0.6, tpr: 0.99 },
  { fpr: 0.7, tpr: 0.99 },
  { fpr: 0.8, tpr: 1.0 },
  { fpr: 0.9, tpr: 1.0 },
  { fpr: 1.0, tpr: 1.0 }
];

export const confusionMatrix = {
  tp: 47,
  fp: 5,
  fn: 3,
  tn: 145
};

export const riskDistribution = [
  { name: 'Критический', value: 2, color: '#ef4444' },
  { name: 'Высокий', value: 8, color: '#f97316' },
  { name: 'Средний', value: 23, color: '#eab308' },
  { name: 'Низкий', value: 67, color: '#22c55e' }
];

export const apiRequestExample = {
  request_id: "550e8400-e29b-41d4-a716-446655440000",
  timestamp: "2026-12-11T10:30:00Z",
  model_type: "mastitis_risk_v1",
  animals: [
    {
      animal_id: 10045,
      inventory_number: "RU-2023-0891",
      days_in_milk: 145,
      parity: 2,
      features: {
        avg_daily_yield_liters: 28.5,
        yield_deviation_pct: -12.3,
        activity_index: 45.2,
        rumination_minutes: 380,
        avg_temperature_c: 39.1,
        milk_conductivity_ms: 5.8,
        somatic_cells_k_per_ml: 420
      }
    }
  ]
};

export const apiResponseExample = {
  request_id: "550e8400-e29b-41d4-a716-446655440000",
  model_version: "mastitis_risk_v1.2",
  predictions: [
    {
      animal_id: 10045,
      risk_class: "HIGH",
      probability: 0.87,
      top_contributing_features: ["milk_conductivity_ms", "yield_deviation_pct"],
      recommended_action: "Внеочередной ветеринарный осмотр. Отбор проб молока на мастит.",
      confidence_interval: [0.81, 0.92]
    }
  ],
  processing_time_ms: 45
};
