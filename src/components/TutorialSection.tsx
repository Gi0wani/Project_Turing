import React, { useState, useEffect, useRef } from 'react';
import type { OperationMode, TuringMachineData } from '../types';
import { tutorialStagesAdd, tutorialStagesSub } from '../data/tutorialStages';
import { ALPHABET } from '../utils/turingLogic';
import { CellContent } from './CellContent';

interface TutorialSectionProps {
  mode: OperationMode;
  tutorialMachineAdd: TuringMachineData;
  tutorialMachineSub: TuringMachineData;
  isDark: boolean;
}

export const TutorialSection: React.FC<TutorialSectionProps> = ({
  mode,
  tutorialMachineAdd,
  tutorialMachineSub,
  isDark,
}) => {
  const [tutStep, setTutStep] = useState<number>(0);
  const [tutTextVisible, setTutTextVisible] = useState<boolean>(false);
  const [tutTableVisible, setTutTableVisible] = useState<boolean>(false);
  const tutTimerRef = useRef<number[]>([]);

  const currentTutStages = mode === 'add' ? tutorialStagesAdd : tutorialStagesSub;
  const currentTutMachine = mode === 'add' ? tutorialMachineAdd : tutorialMachineSub;

  const clearTutTimers = () => {
    tutTimerRef.current.forEach((t) => clearTimeout(t));
    tutTimerRef.current = [];
  };

  // Скидаємо крок при зміні режиму
  useEffect(() => {
    setTutStep(0);
  }, [mode]);

  useEffect(() => {
    setTutTextVisible(false);
    setTutTableVisible(false);
    clearTutTimers();

    const t1 = window.setTimeout(() => setTutTextVisible(true), 150);
    const t2 = window.setTimeout(() => setTutTableVisible(true), 900);

    tutTimerRef.current = [t1, t2];

    return () => clearTutTimers();
  }, [tutStep, mode]);

  return (
    <section className={`border-2 rounded-2xl p-6 shadow-2xl backdrop-blur space-y-6 ${
      isDark ? 'bg-slate-900/90 border-indigo-500/40' : 'bg-white/95 border-indigo-400/50'
    }`}>
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-3 border-b pb-4 ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <span className="text-xs font-mono font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-wider">
            Покроковий розбір побудови ({mode === 'add' ? 'f(x) = x + 225' : 'f(x) = x - 225'})
          </span>
          <h2 className={`text-xl font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {currentTutStages[tutStep].title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            disabled={tutStep === 0}
            onClick={() => setTutStep((s) => Math.max(0, s - 1))}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-40 ${
              isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            }`}
          >
            ← Назад
          </button>
          <span className="text-xs font-mono px-2 text-slate-500">
            {tutStep + 1} / {currentTutStages.length}
          </span>
          <button
            disabled={tutStep === currentTutStages.length - 1}
            onClick={() => setTutStep((s) => Math.min(currentTutStages.length - 1, s + 1))}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition-colors"
          >
            Вперед →
          </button>
        </div>
      </div>

      <div className={`transition-all duration-700 ease-out transform ${
        tutTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}>
        <p className={`text-sm md:text-base leading-relaxed max-w-4xl ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {currentTutStages[tutStep].text}
        </p>
      </div>

      {/* Зразок запису для додавання */}
      {currentTutStages[tutStep].customBlock === 'cell_explain' && (
        <div className={`transition-all duration-700 delay-200 transform ${
          tutTextVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        } border rounded-xl p-5 space-y-4 ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-xs font-mono text-slate-400 font-bold uppercase">
            Анатомія запису команди у комірці:
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 justify-center py-2">
            <div className={`border-2 border-cyan-500 rounded-xl px-6 py-4 shadow-xl flex items-baseline gap-1 select-none ${
              isDark ? 'bg-slate-900' : 'bg-white'
            }`}>
              <span className={`text-3xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>q</span>
              <span className={`text-xl font-bold align-sub mr-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>4</span>
              <span className={`text-4xl font-black mr-2 ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>2</span>
              <span className={`text-4xl font-black ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>Λ</span>
            </div>

            <ul className={`text-xs md:text-sm space-y-2 font-sans ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>q</span>
                <span>— символ стану машини Тюрінга;</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>4</span>
                <span>— індекс наступного стану;</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800 text-amber-300' : 'bg-slate-200 text-amber-600'}`}>2</span>
                <span>— число, що записується на поточному розряді;</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 text-cyan-600'}`}>Λ</span>
                <span>— зсув голівки вліво (якщо порожньо — <b>Зупинка q₀</b>).</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Зразок запису для віднімання */}
      {currentTutStages[tutStep].customBlock === 'cell_explain_sub' && (
        <div className={`transition-all duration-700 delay-200 transform ${
          tutTextVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        } border rounded-xl p-5 space-y-4 ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-xs font-mono text-slate-400 font-bold uppercase">
            Анатомія команд віднімання та розвороту «стир»:
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 justify-center py-2">
            <div className="flex gap-4">
              <div className={`border-2 border-cyan-500 rounded-xl px-5 py-3 shadow-xl flex items-baseline gap-1 select-none ${
                isDark ? 'bg-slate-900' : 'bg-white'
              }`}>
                <span className={`text-2xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>q</span>
                <span className={`text-lg font-bold align-sub mr-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>4</span>
                <span className={`text-3xl font-black mr-1.5 ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>7</span>
                <span className={`text-3xl font-black ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>Λ</span>
              </div>

              <div className={`border-2 border-emerald-500 rounded-xl px-5 py-3 shadow-xl flex items-baseline gap-1 select-none ${
                isDark ? 'bg-slate-900' : 'bg-white'
              }`}>
                <span className={`text-2xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>q</span>
                <span className={`text-lg font-bold align-sub mr-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>7</span>
                <span className={`text-3xl font-black mr-1.5 ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>a₀</span>
                <span className={`text-3xl font-black ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>П</span>
              </div>
            </div>

            <ul className={`text-xs md:text-sm space-y-2 font-sans ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 text-cyan-600'}`}>Λ</span>
                <span>— рух вліво на старший розряд при звичайному розрахунку;</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800 text-emerald-400' : 'bg-slate-200 text-emerald-600'}`}>П</span>
                <span>— <b>рух вправо</b>: активується при переході в стани «стир» для занулення;</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={`font-mono font-bold px-2 py-0.5 rounded ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>стир</span>
                <span>— рядок занулення результату у випадку, коли x &lt; n.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Таблиця для активного етапу туторіалу */}
      {currentTutStages[tutStep].highlight && (
        <div className={`transition-all duration-700 ease-out transform ${
          tutTableVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        } space-y-2`}>
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
            Таблиця машини Тюрінга для f(x) = x {mode === 'add' ? '+' : '-'} 225:
          </div>
          <div className="overflow-x-auto pb-1">
            <table className={`w-full border-collapse border-2 font-mono text-xs md:text-sm text-center ${
              isDark ? 'border-slate-700' : 'border-slate-300'
            }`}>
              <thead>
                <tr className={isDark ? 'bg-slate-950 text-slate-400' : 'bg-slate-100 text-slate-700'}>
                  <th className={`border-2 p-2 w-14 ${isDark ? 'border-slate-700' : 'border-slate-300'}`}>±d</th>
                  <th className={`border-2 p-2 w-16 ${isDark ? 'border-slate-700' : 'border-slate-300'}`}>Q</th>
                  {ALPHABET.map((s) => (
                    <th key={s} className={`border-2 p-2 min-w-[50px] font-bold ${
                      isDark ? 'border-slate-700 text-cyan-400' : 'border-slate-300 text-cyan-700'
                    }`}>
                      {s === 'a0' ? 'a₀' : s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentTutMachine.states.map((st) => {
                  const isFocused = currentTutStages[tutStep].isGroupHighlight
                    ? st.isClearState
                    : st.id === currentTutStages[tutStep].highlight;

                  return (
                    <tr
                      key={st.id}
                      className={`transition-all duration-300 ${
                        isFocused
                          ? isDark ? 'bg-indigo-950/80 font-bold' : 'bg-indigo-50 font-bold ring-2 ring-indigo-400'
                          : 'opacity-30'
                      }`}
                    >
                      <td className={`border-2 p-2 font-bold ${
                        st.isClearState
                          ? isDark ? 'text-rose-400' : 'text-rose-600'
                          : isDark ? 'border-slate-700 text-amber-400' : 'border-slate-300 text-amber-600'
                      }`}>
                        {st.label}
                      </td>
                      <td className={`border-2 p-2 font-bold ${isDark ? 'border-slate-700 text-slate-200' : 'border-slate-300 text-slate-800'}`}>
                        {st.id}
                      </td>
                      {ALPHABET.map((sym) => (
                        <td key={sym} className={`border-2 p-2 ${isDark ? 'border-slate-700' : 'border-slate-300'}`}>
                          <CellContent tr={st.transitions[sym]} isDark={isDark} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};