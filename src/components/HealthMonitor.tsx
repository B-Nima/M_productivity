import { UserRole } from '../types';
import { healthAlerts } from '../data/mockData';
import { AlertTriangle, CheckCircle, Clock, Filter, Search } from 'lucide-react';
import { useState } from 'react';

interface HealthMonitorProps {
  role: UserRole;
}

export default function HealthMonitor({ role }: HealthMonitorProps) {
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = healthAlerts.filter(alert => {
    if (filter !== 'all' && alert.riskClass !== filter) return false;
    if (searchQuery && !alert.animalName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const riskColors: Record<string, string> = {
    CRITICAL: 'bg-red-50 border-red-200 text-red-800',
    HIGH: 'bg-orange-50 border-orange-200 text-orange-800',
    MEDIUM: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    LOW: 'bg-green-50 border-green-200 text-green-800'
  };

  const riskBadgeColors: Record<string, string> = {
    CRITICAL: 'bg-red-500',
    HIGH: 'bg-orange-500',
    MEDIUM: 'bg-yellow-500',
    LOW: 'bg-green-500'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Мониторинг здоровья стада</h2>
          <p className="text-sm text-gray-500">Результаты прогнозирования Loginom 7.4.1 • Обновлено: 11.12.2026 10:30</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по инв. номеру..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Все уровни риска</option>
            <option value="CRITICAL">Критический</option>
            <option value="HIGH">Высокий</option>
            <option value="MEDIUM">Средний</option>
            <option value="LOW">Низкий</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-red-700">{healthAlerts.filter(a => a.riskClass === 'CRITICAL').length}</p>
          <p className="text-xs text-red-600 mt-1">Критические</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-orange-700">{healthAlerts.filter(a => a.riskClass === 'HIGH').length}</p>
          <p className="text-xs text-orange-600 mt-1">Высокий риск</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-yellow-700">{healthAlerts.filter(a => a.riskClass === 'MEDIUM').length}</p>
          <p className="text-xs text-yellow-600 mt-1">Средний риск</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-green-700">{healthAlerts.filter(a => a.riskClass === 'LOW').length}</p>
          <p className="text-xs text-green-600 mt-1">Низкий риск</p>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Инв. номер</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Уровень риска</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Вероятность</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Модель</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Ключевые признаки</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Рекомендация</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAlerts.map(alert => (
                <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${riskBadgeColors[alert.riskClass]}`} />
                      <span className="text-sm font-medium text-gray-800">{alert.animalName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${riskColors[alert.riskClass]}`}>
                      {alert.riskClass === 'CRITICAL' ? 'Критический' :
                       alert.riskClass === 'HIGH' ? 'Высокий' :
                       alert.riskClass === 'MEDIUM' ? 'Средний' : 'Низкий'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            alert.probability > 0.8 ? 'bg-red-500' :
                            alert.probability > 0.5 ? 'bg-orange-500' :
                            alert.probability > 0.3 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${alert.probability * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{(alert.probability * 100).toFixed(0)}%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      ДИ: [{(alert.confidenceInterval[0] * 100).toFixed(0)}-{(alert.confidenceInterval[1] * 100).toFixed(0)}%]
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded font-mono">
                      {alert.modelType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {alert.topFeatures.map((f, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono">
                          {f.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-gray-600 max-w-xs">{alert.recommendedAction}</p>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition-colors">
                      Подробнее
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* IoT Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Статус IoT-датчиков</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800">Ошейники</p>
              <p className="text-xs text-green-600">198/200 онлайн</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800">Болюсы</p>
              <p className="text-xs text-green-600">195/200 онлайн</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800">Счетчики молока</p>
              <p className="text-xs text-green-600">12/12 онлайн</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Задержка данных</p>
              <p className="text-xs text-yellow-600">~2.3 сек (норма)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
