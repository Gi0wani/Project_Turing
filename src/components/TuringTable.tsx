import React from 'react';
import type { TuringMachineData, OperationMode } from '../types';
import { ALPHABET } from '../utils/turingLogic';
import { CellContent } from './CellContent';

interface TuringTableProps {
  machine: TuringMachineData;
  nVal: number;
  mode: OperationMode;
  hoveredRule: { state: string; sym: string } | null;
  isDark: boolean;
}

export const TuringTable: React.FC<TuringTableProps> = ({
  machine,
  nVal,
  mode,
  hoveredRule,
  isDark,
}) => {
  return (
    <section className={`border-2 p-6 rounded-2xl shadow-xl space-y-4 ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 className={`text-lg font-extrabold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          Таблиця переходів МТ для <span className="font-mono text-cyan-600 dark:text-cyan-400">f(x) = x {mode === 'add' ? '+' : '-'} {nVal}</span>
        </h2>
        <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Позначення: <b className="text-cyan-600 dark:text-cyan-400">Λ</b> = вліво, <b className="text-emerald-500">П</b> = вправо, без позначки = зупинка q₀
        </span>
      </div>

      <div className="overflow-x-auto pb-2">
        <table className={`w-full border-collapse border-2 font-mono text-xs md:text-sm text-center ${
          isDark ? 'border-slate-600' : 'border-slate-300'
        }`}>
          <thead>
            <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
              <th className={`border-2 w-14 p-2 font-semibold ${isDark ? 'border-slate-600 text-slate-500' : 'border-slate-300 text-slate-400'}`}>±d</th>
              
              <th className={`border-2 w-16 p-0 relative ${isDark ? 'border-slate-600 bg-slate-950' : 'border-slate-300 bg-slate-100'}`}>
                <svg className="w-full h-10" viewBox="0 0 64 40" preserveAspectRatio="none">
                  <line x1="0" y1="0" x2="64" y2="40" stroke={isDark ? '#475569' : '#94a3b8'} strokeWidth="2" />
                </svg>
                <span className="absolute top-1 right-2 font-bold text-xs text-slate-500 select-none">A</span>
                <span className="absolute bottom-1 left-2 font-bold text-xs text-slate-500 select-none">Q</span>
              </th>

              {ALPHABET.map((sym) => (
                <th key={sym} className={`border-2 p-2 min-w-[56px] font-extrabold ${
                  isDark ? 'border-slate-600 text-cyan-400' : 'border-slate-300 text-cyan-700'
                }`}>
                  {sym === 'a0' ? 'a₀' : sym}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {machine.states.map((st) => (
              <tr key={st.id} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                <td className={`border-2 p-2 font-extrabold ${
                  st.isClearState 
                    ? isDark ? 'text-rose-400 bg-rose-950/20' : 'text-rose-600 bg-rose-50'
                    : isDark ? 'border-slate-600 text-amber-400 bg-slate-950/60' : 'border-slate-300 text-amber-600 bg-slate-50'
                }`}>
                  {st.label}
                </td>
                <td className={`border-2 p-2 font-black ${
                  isDark ? 'border-slate-600 text-slate-200 bg-slate-950/80' : 'border-slate-300 text-slate-800 bg-slate-100'
                }`}>
                  {st.id}
                </td>
                {ALPHABET.map((sym) => {
                  const tr = st.transitions[sym];
                  const isHighlighted =
                    hoveredRule &&
                    hoveredRule.state === st.id &&
                    hoveredRule.sym === sym;

                  return (
                    <td
                      key={sym}
                      className={`border-2 p-2 transition-all duration-200 ${
                        isDark ? 'border-slate-600' : 'border-slate-300'
                      } ${
                        isHighlighted
                          ? isDark
                            ? 'bg-cyan-500/40 ring-2 ring-cyan-400 font-black scale-105 shadow-xl'
                            : 'bg-cyan-200 ring-2 ring-cyan-500 font-black scale-105 shadow-md'
                          : isDark ? 'bg-slate-900/40' : 'bg-white'
                      }`}
                    >
                      <CellContent tr={tr} isDark={isDark} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};