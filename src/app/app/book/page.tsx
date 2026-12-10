import { BookOpen, CheckCircle, Download, FileText, Sparkles } from "lucide-react";

export default function BookReaderPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Карточка книги */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="w-48 h-64 bg-gradient-to-br from-amber-700 via-amber-800 to-slate-900 rounded-xl shadow-lg flex flex-col justify-between p-5 text-white shrink-0">
          <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
            Анна Есикова
          </div>
          <div>
            <div className="text-xl font-black leading-tight">
              РАЗГОВОР СТОИТ ДЕНЕГ
            </div>
            <div className="text-[10px] text-amber-200/80 mt-1">
              Практикум по скриптам и продажам
            </div>
          </div>
          <div className="text-[9px] text-slate-400">YesScript Press</div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <CheckCircle className="w-3.5 h-3.5" /> Доступ активирован
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            «Разговор стоит денег»
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed">
            Фундаментальное руководство Анны Есиковой по построению телефонных продаж, созданию бесконфликтных скриптов и работе с сопротивлением клиентов в медицине, недвижимости и сложных B2B-услугах.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#chapter1"
              className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Читать главу 1
            </a>
            <button className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition">
              <Download className="w-4 h-4 mr-2" />
              Скачать чек-листы (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Содержимое Главы 1 */}
      <div id="chapter1" className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600">Глава 1</div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Анатомия первого контакта: почему клиенты «сливаются» в первые 20 секунд
          </h2>
        </div>

        <div className="prose max-w-none text-slate-700 space-y-4 leading-relaxed text-base">
          <p>
            В 9 из 10 отделов продаж звонок начинается с грубейшей ошибки: оператор сразу уходит в оборону или, наоборот, вываливает на клиента тонны ненужной информации. Когда клиент спрашивает: <em>«Сколько стоит?»</em>, неподготовленный менеджер либо называет сухую цену в лоб (и клиент вешает трубку со словами «Спасибо, я подумаю»), либо начинает оправдываться.
          </p>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl my-6">
            <h3 className="text-sm font-bold text-amber-900 uppercase">
              Золотое правило Есиковой:
            </h3>
            <p className="text-sm text-amber-800 mt-1 font-medium">
              «Цена без ценности всегда кажется необоснованно высокой. Пока клиент не понял, за что именно он платит и кто решает его проблему — любая названная цифра будет воспринята в штыки».
            </p>
          </div>

          <p>
            Чтобы удержать инициативу, разговор строится по принципу <strong>«Ответ $\rightarrow$ Уточняющий вопрос»</strong>. Вы никогда не отдаёте инициативу клиенту, но делаете это мягко, через проявление экспертной заботы.
          </p>
        </div>
      </div>
    </div>
  );
}
