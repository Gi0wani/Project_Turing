import React from 'react';
import type { OperationMode } from '../../types';

interface OperationSelectScreenProps {
  isDark: boolean;
  isActive: boolean;
  onSelectOperation: (op: OperationMode) => void;
}

export const OperationSelectScreen: React.FC<OperationSelectScreenProps> = ({
  isDark,
  isActive,
  onSelectOperation,
}) => {
  return (
    <div
      className={`col-start-1 row-start-1 w-full transition-all duration-500 ease-in-out ${
        isActive
          ? 'translate-x-0 opacity-100 pointer-events-auto'
          : 'translate-x-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="p-8 md:p-12 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            Вибір модулю практикуму
          </span>
          <h2 className={`text-2xl md:text-4xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Оберіть математичну операцію
          </h2>
          <p className={`text-xs md:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Оберіть тип операції: додавання з переносом чи віднімання з позичанням та зануленням.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-4">
          {/* КНОПКА ДОДАВАННЯ */}
          <button
            onClick={() => onSelectOperation('add')}
            className={`group relative p-8 md:p-10 rounded-3xl border-2 flex flex-col items-center justify-center text-center transition-all duration-300 select-none overflow-hidden ${
              isDark
                ? 'bg-slate-900/80 border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:scale-[0.99] active:scale-[0.97]'
                : 'bg-white border-cyan-300 hover:border-cyan-500 hover:shadow-xl hover:scale-[0.99] active:scale-[0.97]'
            }`}
          >
            <div className="text-8xl md:text-9xl font-black text-cyan-400 leading-none mb-3 group-hover:scale-110 transition-transform duration-300 select-none drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              +
            </div>
            <div className={`text-2xl md:text-3xl font-black mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Додавання
            </div>
            <div className="text-xs font-mono font-semibold text-slate-400">
              f(x) = x + n • Порозрядний перенос
            </div>
          </button>

          {/* КНОПКА ВІДНІМАННЯ */}
          <button
            onClick={() => onSelectOperation('sub')}
            className={`group relative p-8 md:p-10 rounded-3xl border-2 flex flex-col items-center justify-center text-center transition-all duration-300 select-none overflow-hidden ${
              isDark
                ? 'bg-slate-900/80 border-indigo-500/30 hover:border-indigo-400 hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] hover:scale-[0.99] active:scale-[0.97]'
                : 'bg-white border-indigo-300 hover:border-indigo-500 hover:shadow-xl hover:scale-[0.99] active:scale-[0.97]'
            }`}
          >
            <div className="text-8xl md:text-9xl font-black text-indigo-400 leading-none mb-3 group-hover:scale-110 transition-transform duration-300 select-none drop-shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              −
            </div>
            <div className={`text-2xl md:text-3xl font-black mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Віднімання
            </div>
            <div className="text-xs font-mono font-semibold text-slate-400">
              f(x) = x − n • Позичання та занулення («стир»)
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};