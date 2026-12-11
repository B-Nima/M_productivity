import { UserRole } from '../types';
import { animals, lactationCurves, milkingRecords, healthAlerts, iotReadings } from '../data/mockData';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area
} from 'recharts';
import { Activity, Thermometer, Droplets, Heart, Calendar, MapPin, BrainCircuit, AlertTriangle } from 'lucide-react';

interface AnimalCardProps {
  animalId: number;
  role: UserRole;
}

export default function AnimalCard({ animalId, role }: AnimalCardProps) {
  const animal = animals.find(a => a.id === animalId) || animals[0];
  const animalAlerts = healthAlerts.filter(a => a.animalId === animalId);
  const animalMilking = milkingRecords.filter(m => m.animalId === animalId);

  const iotActivityData = iotReadings.map(r => ({
    time: new Date(r.timestamp).getHours() + ':00',
    activity: Math.round(r.value),
    rumination: Math.round(350 + Math.random() * 80)
  }));

  return (
    <div className="space-y-6">
      {/* Animal Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center">
              <span className="text-3xl">🐄</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{animal.inventoryNumber}</h2>
              <p className="text-sm text-gray-500">RFID: {animal.rfid}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  animal.status === 'active' ? 'bg-green-100 text-green-700' :
                  animal.status === 'sick' ? 'bg-red-100 text-red-700' :
                  animal.status === 'dry' ? 'bg-gray-100 text-gray-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {animal.status === 'active' ? 'Активна' :
                   animal.status === 'sick' ? 'На лечении' :
                   animal.status === 'dry' ? 'Запущена' : 'Выбыла'}
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {animal.location}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-lg font-bold text-gray-800">{animal.breed}</p>
              <p className="text-xs text-gray-500">Порода</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-lg font-bold text-gray-800">{animal.parity}</p>
              <p className="text-xs text-gray-500">Отёл</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-lg font-bold text-gray-800">{animal.daysInMilk}</p>
              <p className="text-xs text-gray-500">Дней лактации</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-lg font-bold text-emerald-600">{animal.avgDailyYield} л</p>
              <p className="text-xs text-gray-500">Ср. удой/сут</p>
            </div>
          </div>
        </div>
      </div>

      {/* ML Prediction Block */}
      {animalAlerts.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-red-800">ML-прогноз (Loginom 7.4.1)</h3>
            <span className="text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full ml-2">Обновлено 10:30</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {animalAlerts.map(alert => (
              <div key={alert.id} className="bg-white rounded-lg p-4 border border-red-100">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    alert.riskClass === 'CRITICAL' ? 'bg-red-500 text-white' :
                    alert.riskClass === 'HIGH' ? 'bg-orange-500 text-white' :
                    'bg-yellow-500 text-white'
                  }`}>
                    {alert.riskClass}
                  </span>
                  <span className="text-2xl font-bold text-gray-800">{(alert.probability * 100).toFixed(0)}%</span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{alert.recommendedAction}</p>
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Ключевые признаки:</p>
                  <div className="flex flex-wrap gap-1">
                    {alert.topFeatures.map((f, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">
                        {f.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Доверительный интервал: [{(alert.confidenceInterval[0] * 100).toFixed(0)}% - {(alert.confidenceInterval[1] * 100).toFixed(0)}%]
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lactation Curve */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Лактационная кривая</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lactationCurves}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} label={{ value: 'День лактации', position: 'bottom', fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} label={{ value: 'л/сут', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="yield" stroke="#10b981" strokeWidth={2} name="Факт" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="predicted" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" name="Прогноз ML" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* IoT Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Телеметрия IoT (24ч)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={iotActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="activity" stroke="#3b82f6" fill="#3b82f620" name="Активность (шаги/ч)" />
              <Area type="monotone" dataKey="rumination" stroke="#f59e0b" fill="#f59e0b20" name="Жвачка (мин)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Milking History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">История доений</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Дата/Время</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Объём (л)</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Жир (%)</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Белок (%)</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">СОЕ (тыс/мл)</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Проводимость (мСм)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {animalMilking.map(record => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {new Date(record.timestamp).toLocaleString('ru-RU')}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{record.volumeLiters}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{record.fatPercent}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{record.proteinPercent}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${record.somaticCells > 500 ? 'text-red-600' : 'text-gray-700'}`}>
                      {record.somaticCells}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${record.conductivityMs > 5.5 ? 'text-red-600' : 'text-gray-700'}`}>
                      {record.conductivityMs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Genealogy Block */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Генеалогия</h3>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">Отец</p>
            <p className="text-sm font-bold text-blue-800">BWS Goldwyn-ET</p>
            <p className="text-xs text-blue-600">INA: 124578</p>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-lg border-2 border-emerald-400">
            <p className="text-xs text-emerald-600 mb-1">Животное</p>
            <p className="text-sm font-bold text-emerald-800">{animal.inventoryNumber}</p>
            <p className="text-xs text-emerald-600">RFID: {animal.rfid.slice(-6)}</p>
          </div>
          <div className="text-center p-4 bg-pink-50 rounded-lg border border-pink-200">
            <p className="text-xs text-pink-600 mb-1">Мать</p>
            <p className="text-sm font-bold text-pink-800">RU-2019-0445</p>
            <p className="text-xs text-pink-600">Удой: 9850 кг</p>
          </div>
        </div>
      </div>
    </div>
  );
}
