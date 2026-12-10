"use client";

import { useState } from "react";
import { AlertCircle, Bot, CheckCircle, FileAudio, Play, Sparkles, UploadCloud } from "lucide-react";

export default function AiAuditPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [completed, setCompleted] = useState(true);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Заголовок */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-2">
            <Bot className="w-3.5 h-3.5 text-blue-600" /> Нейросетевая речевая аналитика
          </div>
          <h1 className="text-2xl font-bold text-slate-900">AI-Контроль качества звонков</h1>
          <p className="text-sm text-slate-500 mt-1">
            Автоматическая транскрибация и оценка соблюдения стандартов скрипта по авторскому чек-листу Анны Есиковой.
          </p>
        </div>

        <button className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow">
          <UploadCloud className="w-4 h-4 mr-2" /> Загрузить аудиозапись
        </button>
      </div>

      {/* Пример разобранного звонка */}
      {completed && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Анализ звонка #1042
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                Первичный пациент: Консультация имплантолога (Менеджер: Дарья С.)
              </h2>
              <div className="text-xs text-slate-500 mt-1">Длительность: 03:42 • Дата: 10 декабря 2026 г.</div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-3xl font-black text-emerald-600">86 / 100</div>
                <div className="text-xs text-slate-500 font-medium">Общий балл по чек-листу</div>
              </div>
            </div>
          </div>

          {/* Чек-лист критериев Есиковой */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
              Оценка по контрольным точкам:
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Приветствие и захват инициативы</div>
                  <div className="text-xs text-slate-600 mt-1">
                    Стандарт соблюдён: названо имя, бренд клиники, оператор уточнила обращение и перехватила инициативу.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Выявление истинной боли пациента</div>
                  <div className="text-xs text-slate-600 mt-1">
                    Задано 3 открытых вопроса о предыдущем опыте и сопутствующих жалобах.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Отработка возражения «Дорого»</div>
                  <div className="text-xs text-slate-600 mt-1">
                    Была попытка объяснить состав услуги, но не озвучена рассрочка клиники. Рекомендуется повторить главу 3 книги.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Закрытие на целевое действие (Вилка времени)</div>
                  <div className="text-xs text-slate-600 mt-1">
                    Использована техника «Выбор без выбора» (завтра 11:30 или четверг 17:00). Пациент записан.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Рекомендации AI РОПу */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              <Sparkles className="w-4 h-4" />
              Резюме и персональная рекомендация для оператора:
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              «Отличная интонация и высокий уровень эмпатии. Для выхода на конверсию 95%+ рекомендуем Дарье отработать алгоритм присоединения при вопросе о стоимости перед озвучиванием сметы.»
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
