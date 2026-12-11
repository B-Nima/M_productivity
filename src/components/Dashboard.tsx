import { UserRole } from '../types';
import { kpiData, yieldHistory, healthAlerts, riskDistribution } from '../data/mockData';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { TrendingUp, TrendingDown, Droplets, DollarSign, AlertTriangle, HeartPulse } from 'lucide-react';

interface DashboardProps {
  role: UserRole;
}

export default function Dashboard({ role }: DashboardProps) {
  const kpiCards = [
    {
      title: 'Среднесуточный удой',
      value: `${kpiData.avgDailyYield} л`,
      change: '+2.3%',
      trend: 'up',
      icon: Droplets,
      color: 'bg-blue-500'
    },
    {
      title: 'Валовый надой (мес.)',
      value: `${kpiData.totalYield} т`,
      change: '+5.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-emerald-500'
    },
    {
      title: 'Коровы в охоте',
      value: `${kpiData.cowsInHeat}%`,
      change: '-1.2%',
      trend: 'down',
      icon: HeartPulse,
      color: 'bg-pink-500'
    },
    {
      title: 'Себестоимость 1 кг',
      value: `${kpiData.costPerKg} ₽`,
      change: '-3.4%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-amber-500'
    },
    {
      title: 'Индекс здоровья стада',
      value: `${kpiData.healthScore}%`,
      change: '+1.5%',
      trend: 'up',
      icon: HeartPulse,
      color: 'bg-red-500'
    },
    {
      title: 'Активные алерты',
      value: kpiData.alertCount.toString(),
      change: '+1',
      trend: 'down',
      icon: AlertTriangle,
      color: 'bg-orange-500'
    }
  ];

  const dailyYieldData = [
    { name: 'Корпус А', value: 1850 },
    { name: 'Корпус Б', value: 1420 },
    { name: 'Корпус В', value: 980 },
    { name: 'Корпус Г', value: 642 }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiCards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xs font-medium flex items-center gap-1 ${
                card.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {card.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            <p className="text-xs text-gray-500 mt-1">{card.title}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Yield Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Динамика удоев (факт vs прогноз ML)</h3>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">Loginom прогноз</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={yieldHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
              <Line type="monotone" dataKey="yield" stroke="#10b981" strokeWidth={2} name="Факт (л/сут)" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="predicted" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" name="Прогноз ML" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Распределение рисков по стаду</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Последние алерты (Loginom ML)</h3>
          <div className="space-y-3">
            {healthAlerts.map(alert => (
              <div key={alert.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className={`w-3 h-3 rounded-full ${
                  alert.riskClass === 'CRITICAL' ? 'bg-red-500' :
                  alert.riskClass === 'HIGH' ? 'bg-orange-500' :
                  alert.riskClass === 'MEDIUM' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{alert.animalName}</p>
                  <p className="text-xs text-gray-500">{alert.recommendedAction}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">{(alert.probability * 100).toFixed(0)}%</p>
                  <p className="text-xs text-gray-500">{alert.modelType}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Yield by Building */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Надой по корпусам (кг/день)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyYieldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} name="Надой (кг)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Role-specific info */}
      {role === 'veterinarian' && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
          <h4 className="font-semibold text-blue-800 mb-2">🩺 Режим ветеринарного врача</h4>
          <p className="text-sm text-blue-700">
            Отображаются расширенные медицинские данные: история вакцинаций, результаты анализов, 
            протоколы лечения. Доступ к ML-прогнозам заболеваний с детальными рекомендациями.
          </p>
        </div>
      )}
      {role === 'operator' && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
          <h4 className="font-semibold text-amber-800 mb-2">📋 Режим оператора / зоотехника</h4>
          <p className="text-sm text-amber-700">
            Отображаются данные по кормлению, рациону, перемещениям животных. 
            Задачи на текущую смену и статус выполнения операций.
          </p>
        </div>
      )}
    </div>
  );
}
