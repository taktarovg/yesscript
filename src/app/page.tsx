import Link from "next/link";
import { ArrowRight, Bot, BookOpen, Layers, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Шапка */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight text-slate-900">
              YES<span className="text-amber-600">SCRIPT</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
              Platform 2.0
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#solutions" className="hover:text-amber-600 transition">
              Решения
            </Link>
            <Link href="/app/scripts" className="hover:text-amber-600 transition">
              Скрипты
            </Link>
            <Link href="/app/book" className="hover:text-amber-600 transition">
              Книга «Разговор стоит денег»
            </Link>
            <Link href="/app/ai-audit" className="hover:text-amber-600 transition">
              AI-Аудит звонков
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition"
            >
              Личный кабинет
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28 bg-gradient-to-b from-amber-50/50 via-white to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Новая независимая цифровая платформа Анны Есиковой
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                Интерактивные скрипты,{" "}
                <span className="text-amber-600">AI-агенты</span> и система роста продаж
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed">
                Больше не нужно зависеть от сторонних сервисов. Платформа объединяет авторскую методологию, интерактивный плеер скриптов для операторов, книгу «Разговор стоит денег» и автоматический контроль звонков нейросетями.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/app"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-md hover:shadow-lg transition"
                >
                  Перейти в Личный кабинет
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/app/book"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl shadow-sm transition"
                >
                  <BookOpen className="w-5 h-5 mr-2 text-amber-600" />
                  Читать фрагмент книги
                </Link>
              </div>
            </div>

            {/* Метрики */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-3xl font-black text-slate-900">100+</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Внедрённых проектов</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-3xl font-black text-amber-600">+35%</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Средний рост конверсии</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-3xl font-black text-slate-900">100%</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Контроль качества звонков</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                <div className="text-3xl font-black text-slate-900">0</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Зависимости от чужого ПО</div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Ключевых направления */}
        <section id="solutions" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                Единая среда продаж для руководителя и менеджеров
              </h2>
              <p className="mt-3 text-slate-600">
                Каждый модуль закрывает критический этап воронки — от обучения новичков до контроля стандартов каждого звонка.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Карточка 1 */}
              <div className="p-6 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition group">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Интерактивные скрипты</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Быстрый плеер диалогов для операторов: удобная навигация, готовые кнопки сложных возражений, интеграция с CRM.
                </p>
                <Link href="/app/scripts" className="mt-4 inline-flex items-center text-sm font-semibold text-amber-600 hover:text-amber-700">
                  Открыть скрипты <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              {/* Карточка 2 */}
              <div className="p-6 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">AI-Аудит звонков</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Искусственный интеллект автоматически слушает записи звонков и ставит объективную оценку по авторскому чек-листу Есиковой.
                </p>
                <Link href="/app/ai-audit" className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                  Попробовать аудит <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              {/* Карточка 3 */}
              <div className="p-6 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition group">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Книга и база знаний</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Электронная версия бестселлера «Разговор стоит денег» прямо в личном кабинете с практическими шаблонами и чек-листами.
                </p>
                <Link href="/app/book" className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                  Читать книгу <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              {/* Карточка 4 */}
              <div className="p-6 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition group">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5 group-hover:scale-110 transition">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Обучение и LMS</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Аттестация менеджеров, треки онбординга новых сотрудников и тестирование знаний скриптов в одном кабинете.
                </p>
                <Link href="/app" className="mt-4 inline-flex items-center text-sm font-semibold text-purple-600 hover:text-purple-700">
                  Кабинет обучения <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Подвал */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="text-white text-xl font-bold">YES<span className="text-amber-500">SCRIPT</span></div>
            <p className="text-xs text-slate-500 mt-1">
              © {new Date().getFullYear()} ИП Есикова А. В. Все права защищены.
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="hover:text-white transition">Конфиденциальность</Link>
            <Link href="/oferta" className="hover:text-white transition">Оферта</Link>
            <Link href="/app" className="text-amber-400 hover:text-amber-300 font-medium">Вход в платформу</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
