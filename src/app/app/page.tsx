import Link from "next/link";
import { ArrowRight, BookOpen, Bot, CheckCircle, Clock, Layers, PlayCircle, TrendingUp, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Приветствие */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 rounded-2xl shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Добро пожаловать в YesScript Platform</h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
            Единое пространство: интерактивные скрипты продаж для операторов, база знаний по книге «Разговор стоит денег» и AI-контроль звонков.
          </p>
        </div>
        <Link
          href="/app/scripts"
          className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition shadow"
        >
          <PlayCircle className="w-4 h-4 mr-2" />
          Запустить скрипт
        </Link>
      </div>

      {/* Быстрые карточки показателей */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Скрипты компании</span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">4 сценария</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Готовы к работе
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">AI-Аудит звонков</span>
            <Bot className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">142 звонка</div>
          <div className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Ср. балл соблюдения: 84%
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Книга Анны Есиковой</span>
            <BookOpen className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">Доступ активен</div>
          <div className="text-xs text-slate-500 mt-1">
            «Разговор стоит денег» + PDF
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Менеджеры в штате</span>
            <Users className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">6 операторов</div>
          <div className="text-xs text-slate-500 mt-1">
            Все работают по стандартам
          </div>
        </div>
      </div>

      {/* Быстрые действия */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Карточка скрипта */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 mb-2">
              <Layers className="w-4 h-4" />
              Плеер скрипта
            </div>
            <h3 className="text-lg font-bold text-slate-900">Скрипт первичного звонка (Медицина / Стоматология)</h3>
            <p className="mt-2 text-sm text-slate-600">
              Интерактивный сценарий разговора с быстрым блоком отработки возражений («Дорого», «Я подумаю», «Уже лечусь в другой клинике»).
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Обновлено: сегодня</span>
            <Link
              href="/app/scripts"
              className="inline-flex items-center text-sm font-semibold text-amber-600 hover:text-amber-700"
            >
              Открыть в плеере <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>

        {/* Карточка книги */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">
              <BookOpen className="w-4 h-4" />
              База знаний
            </div>
            <h3 className="text-lg font-bold text-slate-900">Книга «Разговор стоит денег» (Анна Есикова)</h3>
            <p className="mt-2 text-sm text-slate-600">
              Полный текст, чек-лист оценки звонка, шаблон входящего скрипта и карта возражений пациента для скачивания и изучения.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">Доступно: онлайн-чтение</span>
            <Link
              href="/app/book"
              className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Читать онлайн <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
