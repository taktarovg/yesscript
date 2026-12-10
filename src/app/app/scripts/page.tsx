"use client";

import { useState } from "react";
import { AlertCircle, ArrowLeft, Check, CheckCircle2, MessageSquare, PhoneCall, RefreshCw, Zap } from "lucide-react";

interface Step {
  id: string;
  title: string;
  operatorText: string;
  options: { label: string; nextStepId: string }[];
}

const SAMPLE_STEPS: Record<string, Step> = {
  start: {
    id: "start",
    title: "1. Приветствие и захват инициативы",
    operatorText: "«Добрый день! Клиника современной медицины, меня зовут Анна. Подскажите, пожалуйста, как я могу к вам обращаться?»",
    options: [
      { label: "Клиент назвал имя", nextStepId: "need" },
      { label: "Сразу спрашивает цену («Сколько стоит?»)", nextStepId: "price_trap" },
      { label: "Спрашивает про конкретного врача", nextStepId: "doctor" },
    ],
  },
  price_trap: {
    id: "price_trap",
    title: "2. Перехват цены (Техника вилки)",
    operatorText: "«С удовольствием сориентирую вас по стоимости! У нас стоимость первичной консультации с детальным осмотром и планом лечения начинается от 2 500 рублей. А подскажите, что именно вас беспокоит, чтобы я точнее подобрала профильного специалиста?»",
    options: [
      { label: "Клиент описал симптомы / проблему", nextStepId: "need" },
      { label: "«Мне просто узнать цену!»", nextStepId: "need_direct" },
    ],
  },
  need: {
    id: "need",
    title: "3. Выявление проблемы и критериев выбора",
    operatorText: "«Очень хорошо, [Имя]. Скажите, эта проблема возникла недавно или уже давно беспокоит? Были ли вы ранее у других специалистов?»",
    options: [
      { label: "Беспокоит давно / острая ситуация", nextStepId: "closing" },
      { label: "Хочет сравнить клиники", nextStepId: "closing" },
    ],
  },
  need_direct: {
    id: "need_direct",
    title: "3. Прямое выявление потребности",
    operatorText: "«Понимаю ваше желание сразу знать точную цифру. В медицине итоговый план зависит от клинической картины. Давайте сделаем так: доктор на приёме сделает диагностику и предоставит 2-3 варианта с фиксированной сметой. Вам на когда удобнее: будни или выходные?»",
    options: [
      { label: "Согласен на запись", nextStepId: "closing" },
      { label: "Сомневается", nextStepId: "closing" },
    ],
  },
  doctor: {
    id: "doctor",
    title: "2. Запись к конкретному доктору",
    operatorText: "«Да, [Имя доктора] ведёт приём в нашей клинике, это ведущий специалист с опытом более 12 лет. Подскажите, вы ранее уже были у него на приёме или обращаетесь по рекомендации?»",
    options: [
      { label: "По рекомендации", nextStepId: "closing" },
      { label: "Первичный пациент", nextStepId: "closing" },
    ],
  },
  closing: {
    id: "closing",
    title: "4. Закрытие на целевое действие (Запись)",
    operatorText: "«Отлично! Предлагаю зафиксировать за вами удобное время. У доктора как раз есть свободное окно завтра в 11:30 или в четверг в 17:00. Какое время вам больше подходит?»",
    options: [
      { label: "Записался на предложенное время", nextStepId: "success" },
      { label: "Нужно другое время", nextStepId: "closing" },
    ],
  },
  success: {
    id: "success",
    title: "5. Фиксация и подтверждение",
    operatorText: "«Прекрасно, [Имя]! Записала вас на завтра в 11:30. Сейчас отправлю вам в WhatsApp памятку и схему проезда. До встречи в клинике!»",
    options: [
      { label: "Завершить разговор (Успех)", nextStepId: "start" },
    ],
  },
};

const OBJECTIONS = [
  {
    title: "«Дорого»",
    reply: "«Понимаю, вопрос бюджета сейчас важен для каждого. Скажите, пожалуйста, а вы сравниваете с какой-то другой клиникой или рассчитывали на меньшую сумму? У нас в эту стоимость уже входит полная диагностика и гарантия на работу.»",
  },
  {
    title: "«Я подумаю»",
    reply: "«Конечно, решение важное. Скажите честно: вас смущает стоимость или остались вопросы по методике лечения? Давайте снимем все сомнения прямо сейчас.»",
  },
  {
    title: "«Уже лечусь в другой клинике»",
    reply: "«Это отлично, что вы заботитесь о здоровье! Часто второе экспертное мнение позволяет сэкономить до 30% бюджета или избежать лишних процедур. Давайте доктор посмотрит ваш текущий снимок?»",
  },
  {
    title: "«Сбросьте на WhatsApp / почту»",
    reply: "«Конечно, всю информацию я отправлю! Но чтобы в файле были именно те процедуры, которые нужны вам, а не общий прайс на 50 страниц — давайте уточним буквально пару деталей?»",
  },
];

export default function ScriptsPlayerPage() {
  const [currentStepId, setCurrentStepId] = useState("start");
  const [activeObjection, setActiveObjection] = useState<string | null>(null);

  const currentStep = SAMPLE_STEPS[currentStepId] || SAMPLE_STEPS.start;

  const handleRestart = () => {
    setCurrentStepId("start");
    setActiveObjection(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Шапка плеера */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Интерактивный плеер скрипта</h1>
            <p className="text-xs text-slate-500">Скрипт: Первичный звонок в клинику / Автор: Анна Есикова</p>
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Начать сначала
        </button>
      </div>

      {/* Быстрые возражения (постоянный блок в фокусе оператора) */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
          <Zap className="w-4 h-4 text-amber-600" />
          Быстрый перехват возражений (нажмите в любой момент разговора):
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {OBJECTIONS.map((obj) => (
            <button
              key={obj.title}
              onClick={() => setActiveObjection(activeObjection === obj.title ? null : obj.title)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg text-left transition border ${
                activeObjection === obj.title
                  ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                  : "bg-white text-slate-700 border-amber-200 hover:bg-amber-100/60"
              }`}
            >
              {obj.title}
            </button>
          ))}
        </div>

        {/* Ответ на возражение */}
        {activeObjection && (
          <div className="mt-4 p-4 bg-white rounded-xl border border-amber-300 shadow-sm animate-fadeIn">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-amber-800 uppercase">Отработка: {activeObjection}</span>
              <button
                onClick={() => setActiveObjection(null)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Закрыть подсказку ✕
              </button>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed bg-amber-50/50 p-3 rounded-lg border-l-4 border-amber-500">
              {OBJECTIONS.find((o) => o.title === activeObjection)?.reply}
            </p>
          </div>
        )}
      </div>

      {/* Основная зона диалога */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Текущий шаг диалога
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
            {currentStep.title}
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Реплика оператора */}
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Оператор говорит:
            </div>
            <div className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug bg-slate-50 p-6 rounded-2xl border border-slate-200">
              {currentStep.operatorText}
            </div>
          </div>

          {/* Варианты ответов клиента */}
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Что ответил клиент:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentStep.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentStepId(opt.nextStepId);
                    setActiveObjection(null);
                  }}
                  className="flex items-center justify-between p-4 text-left font-semibold text-sm text-slate-800 bg-white hover:bg-amber-50/80 hover:border-amber-400 border border-slate-200 rounded-xl transition shadow-sm group"
                >
                  <span>{opt.label}</span>
                  <Check className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
