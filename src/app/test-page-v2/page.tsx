"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  PhoneCall,
  Sparkles,
  BookOpen,
  Users,
  ShieldCheck,
  TrendingUp,
  Play,
  FileText,
  BarChart3,
  Bot,
  Layers,
  ChevronRight,
  AlertTriangle,
  Clock,
  Coins,
  Headphones,
  Award,
  Lock,
  Compass
} from "lucide-react";

export default function TestPageV2() {
  const [activeTab, setActiveTab] = useState<"medical" | "b2b" | "realty" | "edtech">("medical");
  const [calculatorCalls, setCalculatorCalls] = useState(300);
  const [calculatorLeadCost, setCalculatorLeadCost] = useState(1500);
  const [calculatorCurrentConv, setCalculatorCurrentConv] = useState(18);

  // Калькулятор потерь бюджета
  const currentDeals = Math.round((calculatorCalls * calculatorCurrentConv) / 100);
  const optimizedConv = Math.min(calculatorCurrentConv + 12, 50);
  const optimizedDeals = Math.round((calculatorCalls * optimizedConv) / 100);
  const extraDeals = optimizedDeals - currentDeals;
  const wastedBudget = Math.round((calculatorCalls - currentDeals) * calculatorLeadCost * 0.28);

  const [leadForm, setLeadForm] = useState({ name: "", phone: "", industry: "medical", pain: "слив_на_цене" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadForm.name,
          phone: leadForm.phone,
          source: `Версия V2 (/test-page-v2) - Ниша: ${leadForm.industry}`,
          message: `Запрос на аудит потерь. Боль клиента: ${leadForm.pain}. Ниша: ${leadForm.industry}`,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] font-sans antialiased selection:bg-slate-900 selection:text-white">
      {/* 1. Хедер: Лаконичный, строгий, фокус на продукт и решение */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 border-b border-black/[0.06] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg tracking-wider transition-transform group-hover:scale-95">
              Y
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-slate-900 flex items-center gap-1.5">
                YesScript <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono font-medium">B2B Platform</span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wide uppercase">Управление конверсией и речевой аналитикой</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600">
            <a href="#pains" className="hover:text-slate-900 transition-colors">Куда уходят лиды</a>
            <a href="#solutions" className="hover:text-slate-900 transition-colors">Решения по отраслям</a>
            <a href="#calculator" className="hover:text-slate-900 transition-colors">Калькулятор потерь</a>
            <a href="#platform" className="hover:text-slate-900 transition-colors">Архитектура платформы</a>
            <a href="#roi" className="hover:text-slate-900 transition-colors">Эффект для бизнеса</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/app/scripts"
              className="hidden sm:inline-flex items-center gap-2 text-[13px] font-medium text-slate-700 hover:text-slate-900 px-3.5 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
              Демо плеера
            </Link>
            <a
              href="#audit-form"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-[13px] font-medium bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-sm"
            >
              Найти утечки в звонках
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section: Прямое попадание в главную боль владельца */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/70 text-amber-900 text-[12px] font-medium mb-6">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              До 42% рекламного бюджета компании сгорает на этапе входящего звонка
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.14]">
              Перестаньте оплачивать трафик, который менеджеры <span className="text-rose-600 font-medium">сливают за первые 30 секунд.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl">
              Единая система для коммерческих директоров и собственников: интерактивные сценарии диалогов, защита маржинальности, автоматический AI-контроль 100% звонков и ввод новых сотрудников за 3 дня.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#audit-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-[15px] font-medium hover:bg-slate-800 transition-all shadow-sm group"
              >
                Проверить свои звонки на утечки клиентов
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-[15px] font-medium hover:bg-slate-50 transition-all"
              >
                Рассчитать потери компании
              </a>
            </div>

            {/* Метрики платформы */}
            <div className="mt-12 pt-10 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">+18–34%</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">рост конверсии первого звонка</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">3 дня</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">выход стажера на выполнение плана</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">100%</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">контроль записей без ручной рутины</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">0 ₽</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">дополнительных затрат на рекламу</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Диагностика системных сбоев: 4 симптома, с которыми сталкивается каждый бизнес */}
      <section id="pains" className="py-22 bg-white border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Системные сбои</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              С какими проблемами в продажах ежедневно мирится бизнес
            </p>
            <p className="mt-3 text-slate-600 text-base">
              Пока маркетинг привлекает заявки по растущей цене, отдел продаж теряет сделки на предсказуемых речевых ошибках.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.06] hover:border-black/[0.12] transition-all">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/60 text-rose-600 flex items-center justify-center mb-5">
                <XCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Синдром «Справочного бюро»</h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Клиент звонит: «Сколько стоит?». Менеджер просто называет цену из прайса и молчит. Клиент говорит «Спасибо, я подумаю» и уходит сравнивать дальше.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.06] hover:border-black/[0.12] transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 text-amber-700 flex items-center justify-center mb-5">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">«Кладбище» КП и мессенджеров</h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                «Сбросьте на WhatsApp / на почту». Менеджер шлет тяжелый PDF на 30 страниц, ставит статус «Думает» и больше никогда не перезванивает.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.06] hover:border-black/[0.12] transition-all">
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200/60 text-purple-700 flex items-center justify-center mb-5">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Слив маржинальности и скидки</h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                При малейшем возражении «У конкурентов дешевле» менеджер не умеет защитить ценность и выпрашивает у руководства скидку, сжигая чистую прибыль.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.06] hover:border-black/[0.12] transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 text-blue-700 flex items-center justify-center mb-5">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">Зависимость от «Звезд»</h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                План делают 1–2 человека, остальные работают в минус. Когда «звезда» заболевает или увольняется, отдел просаживается по выручке на 40–50%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Отраслевые решения: Как платформа решает эти боли в реальном бизнесе */}
      <section id="solutions" className="py-24 bg-[#FBFBFD] border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Отраслевая специфика</h2>
              <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
                Готовые сценарии под задачи вашей сферы
              </p>
            </div>

            {/* Таб-переключатель отраслей */}
            <div className="inline-flex p-1 rounded-xl bg-slate-200/70 border border-black/[0.04] text-[13px] font-medium overflow-x-auto">
              <button
                onClick={() => setActiveTab("medical")}
                className={`px-4 py-2 rounded-lg transition-all shrink-0 ${
                  activeTab === "medical" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Медицинские клиники
              </button>
              <button
                onClick={() => setActiveTab("b2b")}
                className={`px-4 py-2 rounded-lg transition-all shrink-0 ${
                  activeTab === "b2b" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                B2B, Производство и Опт
              </button>
              <button
                onClick={() => setActiveTab("realty")}
                className={`px-4 py-2 rounded-lg transition-all shrink-0 ${
                  activeTab === "realty" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Недвижимость и Девелопмент
              </button>
              <button
                onClick={() => setActiveTab("edtech")}
                className={`px-4 py-2 rounded-lg transition-all shrink-0 ${
                  activeTab === "edtech" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Онлайн-школы и EdTech
              </button>
            </div>
          </div>

          {/* Карточка решения */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-black/[0.06] shadow-sm">
            {activeTab === "medical" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold mb-4">
                    Медицина • Стоматологии • Центры эстетики
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Администратор не должен быть автоответчиком. Переводим звонок в явку на первичный прием.
                  </h3>
                  
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <XCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как сливали раньше:</p>
                        <p className="text-xs text-slate-500">Пациент: «Сколько стоит имплантат?». Администратор: «От 45 000 ₽». Пациент: «Спасибо, подумаю». Запись не состоялась.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как решает платформа YesScript:</p>
                        <p className="text-xs text-slate-600">Интерактивный алгоритм мягко перехватывает инициативу, объясняет из чего складывается комплекс и закрывает на бесплатный 3D-снимок с консультацией главного хирурга.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-left">
                    <div>
                      <div className="text-xl font-bold text-slate-900">+28%</div>
                      <div className="text-[11px] text-slate-500">доходимость до клиники</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">2 дня</div>
                      <div className="text-[11px] text-slate-500">обучение нового админа</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">100%</div>
                      <div className="text-[11px] text-slate-500">AI-контроль деонтологии</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <span>Сценарий: Запись на диагностику</span>
                    <span className="text-emerald-700 font-mono">Конверсия: 64%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
                      Вопрос пациента: <span className="font-medium text-slate-900">«У вас есть свободное время на завтра на чистку?»</span>
                    </div>
                    <div className="p-3.5 bg-teal-50/60 rounded-lg border border-teal-100 text-xs text-teal-950 leading-relaxed font-medium">
                      Алгоритм: «Да, есть время на 11:30 и 16:00. Чтобы процедура прошла с максимальной пользой, до чистки доктор проведет осмотр под микроскопом — это входит в стоимость. Вас на 11:30 записать?»
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Шаг 2 из 4: Подтверждение контактов</span>
                    <Link href="/services/medical" className="text-xs font-semibold text-teal-800 hover:underline">Подробнее →</Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "b2b" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-semibold mb-4">
                    B2B • Оптовые поставки • Промышленность
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Прохождение секретарей, фиксация договоренностей и ликвидация зависших сделок.
                  </h3>
                  
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <XCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как сливали раньше:</p>
                        <p className="text-xs text-slate-500">Менеджер соглашается: «Хорошо, сброшу прайс на почту info@company.ru». Письмо уходит в спам, контакт теряется навсегда.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как решает платформа YesScript:</p>
                        <p className="text-xs text-slate-600">Скрипт квалифицирует масштаб закупки, вскрывает критерии выбора ЛПР и закрывает на 15-минутный разбор спецификации по видеосвязи.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-left">
                    <div>
                      <div className="text-xl font-bold text-slate-900">+19%</div>
                      <div className="text-[11px] text-slate-500">сохранение маржи</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">2.4х</div>
                      <div className="text-[11px] text-slate-500">скорость выхода на ЛПР</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">0</div>
                      <div className="text-[11px] text-slate-500">бесхозных КП</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <span>Сценарий: Квалификация закупки</span>
                    <span className="text-blue-700 font-mono">Конверсия в ЛПР: 58%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
                      Возражение: <span className="font-medium text-slate-900">«У нас уже есть постоянный поставщик, ничего не нужно»</span>
                    </div>
                    <div className="p-3.5 bg-blue-50/60 rounded-lg border border-blue-100 text-xs text-blue-950 leading-relaxed font-medium">
                      Алгоритм: «Мы не предлагаем менять проверенного партнера. Но многие заводы держат нас вторым резервным контрагентом на случай срыва сроков. Скажите, на какой позиции в прошлый квартал чаще всего возникали задержки?»
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Узел: Работа с резервным пулом</span>
                    <Link href="/services/b2b" className="text-xs font-semibold text-blue-800 hover:underline">Подробнее →</Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "realty" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold mb-4">
                    Недвижимость • Застройщики • Агентства
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Продаем не квартиру по телефону, а показ на объекте и встречу с ипотечным брокером.
                  </h3>
                  
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <XCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как сливали раньше:</p>
                        <p className="text-xs text-slate-500">Брокер отправляет 15 типовых планировок в мессенджер, где покупатель теряется в строительных чертежах и уходит к конкурентам.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как решает платформа YesScript:</p>
                        <p className="text-xs text-slate-600">Скрипт снимает страх высокой ставки субсидиями и рассрочками, аргументирует визит на демо-этаж и снижает долю неявок до рекордных 8% через регламент подтверждения.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-left">
                    <div>
                      <div className="text-xl font-bold text-slate-900">92%</div>
                      <div className="text-[11px] text-slate-500">доходимость на показы</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">-35%</div>
                      <div className="text-[11px] text-slate-500">цена привлеченной сделки</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">7 шагов</div>
                      <div className="text-[11px] text-slate-500">снятия страха ипотеки</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <span>Сценарий: Закрытие на показ</span>
                    <span className="text-amber-700 font-mono">Конверсия в бронь: 47%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
                      Ловушка: <span className="font-medium text-slate-900">«Просто сбросьте варианты в WhatsApp, я сам гляну»</span>
                    </div>
                    <div className="p-3.5 bg-amber-50/60 rounded-lg border border-amber-100 text-xs text-amber-950 leading-relaxed font-medium">
                      Алгоритм: «Обязательно пришлю подборку из 3 планировок. А чтобы не тратить вечер на чертежи — завтра в офисе дежурит ипотечный брокер, он за 15 минут рассчитает субсидию под 6%. Вам в субботу к 12:00 или 15:30 удобнее подъехать?»
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Ветка: Продажа демонстрационного этажа</span>
                    <Link href="/services/scripts" className="text-xs font-semibold text-amber-800 hover:underline">Подробнее →</Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "edtech" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-block px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-semibold mb-4">
                    Онлайн-образование • EdTech • Академии
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Дожим заявок после вебинаров и продажа образовательной траектории вместо модулей.
                  </h3>
                  
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <XCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как сливали раньше:</p>
                        <p className="text-xs text-slate-500">Вопрос в лоб: «Вы вчера были на эфире, будете покупать?». Клиент пугается давления и автоматически отвечает «Нет, просто смотрел».</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Как решает платформа YesScript:</p>
                        <p className="text-xs text-slate-600">Менеджер возвращает студента к его истинной цели («Зачем вы пришли на эфир»), снимает страх «не получится» через куратора и комфортно подает беспроцентную рассрочку.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-left">
                    <div>
                      <div className="text-xl font-bold text-slate-900">68%</div>
                      <div className="text-[11px] text-slate-500">оплата броней вебинара</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">+45%</div>
                      <div className="text-[11px] text-slate-500">доля одобренных рассрочек</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">5 мин</div>
                      <div className="text-[11px] text-slate-500">стандарт скорости первого звонка</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <span>Сценарий: Звонок после вебинара</span>
                    <span className="text-violet-700 font-mono">Конверсия в оплату: 62%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
                      Страх клиента: <span className="font-medium text-slate-900">«Боюсь, что не хватит времени и брошу на середине»</span>
                    </div>
                    <div className="p-3.5 bg-violet-50/60 rounded-lg border border-violet-100 text-xs text-violet-950 leading-relaxed font-medium">
                      Алгоритм: «90% наших студентов — взрослые люди с семьями. У нас нет 2-часовых лекций, уроки по 15 минут в записи. 40 минут в день по дороге на работу достаточно. Скажите, 40 минут ради смены профессии получится выделить?»
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">Шаг: Отработка возражения по времени</span>
                    <Link href="/gotovye-skripty" className="text-xs font-semibold text-violet-800 hover:underline">Скачать лид-магнит →</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Интерактивный калькулятор потерь рекламного бюджета */}
      <section id="calculator" className="py-22 bg-white border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Финансовая математика</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Сколько денег ваш бизнес теряет каждый месяц
            </p>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Укажите ваши текущие показатели, чтобы увидеть реальный объем недополученной прибыли.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#FBFBFD] rounded-3xl p-8 sm:p-12 border border-black/[0.06] shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Входящих целевых звонков / лидов в месяц</span>
                    <span className="font-mono text-slate-900 text-sm">{calculatorCalls}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="2000"
                    step="50"
                    value={calculatorCalls}
                    onChange={(e) => setCalculatorCalls(Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Средняя стоимость привлечения лида</span>
                    <span className="font-mono text-slate-900 text-sm">{calculatorLeadCost.toLocaleString()} ₽</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="10000"
                    step="250"
                    value={calculatorLeadCost}
                    onChange={(e) => setCalculatorLeadCost(Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Текущая конверсия из звонка в сделку / визит</span>
                    <span className="font-mono text-slate-900 text-sm">{calculatorCurrentConv}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    step="1"
                    value={calculatorCurrentConv}
                    onChange={(e) => setCalculatorCurrentConv(Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                </div>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
                    Скрытые потери компании
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-rose-400 tracking-tight mt-2">
                    ~{wastedBudget.toLocaleString()} ₽ / мес
                  </div>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    Прямой слив бюджета из-за отсутствия работы с возражениями и синдрома «справочного бюро».
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Текущих сделок:</span>
                    <span className="font-mono font-semibold">{currentDeals} сделок</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">При конверсии {optimizedConv}% (YesScript):</span>
                    <span className="font-mono font-semibold text-emerald-400">{optimizedDeals} сделок</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-bold">
                    <span>Дополнительных продаж:</span>
                    <span className="text-emerald-400 font-mono">+{extraDeals} сделок/мес</span>
                  </div>
                </div>

                <a
                  href="#audit-form"
                  className="mt-6 w-full py-3 bg-white text-slate-900 text-xs font-semibold rounded-xl text-center hover:bg-slate-100 transition-colors"
                >
                  Забрать эти +{extraDeals} сделок →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Как устроен продукт YesScript 2.0 (Архитектура платформы) */}
      <section id="platform" className="py-24 bg-[#FBFBFD] border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Инфраструктура платформы</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              4 элемента платформы, которые автоматизируют отдел продаж
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-black/[0.06] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
                  <Play className="w-5 h-5 fill-indigo-600" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">1. Интерактивный плеер</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Ветвистый сценарий прямо на экране звонка. Менеджер никогда не зависает и видит проверенные речевые модули при любом ответе клиента.
                </p>
              </div>
              <Link href="/app/scripts" className="text-xs font-semibold text-indigo-600 hover:underline">Тест плеера →</Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/[0.06] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 flex items-center justify-center mb-5">
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">2. AI-аудитор звонков</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Автоматическая транскрибация и сверка разговоров со стандартами. ИИ ставит оценку каждому звонку и сразу находит слив сделок.
                </p>
              </div>
              <Link href="/app/ai-audit" className="text-xs font-semibold text-amber-700 hover:underline">Пример отчета →</Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/[0.06] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">3. Дашборд РОПа</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Рейтинг конверсий сотрудников, аналитика частых возражений и контроль соблюдения этапов продажи без ручного прослушивания.
                </p>
              </div>
              <Link href="/app" className="text-xs font-semibold text-emerald-700 hover:underline">Панель управления →</Link>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-black/[0.06] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center mb-5">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">4. Безопасность и суверенитет</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  База клиентов, аудиозаписи и сценарии находятся на вашем собственном защищенном сервере, а не в чужом уязвимом сервисе.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-400">100% защита данных</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Эффект для владельца бизнеса: Краткосрочный и Долгосрочный горизонт */}
      <section id="roi" className="py-22 bg-white border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Окупаемость инвестиций</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Какой измеримый эффект получает бизнес
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#FBFBFD] border border-black/[0.06]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-4">
                Первые 30 дней • Быстрые победы
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Краткосрочный эффект</h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Рост конверсии на +15–30%:</strong> менеджеры перестают теряться на вопросе «Сколько стоит?» и отрабатывают 7 типовых возражений ниши.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Ввод стажеров за 3 дня:</strong> новички начинают звонить по интерактивным веткам без риска завалить ключевого клиента.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Полная прозрачность:</strong> РОП видит процент выполнения регламента по каждому менеджеру за 2 клика.</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#FBFBFD] border border-black/[0.06]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-semibold mb-4">
                Горизонт 3–12 месяцев • Системная капитализация
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Долгосрочный эффект</h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Независимость от персонала:</strong> процесс продаж становится конвейером. Уход «звезды» больше не парализует выполнение плана.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Рост LTV и среднего чека:</strong> внедрение системных допродаж, кросс-сейлов и регламентов реактивации базы.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong>Корпоративный актив:</strong> сценарии и речевые стандарты принадлежат вашей компании и зафиксированы в собственной платформе.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Форма: Аудит звонков на утечки клиентов */}
      <section id="audit-form" className="py-24 bg-[#FBFBFD]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Первый шаг</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Закажите бесплатный аудит 10 звонков компании
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Покажем, на каких именно фразах срываются сделки в вашем отделе продаж и как исправить сценарий за 48 часов.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            {submitted ? (
              <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Заявка на аудит принята!</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Эксперт свяжется с вами в WhatsApp или Telegram, согласует удобный способ передачи 10 аудиозаписей и подготовит отчет с точками роста.
                </p>
                <Link
                  href="/app/scripts"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all"
                >
                  Протестировать плеер скриптов вживую <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-sm space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Ваше имя и роль в компании</label>
                  <input
                    type="text"
                    required
                    placeholder="Александр, коммерческий директор"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Телефон (WhatsApp / Telegram)</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all placeholder:text-slate-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Отрасль бизнеса</label>
                    <select
                      value={leadForm.industry}
                      onChange={(e) => setLeadForm({ ...leadForm, industry: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                    >
                      <option value="medical">Медицина / Клиника</option>
                      <option value="b2b">B2B / Опт / Производство</option>
                      <option value="realty">Недвижимость / ЖК</option>
                      <option value="edtech">Онлайн-школа / Курсы</option>
                      <option value="services">Услуги / Консалтинг</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Главная проблема сейчас</label>
                    <select
                      value={leadForm.pain}
                      onChange={(e) => setLeadForm({ ...leadForm, pain: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                    >
                      <option value="слив_на_цене">Сливают на вопросе цены</option>
                      <option value="зависание_кп">КП уходят в никуда</option>
                      <option value="текучка_стажеров">Долго обучаем новичков</option>
                      <option value="нет_контроля">РОП не успевает слушать звонки</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition-all shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Отправка..." : "Получить отчет с разбором 10 звонков"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-3">
                    Без спама. Данные защищены и используются только для аудита.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. Футер */}
      <footer className="py-12 border-t border-black/[0.06] bg-white text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-semibold text-slate-800 text-sm">YesScript B2B Platform</div>
            <p className="mt-1">Инфраструктура конверсии и речевой аналитики для отделов продаж</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-800 transition-colors">Политика конфиденциальности</Link>
            <Link href="/oferta" className="hover:text-slate-800 transition-colors">Оферта</Link>
            <Link href="/app" className="text-slate-900 font-medium hover:underline">Личный кабинет</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
