"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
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
  Star,
  Quote
} from "lucide-react";

export default function TestPage() {
  const [activeTab, setActiveTab] = useState<"b2b" | "medical" | "edtech">("medical");
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", industry: "medical" });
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
          source: `Новая главная (/test-page) - Отрасль: ${leadForm.industry}`,
          message: `Запрос на аудит звонков и скрипта. Выбранная ниша: ${leadForm.industry}`,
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
      {/* 1. Верхний лаконичный хедер */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-black/[0.06] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg tracking-wider transition-transform group-hover:scale-95">
              Y
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-slate-900 flex items-center gap-1.5">
                YesScript <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono font-medium">2.0</span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wide uppercase">Практика Анны Есиковой</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600">
            <a href="#solutions" className="hover:text-slate-900 transition-colors">Архитектура продаж</a>
            <a href="#platform" className="hover:text-slate-900 transition-colors">AI & Платформа</a>
            <a href="#book" className="hover:text-slate-900 transition-colors">Книга Анны</a>
            <a href="#cases" className="hover:text-slate-900 transition-colors">Результаты</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Форматы работы</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/app/scripts"
              className="hidden sm:inline-flex items-center gap-2 text-[13px] font-medium text-slate-700 hover:text-slate-900 px-3.5 py-2 rounded-lg hover:bg-slate-100/80 transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
              Демо скрипта
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-[13px] font-medium bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-sm hover:shadow"
            >
              Кабинет клиента
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Hero Section: Премиальная сдержанность, фокус на цифрах и методологии */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            {/* Тонкий статус-бейдж */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-[12px] font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Новая экосистема управления продажами и речевой аналитики
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.12]">
              Каждый разговор вашего менеджера <span className="text-slate-400 font-normal">должен приносить прибыль,</span> а не сливать трафик.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl">
              Связываем 12-летний опыт Анны Есиковой в скриптологии с собственной интерактивной платформой и AI-аудитом звонков. Без шаблонных ответов и зависимости от чужих сервисов.
            </p>

            {/* CTA блок */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#audit-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-[15px] font-medium hover:bg-slate-800 transition-all shadow-sm group"
              >
                Получить аудит 10 звонков компании
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/app/scripts"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-[15px] font-medium hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                Попробовать интерактивный скрипт
              </Link>
            </div>

            {/* Метрики и социальное доказательство */}
            <div className="mt-12 pt-10 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">12 лет</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">глубокой практики в продажах</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">300+</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">внедренных отделов и команд</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">+28%</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">средний рост конверсии в сделку</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-slate-900 tracking-tight">100%</div>
                <div className="text-[13px] text-slate-500 mt-0.5 font-normal">контроль и безопасность базы</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Проблема рынка и почему старые сервисы больше не работают */}
      <section className="py-20 bg-white border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Технологический переход</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Почему бизнес уходит от устаревших сервисов скриптов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:border-black/[0.1] transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 text-amber-700 flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Риск блокировки базы</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Сторонние платформы закрывают выгрузку контактов и сценариев, делая бизнес заложником своего софта и сбоев серверов. В YesScript ваша база данных находится в вашем полном владении.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:border-black/[0.1] transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 text-blue-700 flex items-center justify-center mb-5">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Глухой РОП без контроля звонков</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Традиционный скрипт — мертвый текст, если менеджер закрывает вкладку. Наш AI-модуль автоматически слушает аудиозаписи, сличает их со сценарием и выявляет сливы на этапе возражений.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:border-black/[0.1] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-700 flex items-center justify-center mb-5">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Единый цикл: Книга + Софт + Обучение</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Не просто интерфейс с кнопками, а готовая авторская система: персональные регламенты звонков, регулярная тренировка новых сотрудников и автоматическая аттестация.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Интерактивная витрина решений по отраслям */}
      <section id="solutions" className="py-24 bg-[#FBFBFD] border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Отраслевая экспертиза</h2>
              <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
                Специализированные решения для сложных продаж
              </p>
            </div>

            {/* Таб-переключатель */}
            <div className="inline-flex p-1 rounded-xl bg-slate-200/70 border border-black/[0.04] text-[13px] font-medium">
              <button
                onClick={() => setActiveTab("medical")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "medical" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Медицинские клиники
              </button>
              <button
                onClick={() => setActiveTab("b2b")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "b2b" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                B2B & Дистрибуция
              </button>
              <button
                onClick={() => setActiveTab("edtech")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "edtech" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Онлайн-школы & EdTech
              </button>
            </div>
          </div>

          {/* Контент активного таба */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-black/[0.06] shadow-sm">
            {activeTab === "medical" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold mb-4">
                    Медицина, стоматологии, эстетические центры
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Скрипты администратора, которые превращают «Сколько стоит пломба?» в запись на первичный прием.
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed text-[15px]">
                    Администратор не должен работать справочным бюро. Мы внедряем мягкую медицинскую скриптологию без агрессивного навязывания, ориентированную на заботу о здоровье пациента.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Отработка возражений «Я просто спросить», «Подумаю», «У вас дорого»
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Чек-лист звонка администратора для оценки по 12 клиническим параметрам
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Рост доходимости до клиники на 24–40% уже в первый месяц
                    </li>
                  </ul>

                  <div className="mt-8 flex items-center gap-4">
                    <Link
                      href="/services/medical"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                    >
                      Изучить кейсы в медицине <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                    <span>Интерактивный узел сценария</span>
                    <span className="text-emerald-700 font-mono">Конверсия шага: 78%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 text-xs text-slate-500">
                      Пациент: <span className="text-slate-900 font-medium">«Подскажите цену на брекеты, у других дешевле»</span>
                    </div>
                    <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-xs text-indigo-950 leading-relaxed font-medium">
                      Администратор: «Иван, стоимость зависит от типа прикуса и сложности. Чтобы не гадать и не переплачивать, в четверг принимает главный ортодонт, он сделает 3D-снимок и покажет варианты. Вам удобно до 14:00 или вечером?»
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Кнопка: «Согласовал время»</span>
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Кнопка: «Возражение по цене»</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "b2b" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-semibold mb-4">
                    Оптовые продажи, промышленность, сложные услуги
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Прохождение секретаря, выход на ЛПР и перевод диалога на язык коммерческой выгоды.
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed text-[15px]">
                    В длинных B2B сделках скрипт не должен звучать как монолог робота. Мы выстраиваем ветвистые сценарии квалификации клиентов, выявления бюджета и фиксации договоренностей на следующий шаг.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      5 связок обхода блокеров и секретарей без вранья
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Квалификация по BANT (бюджет, ЛПР, потребность, сроки)
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Устранение зависания сделок в статусе «КП на согласовании»
                    </li>
                  </ul>
                  <div className="mt-8 flex items-center gap-4">
                    <Link
                      href="/services/b2b"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                    >
                      Изучить кейсы в B2B <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                    <span>Квалификационная ветка ЛПР</span>
                    <span className="text-blue-700 font-mono">Сохранение маржи: +18%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 text-xs text-slate-500">
                      Клиент: <span className="text-slate-900 font-medium">«Сбросьте на почту ваше коммерческое предложение»</span>
                    </div>
                    <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 text-xs text-blue-950 leading-relaxed font-medium">
                      Менеджер: «Обязательно отправлю. Но у нас 14 спецификаций под разные объемы — чтобы не спамить вас 40 страницами, уточните: вы комплектуете объект под ключ или требуется регулярная плановая поставка?»
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Ветка: Объект под ключ</span>
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Ветка: Плановые закупки</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "edtech" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-semibold mb-4">
                    EdTech, онлайн-школы, академии и курсы
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug">
                    Дожим заявок после вебинаров и диагностик без выгорания кураторов и отдела продаж.
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed text-[15px]">
                    Лиды в онлайн-образовании остывают за 15 минут. Наша система дает менеджерам точные аргументы работы с сомнениями: «нет денег», «нет времени», «боюсь не дойти до конца курса».
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Скрипт звонка в первые 5 минут после регистрации на вебинар
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Схема дожима неоплаченных броней и рассрочек
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      Увеличение среднего чека через пакетные предложения
                    </li>
                  </ul>
                  <div className="mt-8 flex items-center gap-4">
                    <Link
                      href="/gotovye-skripty"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                    >
                      Скачать лид-магнит по EdTech <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                    <span>Сценарий закрытия рассрочки</span>
                    <span className="text-violet-700 font-mono">Дожим броней: 64%</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 text-xs text-slate-500">
                      Студент: <span className="text-slate-900 font-medium">«Хочу учиться, но сейчас нет полной суммы на курс»</span>
                    </div>
                    <div className="p-4 bg-violet-50/50 rounded-xl border border-violet-100 text-xs text-violet-950 leading-relaxed font-medium">
                      Куратор: «Понимаю вас. У нас действует беспроцентная внутренняя рассрочка на 6 месяцев без банков — первый взнос всего 4 900 ₽, а доступ к первому модулю открывается прямо сейчас. Оформим?»
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Кнопка: Оформить рассрочку</span>
                    <span className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-600">Кнопка: Бронь места на 24ч</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Презентация новой цифровой платформы YesScript 2.0 */}
      <section id="platform" className="py-24 bg-white border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Технологическое ядро</h2>
            <p className="text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
              Собственная платформа вместо разрозненных таблиц и чужих сервисов
            </p>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
              Мы объединили всё, что нужно отделу продаж для стабильного выполнения плана: от интерактивного плеера до аудита записей.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FBFBFD] border border-black/[0.05] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                  <Play className="w-6 h-6 fill-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Интерактивный плеер скриптов</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Дерево диалога в реальном времени. Менеджер кликает по ответам клиента, моментально видит аргументы и формулировки отработки любых возражений («Дорого», «Подумаю», «Нет бюджета»).
                </p>
              </div>
              <Link
                href="/app/scripts"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5"
              >
                Открыть плеер в действии <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-[#FBFBFD] border border-black/[0.05] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center mb-6">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">AI-аудит и речевая аналитика</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Искусственный интеллект сверяет аудиозаписи реальных разговоров с эталонным регламентом: считает процент соответствия, находит пропущенные вопросы и подсвечивает ошибки.
                </p>
              </div>
              <Link
                href="/app/ai-audit"
                className="text-xs font-semibold text-amber-700 hover:text-amber-800 flex items-center gap-1.5"
              >
                Посмотреть отчет AI-аудита <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-[#FBFBFD] border border-black/[0.05] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Кабинет РОПа & Аналитика</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Прозрачные рейтинги менеджеров, конверсионные воронки и выявление слабых мест команды в едином дашборде. Без ручного прослушивания сотен часов звонков.
                </p>
              </div>
              <Link
                href="/app"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5"
              >
                Перейти в панель управления <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Блок книги Анны Есиковой: "Разговор стоит денег" */}
      <section id="book" className="py-24 bg-[#FBFBFD] border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium tracking-wide mb-4">
                  Новая книга Анны Есиковой
                </span>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                  «Разговор стоит денег: практическое руководство по скриптам»
                </h2>
                <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                  Фундаментальная книга без «воды» и пустой мотивации. Внутри — 40+ готовых скриптовых формул, карты возражений, речевые маркеры доверия и пошаговые регламенты внедрения в отдел продаж.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/app/book"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all shadow-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    Читать фрагмент онлайн
                  </Link>
                  <Link
                    href="/gotovye-skripty"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-medium text-sm hover:bg-white/20 transition-all border border-white/10"
                  >
                    Скачать чек-лист к книге (PDF)
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="w-64 sm:w-72 aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-950 rounded-2xl border border-white/20 p-6 flex flex-col justify-between shadow-2xl relative group">
                  <div className="border-b border-white/10 pb-4">
                    <div className="text-[10px] tracking-widest text-slate-400 uppercase font-mono">YesScript Publishing</div>
                    <div className="text-xl font-bold mt-2 text-white">Разговор стоит денег</div>
                    <div className="text-xs text-slate-400 mt-1">Анна Есикова</div>
                  </div>
                  <div className="text-xs text-slate-400 space-y-2">
                    <p>• 4 ключевых этапа продажи</p>
                    <p>• 12 приемов снятия возражений</p>
                    <p>• 7 психологических триггеров</p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>ISBN 978-5-0000-0000-0</span>
                    <span className="text-emerald-400 font-medium">Бестселлер 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Форма заявки: Чистая, без лишних полей, с сохранением в PostgreSQL */}
      <section id="audit-form" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">Точка входа</h2>
            <p className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Закажите бесплатный аудит 10 звонков вашей компании
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Анна Есикова лично разберет записи менеджеров, покажет точки потери клиентов и подготовит рекомендации по росту конверсии.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            {submitted ? (
              <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Заявка успешно принята!</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Мы уже зафиксировали ваш запрос в системе. Анна или ведущий эксперт команды свяжутся с вами в WhatsApp или по телефону в течение рабочего дня.
                </p>
                <Link
                  href="/app/scripts"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all"
                >
                  Пока вы ждете — протестируйте демо-скрипт <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-[#FBFBFD] border border-black/[0.06] shadow-sm space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Ваше имя и должность</label>
                  <input
                    type="text"
                    required
                    placeholder="Например, Михаил (коммерческий директор)"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Телефон для связи (WhatsApp / Telegram)</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Сфера деятельности компании</label>
                  <select
                    value={leadForm.industry}
                    onChange={(e) => setLeadForm({ ...leadForm, industry: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                  >
                    <option value="medical">Медицинская клиника / Стоматология</option>
                    <option value="b2b">B2B продажи / Производство / Опт</option>
                    <option value="edtech">Онлайн-образование / EdTech</option>
                    <option value="realty">Недвижимость / Девелопмент</option>
                    <option value="services">Сфера услуг / Консалтинг</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition-all shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Отправка заявки..." : "Отправить заявку на аудит звонков"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-3">
                    Нажимая кнопку, вы соглашаетесь с условиями <Link href="/privacy" className="underline hover:text-slate-600">политики конфиденциальности</Link>.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. Подвал сайта: Лаконичный и юридически точный */}
      <footer className="py-12 border-t border-black/[0.06] bg-[#FBFBFD] text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-semibold text-slate-800 text-sm">YesScript 2.0</div>
            <p className="mt-1">ИП Есикова Анна Викторовна • ИНН 362704201803 • ОГРНИП 322547600149840</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-800 transition-colors">Конфиденциальность</Link>
            <Link href="/oferta" className="hover:text-slate-800 transition-colors">Оферта</Link>
            <Link href="/sveden" className="hover:text-slate-800 transition-colors">Сведения об организации</Link>
            <Link href="/app" className="text-slate-900 font-medium hover:underline">Кабинет платформы</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
