import Link from "next/link";
import { BookOpen, Bot, ChevronRight, Home, Layers, LogOut, Settings, Users } from "lucide-react";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Боковое меню */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-black text-white tracking-tight">
              YES<span className="text-amber-500">SCRIPT</span>
            </span>
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider bg-slate-800 text-amber-400 px-2 py-0.5 rounded">
            PRO
          </span>
        </div>

        {/* Профиль компании / пользователя */}
        <div className="p-4 mx-3 my-3 bg-slate-800/60 rounded-xl border border-slate-700/50">
          <div className="text-xs text-slate-400">Клиентский кабинет</div>
          <div className="text-sm font-semibold text-white truncate">ИП Есикова А. В.</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 mt-1 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Лицензия активна
          </div>
        </div>

        {/* Навигация */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <Link
            href="/app"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Home className="w-4 h-4 text-slate-400" />
            Дашборд
          </Link>

          <Link
            href="/app/scripts"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Layers className="w-4 h-4 text-amber-500" />
            Интерактивные скрипты
          </Link>

          <Link
            href="/app/book"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            Книга и шаблоны
          </Link>

          <Link
            href="/app/ai-audit"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Bot className="w-4 h-4 text-blue-400" />
            AI-Аудит звонков
          </Link>

          <div className="pt-4 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Управление
          </div>

          <Link
            href="/app"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Users className="w-4 h-4 text-slate-400" />
            Отдел продаж
          </Link>

          <Link
            href="/app"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <Settings className="w-4 h-4 text-slate-400" />
            Настройки
          </Link>
        </nav>

        {/* Выход */}
        <div className="p-3 border-t border-slate-800">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            На главный сайт
          </Link>
        </div>
      </aside>

      {/* Основной контент */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>YesScript Platform</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-800">Личный кабинет</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium">
              Версия: 2.0 (Next.js + Prisma)
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
