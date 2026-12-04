import React from 'react';
import type { ThemeMode, OperationMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  mode: OperationMode;
  tutorialOpen: boolean;
  setTutorialOpen: (open: boolean) => void;
  activeTab: 'constructor' | 'practice';
  setActiveTab: (tab: 'constructor' | 'practice') => void;
  onOpenSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  setTheme,
  mode,
  tutorialOpen,
  setTutorialOpen,
  activeTab,
  setActiveTab,
  onOpenSidebar,
}) => {
  const isDark = theme === 'dark';

  return (
    <header className={`border-b pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
      isDark ? 'border-slate-800' : 'border-slate-300'
    }`}>
      {/* ЛІВА ЧАСТИНА: КНОПКА-БУРГЕР + НАЗВА */}
      <div className="flex items-center gap-3.5">
        {/* Кнопка бургер */}
        <button
          onClick={onOpenSidebar}
          className={`p-2.5 rounded-xl border-2 transition-all active:scale-95 shadow flex flex-col justify-center items-center gap-1 w-11 h-11 ${
            isDark
              ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
          title="Відкрити меню курсів"
        >
          <span className="w-5 h-0.5 bg-current rounded-full" />
          <span className="w-5 h-0.5 bg-current rounded-full" />
          <span className="w-5 h-0.5 bg-current rounded-full" />
        </button>

        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500">
            Генератор Машин Тюрінга: f(x) = x {mode === 'add' ? '+' : '-'} n
          </h1>
          <p className={`text-xs md:text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Розділ: Математична логіка • Автоматичний синтез та інтерактивний практикум
          </p>
        </div>
      </div>

      {/* ПРАВА ЧАСТИНА: КНОПКИ НАВІГАЦІЇ */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Перемикач Конструктор / Практика */}
        <div className="inline-flex p-1 rounded-xl bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('constructor')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
              activeTab === 'constructor'
                ? 'bg-cyan-500 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:text-white'
            }`}
          >
            ⚙️ Конструктор
          </button>
          <button
            onClick={() => setActiveTab('practice')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
              activeTab === 'practice'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-400 hover:text-white'
            }`}
          >
            🎯 Практика
          </button>
        </div>

        {/* Перемикач теми */}
        <button
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className={`p-2 rounded-xl border font-bold text-xs transition-all flex items-center gap-1.5 ${
            isDark 
              ? 'bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800' 
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 shadow-sm'
          }`}
          title="Перемкнути тему"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* Кнопка туторіалу */}
        <button
          onClick={() => setTutorialOpen(!tutorialOpen)}
          className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-500 dark:text-indigo-300 rounded-xl text-xs font-semibold transition-all active:scale-95 shadow"
        >
          <span>{tutorialOpen ? '✕ Закрити' : '📖 Туторіал'}</span>
        </button>
      </div>
    </header>
  );
};