import { rocCurveData, confusionMatrix, riskDistribution, yieldHistory } from '../data/mockData';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { BrainCircuit, TrendingUp, Target, BarChart3 } from 'lucide-react';

export default function PredictiveAnalytics() {
  const modelMetrics = [
    { name: 'Мастит (risk_v1)', accuracy: 0.94, auc: 0.96, precision: 0.91, recall: 0.93, f1: 0.92 },
    { name: 'Кетоз (risk_v1)', accuracy: 0.89, auc: 0.91, precision: 0.87, recall: 0.85, f1: 0.86 },
    { name: 'Хромота (risk_v1)', accuracy: 0.86, auc: 0.88, precision: 0.82, recall: 0.80, f1: 0.81 },
    { name: 'Прогноз удоя', accuracy: 0.92, auc: 0.94, precision: 0.90, recall: 0.91, f1: 0.90 }
  ];

  const dataDriftData = [
    { feature: 'Удой', current: 27.3, training: 26.8, drift: 1.9 },
    { feature: 'Активность', current: 45.2, training: 48.1, drift: -6.0 },
    { feature: 'Жвачка', current: 380, training: 395, drift: -3.8 },
    { feature: 'Темп.', current: 39.1, training: 38.8, drift: 0.8 },
    { feature: 'Провод.', current: 5.8, training: 5.2, drift: 11.5 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <BrainCircuit className="w-8 h-8" />
          <div>
            <h2 className="text-xl font-bold">Блок предиктивной аналитики</h2>
            <p className="text-indigo-200 text-sm">Результаты работы ML-моделей Loginom 7.4.1</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-2xl font-bold">4</p>
            <p className="text-xs text-indigo-200">Активных моделей</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-2xl font-bold">200</p>
            <p className="text-xs text-indigo-200">Прогнозов/день</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-2xl font-bold">45мс</p>
            <p className="text-xs text-indigo-200">Ср. время ответа</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-2xl font-bold">99.2%</p>
            <p className="text-xs text-indigo-200">Uptime сервиса</p>
          </div>
        </div>
      </div>

      {/* Model Metrics Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Метрики моделей Loginom</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Модель</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Accuracy</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">AUC-ROC</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Precision</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Recall</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">F1-Score</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {modelMetrics.map((model, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{model.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{(model.accuracy * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{(model.auc * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{(model.precision * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{(model.recall * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{(model.f1 * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Активна</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ROC Curve & Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROC Curve */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-800">ROC-кривая (Мастит v1)</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={rocCurveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="fpr" tick={{ fontSize: 11 }} label={{ value: 'FPR (False Positive Rate)', position: 'bottom', fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} label={{ value: 'TPR (True Positive Rate)', angle: -90, position: 'insideLeft', fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="tpr" stroke="#6366f1" strokeWidth={3} dot={false} name="ROC" />
              <Line type="monotone" dataKey="fpr" stroke="#d1d5db" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Случайный классификатор" />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-center text-sm text-gray-500 mt-2">AUC = 0.96 — отличное качество модели</p>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-800">Матрица ошибок (Мастит v1)</h3>
          </div>
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-2 gap-2 w-64">
              <div className="bg-green-100 border-2 border-green-300 rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-green-700">{confusionMatrix.tp}</p>
                <p className="text-xs text-green-600 mt-1">TP (Верно +)</p>
              </div>
              <div className="bg-red-100 border-2 border-red-300 rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-red-700">{confusionMatrix.fp}</p>
                <p className="text-xs text-red-600 mt-1">FP (Ложно +)</p>
              </div>
              <div className="bg-orange-100 border-2 border-orange-300 rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-orange-700">{confusionMatrix.fn}</p>
                <p className="text-xs text-orange-600 mt-1">FN (Ложно -)</p>
              </div>
              <div className="bg-blue-100 border-2 border-blue-300 rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-blue-700">{confusionMatrix.tn}</p>
                <p className="text-xs text-blue-600 mt-1">TN (Верно -)</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Accuracy: <span className="font-bold">{((confusionMatrix.tp + confusionMatrix.tn) / (confusionMatrix.tp + confusionMatrix.fp + confusionMatrix.fn + confusionMatrix.tn) * 100).toFixed(1)}%</span>
              {' | '}
              Precision: <span className="font-bold">{(confusionMatrix.tp / (confusionMatrix.tp + confusionMatrix.fp) * 100).toFixed(1)}%</span>
              {' | '}
              Recall: <span className="font-bold">{(confusionMatrix.tp / (confusionMatrix.tp + confusionMatrix.fn) * 100).toFixed(1)}%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Data Drift Monitoring */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">Мониторинг дрейфа данных (Data Drift)</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">Сравнение распределений признаков в продуктивной БД vs обучающая выборка Loginom</p>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={dataDriftData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="feature" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} label={{ value: 'Отклонение (%)', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="drift" fill="#6366f1" name="Дрейф (%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>Внимание:</strong> Признак «Электропроводность молока» показывает дрейф 11.5% — рекомендуется переобучение модели мастита.
          </p>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Распределение прогнозов по стаду (100 голов)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col justify-center space-y-3">
            {riskDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <span className="text-sm font-bold text-gray-800">{item.value} гол.</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(item.value / 100) * 100}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
