import React from 'react';
import type { Transition } from '../types';

interface CellContentProps {
  tr: Transition | null;
  isDark: boolean;
}

export const CellContent: React.FC<CellContentProps> = ({ tr, isDark }) => {
  if (!tr) return <span className={isDark ? "text-slate-600 font-bold" : "text-slate-300 font-bold"}>—</span>;

  const stateIndex = tr.nextState.replace('q', '');
  const displaySym = tr.writeSymbol === 'a0' ? 'a₀' : tr.writeSymbol;

  return (
    <span className="inline-flex items-baseline justify-center font-mono tracking-tight select-none">
      <span className={`text-sm font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>q</span>
      <span className={`text-[10px] font-bold mr-1.5 align-sub ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stateIndex}</span>
      <span className={`text-base font-extrabold mr-1.5 ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>{displaySym}</span>
      {tr.move === 'L' && (
        <span className={`text-lg font-black scale-y-110 inline-block ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>Λ</span>
      )}
      {tr.move === 'R' && (
        <span className={`text-lg font-black scale-y-110 inline-block ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>П</span>
      )}
    </span>
  );
};