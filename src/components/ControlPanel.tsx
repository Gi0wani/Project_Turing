import React from 'react';
import type { OperationMode } from '../types';

interface ControlPanelProps {
  mode: OperationMode;
  onModeChange: (m: OperationMode) => void;
  nInput: string;
  setNInput: (val: string) => void;
  onBuildMachine: () => void;
  nError: string;
  isDark: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  onModeChange,
  nInput,
  setNInput,
  onBuildMachine,
  nError,
  isDark,
}) => {
  return (
    <section className={`border-2 p-6 rounded-2xl shadow-xl space-y-6 ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Вибір режиму */}
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
            Режим роботи:
          </label>
          <div className="inline-flex p-1 rounded-xl bg-slate-200 dark:bg-slate-950 border border-slate-300 dark:border-slate-800">
            <button
              onClick={() => onModeChange('add')}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
                mode === 'add'
                  ? 'bg-cyan-500 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ➕ Додавання (x + n)
            </button>
            <button
              onClick={() => onModeChange('sub')}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${
                mode === 'sub'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ➖ Віднімання (x - n)
            </button>
          </div>
        </div>

        {/* Введення константи n */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div>
            <label className={`block text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Константа <span className="font-mono text-cyan-600 dark:text-cyan-400 font-bold">n</span>:
            </label>
            <span className="inline-block mt-1 text-xs px-2.5 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
              Умова: 1 &lt; n &lt; 9999
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              type="number"
              value={nInput}
              onChange={(e) => setNInput(e.target.value)}
              placeholder="225"
              className={`w-full sm:w-32 border-2 rounded-xl px-3 py-2 text-center font-mono text-lg font-bold focus:outline-none transition-colors ${
                isDark 
                  ? 'bg-slate-950 border-slate-700 text-cyan-300 focus:border-cyan-400' 
                  : 'bg-slate-50 border-slate-300 text-cyan-800 focus:border-cyan-600'
              }`}
            />
            <button
              onClick={onBuildMachine}
              className="whitespace-nowrap bg-cyan-600 hover:bg-cyan-500 text-white font-black px-5 py-2.5 rounded-xl shadow-lg shadow-cyan-600/20 active:scale-95 transition-all"
            >
              Побудувати МТ
            </button>
          </div>
        </div>

      </div>

      {nError && (
        <div className="p-3 bg-rose-500/10 border-2 border-rose-500/40 rounded-xl text-rose-500 dark:text-rose-400 text-sm font-semibold">
          {nError}
        </div>
      )}
    </section>
  );
};