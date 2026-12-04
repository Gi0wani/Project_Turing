import React from 'react';
import type { TraceResult, OperationMode } from '../types';

interface TestingSectionProps {
  xInput: string;
  setXInput: (val: string) => void;
  xError: string;
  traceFrames: TraceResult | null;
  nVal: number;
  mode: OperationMode;
  hoveredRule: { state: string; sym: string } | null;
  setHoveredRule: (rule: { state: string; sym: string } | null) => void;
  isDark: boolean;
}

export const TestingSection: React.FC<TestingSectionProps> = ({
  xInput,
  setXInput,
  xError,
  traceFrames,
  nVal,
  mode,
  hoveredRule,
  setHoveredRule,
  isDark,
}) => {
  return (
    <section className={`border-2 p-6 rounded-2xl shadow-xl space-y-6 ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4 ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <h3 className={`text-lg font-extrabold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Тестування на прикладі</h3>
          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Діапазон значення: 0 ≤ x ≤ 1 000 000</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-slate-500">x =</span>
          <input
            type="number"
            value={xInput}
            onChange={(e) => setXInput(e.target.value)}
            className={`w-36 border-2 rounded-xl px-3 py-1.5 text-center font-mono font-bold focus:outline-none transition-colors ${
              isDark 
                ? 'bg-slate-950 border-slate-700 text-indigo-300 focus:border-indigo-400' 
                : 'bg-slate-50 border-slate-300 text-indigo-700 focus:border-indigo-500'
            }`}
          />
        </div>
      </div>

      {xError && (
        <div className="p-3 bg-rose-500/10 border-2 border-rose-500/40 rounded-xl text-rose-500 dark:text-rose-400 text-sm font-semibold">
          {xError}
        </div>
      )}

      {traceFrames && !xError && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>Результат роботи:</span>
            <span className="font-mono text-lg font-black text-emerald-600 dark:text-emerald-400">
              {xInput} {mode === 'add' ? '+' : '-'} {nVal} = {traceFrames.resultStr}
            </span>
            {traceFrames.isClampedToZero && (
              <span className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/30 font-bold">
                Оскільки x &lt; n, спрацював розворот у стани «стир», результат занулено: 0
              </span>
            )}
          </div>

          {/* Ланцюжок кроків */}
          <div className={`p-6 rounded-2xl border-2 overflow-x-auto ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-300'
          }`}>
            <div className={`text-xs mb-6 font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Наведіть на будь-який етап або розряд числа, щоб підсвітити правило в таблиці:
            </div>

            <div className="flex items-end gap-3 min-w-max py-2 px-2">
              <span className="font-mono text-sm font-bold text-slate-500 self-center mr-2 select-none">
                x = {xInput}
              </span>

              {traceFrames.frames.map((fr, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <span className="text-slate-400 dark:text-slate-600 font-bold text-2xl mx-1 select-none pb-2">
                      →
                    </span>
                  )}

                  <div
                    onMouseEnter={() => setHoveredRule({ state: fr.state, sym: fr.targetSym })}
                    onMouseLeave={() => setHoveredRule(null)}
                    className={`flex flex-col items-center p-2 rounded-xl cursor-pointer transition-all duration-200 select-none ${
                      hoveredRule &&
                      hoveredRule.state === fr.state &&
                      hoveredRule.sym === fr.targetSym
                        ? isDark
                          ? 'bg-cyan-950/70 ring-2 ring-cyan-400 scale-105'
                          : 'bg-cyan-100 ring-2 ring-cyan-500 scale-105 shadow'
                        : isDark ? 'hover:bg-slate-900' : 'hover:bg-slate-200/60'
                    }`}
                  >
                    <div className={`flex items-center text-xs font-mono font-bold mb-1 ${
                      isDark ? 'text-cyan-400' : 'text-cyan-700'
                    }`}>
                      <svg className="w-5 h-5 -mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 4 C 10 4, 8 14, 8 19 M 4 15 L 8 20 L 12 15" />
                      </svg>
                      <span className="text-sm font-black ml-0.5">
                        {fr.state}
                      </span>
                    </div>

                    <div className={`font-mono text-xl tracking-widest font-bold px-2 py-0.5 ${
                      isDark ? 'text-slate-200' : 'text-slate-800'
                    }`}>
                      {fr.tape.map((char, cIdx) => (
                        <span
                          key={cIdx}
                          className={`transition-colors ${
                            cIdx === fr.headPos
                              ? isDark
                                ? 'text-cyan-400 underline decoration-2 underline-offset-4 font-black'
                                : 'text-cyan-700 underline decoration-2 underline-offset-4 font-black'
                              : isDark ? 'text-slate-400' : 'text-slate-700'
                          }`}
                        >
                          {char === 'a0' ? '⊔' : char}
                        </span>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              ))}

              {/* Фінал q0 */}
              <span className="text-slate-400 dark:text-slate-600 font-bold text-2xl mx-1 select-none pb-2">→</span>

              <div className={`flex flex-col items-center p-2 rounded-xl border select-none ${
                isDark ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-emerald-50 border-emerald-300 shadow-sm'
              }`}>
                <div className="flex items-center text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                  <svg className="w-5 h-5 -mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 4 C 10 4, 8 14, 8 19 M 4 15 L 8 20 L 12 15" />
                  </svg>
                  <span className="text-sm font-black ml-0.5">q₀</span>
                </div>

                <div className="font-mono text-xl tracking-widest font-black text-emerald-600 dark:text-emerald-300 px-2 py-0.5">
                  {traceFrames.finalFrame.tape.join('')}
                </div>
              </div>

              <span className="text-emerald-500 font-black text-3xl ml-3 select-none pb-1">✓</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};