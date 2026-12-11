import { useState } from 'react';
import { UserRole } from '../types';
import Dashboard from './Dashboard';
import HealthMonitor from './HealthMonitor';
import AnimalCard from './AnimalCard';
import PredictiveAnalytics from './PredictiveAnalytics';
import ApiContract from './ApiContract';
import {
  LayoutDashboard,
  Heart,
  Beef,
  BrainCircuit,
  FileJson,
  Menu,
  X,
  Bell,
  User,
  Activity
} from 'lucide-react';
import { animals, healthAlerts } from '../data/mockData';

type Page = 'dashboard' | 'health' | 'animal' | 'analytics' | 'api' | 'settings';

const roleLabels: Record<UserRole, string> = {
  manager: 'Управляющий фермой',
  veterinarian: 'Ветеринарный врач',
  operator: 'Оператор / Зоотехник'
};

export default function Layout() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [currentRole, setCurrentRole] = useState<UserRole>('manager');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedAnimalId, setSelectedAnimalId] = useState<number>(10045);
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems = [
    { id: 'dashboard' as Page, label: 'Дашборд', icon: LayoutDashboard },
    { id: 'health' as Page, label: 'Мониторинг здоровья', icon: Heart },
    { id: 'animal' as Page, label: 'Карточка животного', icon: Beef },
    { id: 'analytics' as Page, label: 'Предиктивная аналитика', icon: BrainCircuit },
    { id: 'api' as Page, label: 'API-контракт Loginom', icon: FileJson },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard role={currentRole} />;
      case 'health':
        return <HealthMonitor role={currentRole} />;
      case 'animal':
        return <AnimalCard animalId={selectedAnimalId} role={currentRole} />;
      case 'analytics':
        return <PredictiveAnalytics />;
      case 'api':
        return <ApiContract />;
      default:
        return <Dashboard role={currentRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-emerald-900 to-emerald-800 text-white transition-all duration-300 flex flex-col shadow-xl`}>
        <div className="p-4 flex items-center gap-3 border-b border-emerald-700">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-sm leading-tight">МолочнаяФерма</h1>
              <p className="text-xs text-emerald-300">Мониторинг v2.0</p>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all ${
                currentPage === item.id
                  ? 'bg-emerald-700/50 border-r-4 border-emerald-400 text-white'
                  : 'text-emerald-200 hover:bg-emerald-700/30 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Role Selector */}
        {sidebarOpen && (
          <div className="p-4 border-t border-emerald-700">
            <label className="text-xs text-emerald-300 mb-2 block">Роль пользователя</label>
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className="w-full bg-emerald-700 border border-emerald-600 rounded px-2 py-1.5 text-sm text-white"
            >
              <option value="manager">Управляющий</option>
              <option value="veterinarian">Ветеринар</option>
              <option value="operator">Оператор</option>
            </select>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {navItems.find(n => n.id === currentPage)?.label}
              </h2>
              <p className="text-xs text-gray-500">{roleLabels[currentRole]}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 hover:bg-gray-100 rounded-lg relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {healthAlerts.filter(a => a.riskClass === 'CRITICAL' || a.riskClass === 'HIGH').length}
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-xl border z-50">
                  <div className="p-3 border-b font-semibold text-sm">Алерты здоровья</div>
                  {healthAlerts.slice(0, 4).map(alert => (
                    <div
                      key={alert.id}
                      className="p-3 border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        setSelectedAnimalId(alert.animalId);
                        setCurrentPage('animal');
                        setShowNotifications(false);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{alert.animalName}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          alert.riskClass === 'CRITICAL' ? 'bg-red-100 text-red-700' :
                          alert.riskClass === 'HIGH' ? 'bg-orange-100 text-orange-700' :
                          alert.riskClass === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {alert.riskClass}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{alert.recommendedAction}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* User Info */}
            <div className="flex items-center gap-2 pl-3 border-l">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-700">Иванов И.И.</p>
                <p className="text-xs text-gray-500">{roleLabels[currentRole]}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
