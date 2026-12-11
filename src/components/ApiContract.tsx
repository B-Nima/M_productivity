import { apiRequestExample, apiResponseExample } from '../data/mockData';
import { FileJson, ArrowRight, ArrowDown, Server, Database, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export default function ApiContract() {
  const [activeTab, setActiveTab] = useState<'request' | 'response' | 'sequence' | 'errors'>('request');
  const [showFormatted, setShowFormatted] = useState(true);

  const sequenceSteps = [
    { from: 'IoT Gateway', to: 'Backend (FastAPI)', msg: 'POST /api/v1/iot/telemetry', delay: '0ms' },
    { from: 'Backend', to: 'TimescaleDB', msg: 'INSERT INTO telemetry', delay: '5ms' },
    { from: 'Backend', to: 'Feature Aggregator', msg: 'Агрегация признаков (1ч окно)', delay: '100ms' },
    { from: 'Feature Aggregator', to: 'Loginom 7.4.1', msg: 'POST /api/v1/loginom/score', delay: '10ms' },
    { from: 'Loginom 7.4.1', to: 'Backend', msg: 'POST /api/v1/loginom/prediction (webhook)', delay: '45ms' },
    { from: 'Backend', to: 'PostgreSQL', msg: 'INSERT INTO predictions', delay: '3ms' },
    { from: 'Backend', to: 'WebSocket', msg: 'Push alert to UI', delay: '2ms' },
    { from: 'WebSocket', to: 'UI Dashboard', msg: 'Обновление алертов', delay: '1ms' }
  ];

  const errorScenarios = [
    {
      code: '503',
      title: 'Loginom недоступен',
      description: 'Сервис Loginom 7.4.1 не отвечает в течение 5 секунд',
      solution: 'Fallback: использование кешированных прогнозов (TTL 24ч). Если кеш устарел — переход на rule-based систему.',
      icon: Server
    },
    {
      code: '422',
      title: 'Аномалии в IoT-данных',
      description: 'Температура 50°C или активность 0 при статусе "активна"',
      solution: 'Фильтрация выбросов (IQR метод) до отправки в Loginom. Запись в dead_letter_queue для анализа.',
      icon: AlertCircle
    },
    {
      code: '408',
      title: 'Таймаут запроса',
      description: 'Ответ от Loginom не получен за 10 секунд',
      solution: 'Retry с exponential backoff (3 попытки). При исчерпании — fallback на кеш.',
      icon: Clock
    },
    {
      code: '400',
      title: 'Ошибка валидации схемы',
      description: 'JSON не соответствует OpenAPI-спецификации',
      solution: 'Возврат детального error-сообщения с указанием поля и ожидаемого типа. Логирование для отладки.',
      icon: FileJson
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-2">
          <FileJson className="w-8 h-8 text-indigo-600" />
          <div>
            <h2 className="text-xl font-bold text-gray-800">API-контракт интеграции с Loginom 7.4.1</h2>
            <p className="text-sm text-gray-500">OpenAPI 3.0 спецификация • JSON Schema валидация • Batch & Stream scoring</p>
          </div>
        </div>
      </div>

      {/* Endpoints Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold bg-blue-600 text-white px-2 py-0.5 rounded">POST</span>
            <code className="text-sm font-mono text-blue-800">/api/v1/loginom/score</code>
          </div>
          <p className="text-sm text-blue-700">Запрос из БД в Loginom — передача агрегированных признаков для скоринга</p>
          <div className="mt-2 flex gap-2">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Batch scoring</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Stream scoring</span>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold bg-green-600 text-white px-2 py-0.5 rounded">POST</span>
            <code className="text-sm font-mono text-green-800">/api/v1/loginom/prediction</code>
          </div>
          <p className="text-sm text-green-700">Ответ от Loginom (webhook) — результаты прогнозирования</p>
          <div className="mt-2 flex gap-2">
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Webhook callback</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Async response</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('request')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'request' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Запрос (Feature Vector)
          </button>
          <button
            onClick={() => setActiveTab('response')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'response' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Ответ (Prediction)
          </button>
          <button
            onClick={() => setActiveTab('sequence')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'sequence' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Sequence Diagram
          </button>
          <button
            onClick={() => setActiveTab('errors')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'errors' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Обработка ошибок
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'request' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">POST /api/v1/loginom/score</h3>
                <button
                  onClick={() => setShowFormatted(!showFormatted)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded transition-colors"
                >
                  {showFormatted ? 'Raw JSON' : 'Formatted'}
                </button>
              </div>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed">
                {JSON.stringify(apiRequestExample, null, 2)}
              </pre>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">JSON Schema (входные данные)</h4>
                  <pre className="text-xs text-gray-600 font-mono overflow-x-auto">
{`{
  "type": "object",
  "required": ["request_id", "timestamp", "model_type", "animals"],
  "properties": {
    "request_id": { "type": "string", "format": "uuid" },
    "timestamp": { "type": "string", "format": "date-time" },
    "model_type": { "type": "string", "enum": ["mastitis_risk_v1", "ketosis_risk_v1", "yield_forecast_v1"] },
    "animals": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["animal_id", "features"],
        "properties": {
          "animal_id": { "type": "integer" },
          "features": { "type": "object" }
        }
      }
    }
  }
}`}
                  </pre>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Описание полей</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li><code className="bg-gray-200 px-1 rounded">request_id</code> — UUID запроса для трекинга</li>
                    <li><code className="bg-gray-200 px-1 rounded">timestamp</code> — время формирования (ISO 8601)</li>
                    <li><code className="bg-gray-200 px-1 rounded">model_type</code> — тип модели для скоринга</li>
                    <li><code className="bg-gray-200 px-1 rounded">animals</code> — массив животных с признаками</li>
                    <li><code className="bg-gray-200 px-1 rounded">features</code> — агрегированные признаки</li>
                    <li><code className="bg-gray-200 px-1 rounded">days_in_milk</code> — дни лактации</li>
                    <li><code className="bg-gray-200 px-1 rounded">parity</code> — номер отёла</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'response' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">POST /api/v1/loginom/prediction (webhook)</h3>
              </div>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed">
                {JSON.stringify(apiResponseExample, null, 2)}
              </pre>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">JSON Schema (ответ)</h4>
                  <pre className="text-xs text-gray-600 font-mono overflow-x-auto">
{`{
  "type": "object",
  "required": ["request_id", "model_version", "predictions"],
  "properties": {
    "request_id": { "type": "string", "format": "uuid" },
    "model_version": { "type": "string" },
    "predictions": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["animal_id", "risk_class", "probability"],
        "properties": {
          "animal_id": { "type": "integer" },
          "risk_class": { "type": "string", "enum": ["CRITICAL","HIGH","MEDIUM","LOW"] },
          "probability": { "type": "number", "minimum": 0, "maximum": 1 },
          "confidence_interval": {
            "type": "array",
            "items": { "type": "number" },
            "minItems": 2, "maxItems": 2
          }
        }
      }
    },
    "processing_time_ms": { "type": "integer" }
  }
}`}
                  </pre>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">HTTP коды ответов</h4>
                  <ul className="text-xs text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded font-mono">200</span>
                      Успешная обработка, прогноз возвращён
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-mono">202</span>
                      Принято, асинхронная обработка (webhook later)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-mono">400</span>
                      Ошибка валидации JSON-схемы
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-mono">422</span>
                      Аномалии в данных (выбросы)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-mono">503</span>
                      Модель недоступна / перегружена
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sequence' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Диаграмма последовательностей</h3>
              <p className="text-sm text-gray-500 mb-6">Взаимодействие: БД → Бэкенд → Loginom → Бэкенд → UI</p>
              
              {/* Sequence Diagram Visual */}
              <div className="relative">
                {/* Actors */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Database className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-xs font-medium text-gray-700">IoT / TimescaleDB</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Server className="w-6 h-6 text-emerald-600" />
                    </div>
                    <p className="text-xs font-medium text-gray-700">Backend (FastAPI)</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <FileJson className="w-6 h-6 text-purple-600" />
                    </div>
                    <p className="text-xs font-medium text-gray-700">Loginom 7.4.1</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg">🖥️</span>
                    </div>
                    <p className="text-xs font-medium text-gray-700">UI Dashboard</p>
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  {sequenceSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <span className="w-6 h-6 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      <div className="flex-1 flex items-center gap-2 text-sm">
                        <span className="font-medium text-gray-700 min-w-[120px]">{step.from}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="font-medium text-gray-700 min-w-[120px]">{step.to}</span>
                      </div>
                      <code className="text-xs bg-white border px-2 py-1 rounded font-mono text-gray-600 hidden md:block">
                        {step.msg}
                      </code>
                      <span className="text-xs text-gray-400 flex-shrink-0">{step.delay}</span>
                    </div>
                  ))}
                </div>

                {/* Total time */}
                <div className="mt-4 p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-center">
                  <p className="text-sm text-indigo-700">
                    Общее время end-to-end: <strong>~166 мс</strong> (от IoT до отображения в UI)
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'errors' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Анализ ошибок и стратегии отказоустойчивости</h3>
              <div className="space-y-4">
                {errorScenarios.map((error, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <error.icon className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded">HTTP {error.code}</span>
                          <h4 className="text-sm font-semibold text-gray-800">{error.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{error.description}</p>
                        <div className="bg-green-50 border border-green-200 rounded p-2">
                          <p className="text-xs text-green-700">
                            <strong>Решение:</strong> {error.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Drift Warning */}
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <h4 className="text-sm font-semibold text-amber-800 mb-2">📊 Data Drift мониторинг</h4>
                <p className="text-sm text-amber-700">
                  Для обнаружения дрейфа данных реализован ежечасный расчёт PSI (Population Stability Index) 
                  для каждого признака. При PSI &gt; 0.2 — автоматическое уведомление и рекомендация переобучения модели.
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="text-center p-2 bg-white rounded">
                    <p className="text-xs text-gray-500">PSI &lt; 0.1</p>
                    <p className="text-sm font-bold text-green-600">Норма</p>
                  </div>
                  <div className="text-center p-2 bg-white rounded">
                    <p className="text-xs text-gray-500">PSI 0.1-0.2</p>
                    <p className="text-sm font-bold text-yellow-600">Внимание</p>
                  </div>
                  <div className="text-center p-2 bg-white rounded">
                    <p className="text-xs text-gray-500">PSI &gt; 0.2</p>
                    <p className="text-sm font-bold text-red-600">Переобучить</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Architecture Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Архитектура интеграции</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Batch Scoring</h4>
            <p className="text-xs text-blue-700">
              Пакетная обработка: раз в час агрегация признаков по всем животным, 
              отправка единого запроса в Loginom. Подходит для плановых прогнозов.
            </p>
            <span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded mt-2 inline-block">Режим: Пакетный</span>
          </div>
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Stream Scoring</h4>
            <p className="text-xs text-purple-700">
              Потоковая обработка: мгновенный скоринг при получении критических 
              отклонений от IoT-датчиков. Для real-time алертов.
            </p>
            <span className="text-xs bg-purple-200 text-purple-800 px-2 py-0.5 rounded mt-2 inline-block">Режим: Потоковый</span>
          </div>
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <h4 className="font-semibold text-emerald-800 mb-2">Обоснование выбора</h4>
            <p className="text-xs text-emerald-700">
              Loginom 7.4.1 поддерживает оба режима. Batch — для ежедневных отчётов, 
              Stream — для критических алертов (мастит, кетоз).
            </p>
            <span className="text-xs bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded mt-2 inline-block">Гибридный подход</span>
          </div>
        </div>
      </div>
    </div>
  );
}
