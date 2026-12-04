import React from 'react';
import type { OperationMode, TaskData } from '../../types';

interface PracticeHubProps {
  isDark: boolean;
  isAdmin: boolean;
  selectedOp: OperationMode;
  tasksState: Record<number, TaskData>;
  isTask5Unlocked: boolean;
  staggerCount: number;
  isActive: boolean;
  onOpenTask: (taskId: number) => void;
  onBackToSelect: () => void;
}

export const PracticeHub: React.FC<PracticeHubProps> = ({
  isDark,
  isAdmin,
  selectedOp,
  tasksState,
  isTask5Unlocked,
  staggerCount,
  isActive,
  onOpenTask,
  onBackToSelect,
}) => {
  const completedCount = Object.values(tasksState).filter((t) => t.status === 3).length;

  return (
    <div
      className={`col-start-1 row-start-1 w-full transition-all duration-500 ease-in-out ${
        isActive
          ? 'translate-x-0 opacity-100 pointer-events-auto'
          : '-translate-x-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="p-6 md:p-8 space-y-8">
        {/* ШАПКА ХАБУ */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6 border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                Курс: Математична логіка
              </span>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                  isAdmin
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                    : 'bg-slate-800 text-cyan-400 border-slate-700'
                }`}
              >
                {isAdmin ? '👤 Профіль: Mykola (Admin)' : '👤 Профіль: Dimon (Студент)'}
              </span>
              <span
                className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                  selectedOp === 'add'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                }`}
              >
                Режим: {selectedOp === 'add' ? '➕ Додавання' : '➖ Віднімання'}
              </span>
            </div>

            <h2 className={`text-2xl md:text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Практикум: Список завдань ({selectedOp === 'add' ? 'Додавання' : 'Віднімання'})
            </h2>
            <p className={`text-xs md:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Оберіть плашку для виконання завдання.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onBackToSelect}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-all active:scale-95 flex items-center gap-1.5 shadow"
            >
              ← Змінити операцію (+ / −)
            </button>

            <div className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <span className="text-[10px] text-slate-500 block font-bold uppercase">Завершено</span>
                <span className="text-xs font-black text-cyan-400">{completedCount} з 5 завдань</span>
              </div>
            </div>
          </div>
        </div>

        {/* СПИСОК ПЛАШОК З КАСКАДНИМ СТАГГЕРОМ */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((taskId) => {
            const task = tasksState[taskId];
            const isLocked = taskId === 5 && !isTask5Unlocked;
            const status = task?.status || 0;

            const isDot1Active = status >= 1;
            const isDot2Active = status >= 2;
            const isDot3Active = status === 3;

            const isLine1Active = status >= 2;
            const isLine2Active = status === 3;

            const isCardVisible = staggerCount >= taskId;

            return (
              <div
                key={taskId}
                onClick={() => !isLocked && onOpenTask(taskId)}
                className={`group border-2 rounded-2xl p-5 md:p-6 select-none transition-all duration-300 relative transform ${
                  isCardVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                } ${
                  isLocked
                    ? 'opacity-40 cursor-not-allowed bg-slate-900/40 border-slate-800'
                    : isDark
                    ? 'bg-slate-900 border-slate-800 hover:border-cyan-500/60 hover:scale-[0.99] hover:shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] active:scale-[0.97] active:shadow-[inset_0_4px_10px_rgba(0,0,0,0.9)] cursor-pointer'
                    : 'bg-white border-slate-200 hover:border-cyan-500 hover:scale-[0.99] hover:shadow-[inset_0_2px_6px_rgba(0,0,0,0.15)] active:scale-[0.97] active:shadow-[inset_0_4px_10px_rgba(0,0,0,0.3)] cursor-pointer'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shadow ${
                        status === 3
                          ? 'bg-emerald-500 text-slate-950'
                          : isLocked
                          ? 'bg-slate-800 text-slate-500'
                          : selectedOp === 'add'
                          ? 'bg-cyan-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {status === 3 ? '✓' : isLocked ? '🔒' : taskId}
                    </span>

                    <div>
                      <h3
                        className={`text-base md:text-lg font-black flex items-center gap-2 ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        <span>Завдання №{taskId}</span>
                        {taskId === 5 && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-500/20 text-amber-400 border border-amber-500/40">
                            Фінальний БОС
                          </span>
                        )}
                      </h3>
                      <span className="text-xs text-slate-500 font-mono">
                        {taskId <= 2
                          ? 'Рівень: 2 розряди'
                          : taskId <= 4
                          ? 'Рівень: 3 розряди'
                          : 'Рівень: 4 розряди'}{' '}
                        • y = x {selectedOp === 'add' ? '+' : '−'} {task.n}
                      </span>
                    </div>
                  </div>

                  <div>
                    {isLocked ? (
                      <span className="text-xs px-3 py-1 rounded-full font-bold bg-slate-800 text-slate-400 border border-slate-700">
                        🔒 Заблоковано (пройдіть №1-4)
                      </span>
                    ) : status === 3 ? (
                      <span className="text-xs px-3 py-1 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                        ✓ Завершено повністю
                      </span>
                    ) : status === 2 ? (
                      <span className="text-xs px-3 py-1 rounded-full font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                        ✍️ В процесі заповнення
                      </span>
                    ) : status === 1 ? (
                      <span className="text-xs px-3 py-1 rounded-full font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                        ⏳ Відкрито (порожня таблиця)
                      </span>
                    ) : (
                      <span className="text-xs px-3 py-1 rounded-full font-bold bg-slate-800 text-slate-400">
                        Не розпочато
                      </span>
                    )}
                  </div>
                </div>

                {/* ЛІНІЯ ПРОГРЕСУ З 3 ТОЧКАМИ */}
                <div className="pt-2 px-2 md:px-6 pb-2">
                  <div className="relative flex items-center justify-between">
                    <div className="absolute left-[12%] right-[50%] top-3.5 -translate-y-1/2 h-1 -z-0">
                      <div
                        className={`w-full h-full transition-colors duration-300 ${
                          isLine1Active
                            ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                            : 'bg-slate-700'
                        }`}
                      />
                    </div>

                    <div className="absolute left-[50%] right-[12%] top-3.5 -translate-y-1/2 h-1 -z-0">
                      <div
                        className={`w-full h-full transition-colors duration-300 ${
                          isLine2Active
                            ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                            : 'bg-slate-700'
                        }`}
                      />
                    </div>

                    {/* ТОЧКА 1 */}
                    <div className="flex flex-col items-center text-center w-1/3 z-10">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow ${
                          isDot1Active
                            ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-500/30'
                            : 'bg-slate-800 text-slate-500 border-2 border-slate-700'
                        }`}
                      >
                        {isDot1Active ? '✓' : '1'}
                      </div>
                      <span
                        className={`text-[11px] md:text-xs font-mono mt-2 font-semibold ${
                          isDot1Active ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        1. Таблиця не заповнена
                      </span>
                    </div>

                    {/* ТОЧКА 2 */}
                    <div className="flex flex-col items-center text-center w-1/3 z-10">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow ${
                          isDot2Active
                            ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-500/30'
                            : 'bg-slate-800 text-slate-500 border-2 border-slate-700'
                        }`}
                      >
                        {isDot2Active ? '✓' : '2'}
                      </div>
                      <span
                        className={`text-[11px] md:text-xs font-mono mt-2 font-semibold ${
                          isDot2Active ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        2. Таблиця неповна
                      </span>
                    </div>

                    {/* ТОЧКА 3 */}
                    <div className="flex flex-col items-center text-center w-1/3 z-10">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow ${
                          isDot3Active
                            ? 'bg-emerald-500 text-slate-950 ring-4 ring-emerald-500/30'
                            : 'bg-slate-800 text-slate-500 border-2 border-slate-700'
                        }`}
                      >
                        {isDot3Active ? '✓' : '3'}
                      </div>
                      <span
                        className={`text-[11px] md:text-xs font-mono mt-2 font-semibold ${
                          isDot3Active ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        3. Таблиця завершена
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};