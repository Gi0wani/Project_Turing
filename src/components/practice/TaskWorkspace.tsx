import React, { useState, useEffect, useMemo } from 'react';
import type { TuringMachineData, Transition, OperationMode, TaskData, UserCellState, ValidationStatus } from '../../types';
import { ALPHABET, buildTuringMachine } from '../../utils/turingLogic';

interface TaskWorkspaceProps {
  isDark: boolean;
  isAdmin: boolean;
  selectedOp: OperationMode;
  activeTaskId: number;
  task: TaskData;
  onBackToHub: () => void;
  onRegenerateN: () => void;
  onUpdateCell: (rowId: string, sym: string, val: UserCellState) => void;
  onApplyAutoFill: (rowId: string, items: { sym: string; val: UserCellState }[]) => void;
  onAdminAutoSolve: () => void;
  onTaskSuccess: () => void;
}

export const TaskWorkspace: React.FC<TaskWorkspaceProps> = ({
  isDark,
  isAdmin,
  selectedOp,
  activeTaskId,
  task,
  onBackToHub,
  onRegenerateN,
  onUpdateCell,
  onApplyAutoFill,
  onAdminAutoSolve,
  onTaskSuccess,
}) => {
  const currentN = task.n;
  const userGrid = task.userGrid;

  const expectedMachine = useMemo<TuringMachineData>(() => {
    return buildTuringMachine(currentN, selectedOp);
  }, [currentN, selectedOp]);

  const [editing, setEditing] = useState<{
    rowId: string;
    sym: string;
    field: 0 | 1 | 2;
  } | null>(null);

  const [autoFillPreview, setAutoFillPreview] = useState<{
    rowId: string;
    items: { sym: string; val: UserCellState }[];
  } | null>(null);

  const [validation, setValidation] = useState<Record<string, Record<string, ValidationStatus>> | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(task.status === 3);

  // Клавіатурне керування
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!editing) return;
      const { rowId, sym, field } = editing;
      const currentCell = userGrid[rowId]?.[sym] || { stateNum: '', writeSym: '', move: '' };

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (field > 0) setEditing({ ...editing, field: (field - 1) as 0 | 1 | 2 });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (field < 2) setEditing({ ...editing, field: (field + 1) as 0 | 1 | 2 });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        confirmCell(rowId, sym);
      } else if (e.key >= '0' && e.key <= '9') {
        if (field === 0) {
          const newNum = currentCell.stateNum.length >= 2 ? e.key : currentCell.stateNum + e.key;
          onUpdateCell(rowId, sym, { ...currentCell, stateNum: newNum });
        } else if (field === 1) {
          onUpdateCell(rowId, sym, { ...currentCell, writeSym: e.key });
        }
      } else if (e.key === 'Backspace') {
        if (field === 0) onUpdateCell(rowId, sym, { ...currentCell, stateNum: currentCell.stateNum.slice(0, -1) });
        else if (field === 1) onUpdateCell(rowId, sym, { ...currentCell, writeSym: '' });
        else if (field === 2) onUpdateCell(rowId, sym, { ...currentCell, move: '' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editing, userGrid]);

  const confirmCell = (rowId: string, sym: string) => {
    const cell = userGrid[rowId]?.[sym];
    setEditing(null);

    if (!cell || cell.writeSym === '') {
      setAutoFillPreview(null);
      return;
    }

    const startDigit = parseInt(cell.writeSym);
    const colIdx = ALPHABET.indexOf(sym);

    if (colIdx >= 0 && colIdx < 9 && !isNaN(startDigit) && startDigit < 9) {
      const items: { sym: string; val: UserCellState }[] = [];
      let curDigit = startDigit + 1;

      for (let i = colIdx + 1; i <= 9; i++) {
        if (curDigit > 9) break;
        items.push({
          sym: ALPHABET[i],
          val: {
            stateNum: cell.stateNum,
            writeSym: curDigit.toString(),
            move: cell.move,
          },
        });
        curDigit++;
      }

      if (items.length > 0) {
        setAutoFillPreview({ rowId, items });
        return;
      }
    }

    setAutoFillPreview(null);
  };

  const handleMoveMouseDown = (e: React.MouseEvent, rowId: string, sym: string) => {
    e.preventDefault();
    const cell = userGrid[rowId]?.[sym] || { stateNum: '', writeSym: '', move: '' };

    if (e.button === 0) onUpdateCell(rowId, sym, { ...cell, move: 'L' });
    else if (e.button === 2) onUpdateCell(rowId, sym, { ...cell, move: 'R' });
    else if (e.button === 1) onUpdateCell(rowId, sym, { ...cell, move: 'S' });
  };

  const verifyTable = () => {
    const results: Record<string, Record<string, ValidationStatus>> = {};
    let allCorrect = true;

    expectedMachine.states.forEach((row) => {
      results[row.id] = {};
      const expectedRowTransitions = Object.values(row.transitions).filter(Boolean) as Transition[];

      ALPHABET.forEach((sym) => {
        const expected = row.transitions[sym];
        const user = userGrid[row.id]?.[sym];

        if (!expected) {
          if (!user || (!user.stateNum && !user.writeSym && !user.move)) {
            results[row.id][sym] = 'correct';
          } else {
            results[row.id][sym] = 'wrong';
            allCorrect = false;
          }
          return;
        }

        if (!user || user.stateNum === '' || user.writeSym === '') {
          results[row.id][sym] = 'wrong';
          allCorrect = false;
          return;
        }

        const userNextState = `q${user.stateNum}`;
        const userMove = user.move === '' ? 'S' : user.move;
        const normalizedWrite = user.writeSym === 'a₀' ? 'a0' : user.writeSym;

        if (
          expected.nextState === userNextState &&
          expected.writeSymbol === normalizedWrite &&
          expected.move === userMove
        ) {
          results[row.id][sym] = 'correct';
        } else {
          const isMisplaced = expectedRowTransitions.some(
            (t) =>
              t.nextState === userNextState &&
              t.writeSymbol === normalizedWrite &&
              t.move === userMove
          );

          results[row.id][sym] = isMisplaced ? 'misplaced' : 'wrong';
          allCorrect = false;
        }
      });
    });

    setValidation(results);
    setIsSuccess(allCorrect);

    if (allCorrect) {
      onTaskSuccess();
    }
  };

  return (
    <div className="col-start-1 row-start-1 w-full p-6 md:p-8 space-y-6 animate-fade-in z-20 bg-inherit">
      {/* ПОВЕРНЕННЯ ТА СТАТУС */}
      <div className="border-b pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all active:scale-95 flex items-center gap-1.5 shadow"
          >
            ← До списку завдань
          </button>

          <span className="text-xs font-mono font-bold text-cyan-400">
            Завдання #{activeTaskId} з 5 ({selectedOp === 'add' ? 'Додавання' : 'Віднімання'})
          </span>
        </div>

        {isAdmin && (
          <button
            onClick={() => {
              onAdminAutoSolve();
              setIsSuccess(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition-all shadow-lg shadow-purple-600/30 flex items-center gap-1.5 animate-pulse"
            title="Заповнити правильними значеннями"
          >
            <span>⚡</span> Автопроходження (Адмін)
          </button>
        )}
      </div>

      {/* ОПИС ЗАВДАННЯ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${
                activeTaskId === 5
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
              }`}
            >
              {activeTaskId === 5 ? '🔥 ФІНАЛЬНЕ ЗАВДАННЯ' : `Завдання #${activeTaskId}`}
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              {activeTaskId <= 2 ? 'n ∈ [10..99]' : activeTaskId <= 4 ? 'n ∈ [100..999]' : 'n ∈ [1000..1200]'}
            </span>
          </div>

          <h2 className={`text-xl font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Сформуйте машину Тюрінга за рівнянням:{' '}
            <span className="font-mono text-cyan-500">
              y = x {selectedOp === 'add' ? '+' : '−'} {currentN}
            </span>
          </h2>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Заповніть переходи у клітинках. Прогрес зберігається автоматично.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => {
              onRegenerateN();
              setIsSuccess(false);
              setValidation(null);
            }}
            className="whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all active:scale-95 shadow flex items-center gap-1.5"
            title="Оновити число для цього завдання"
          >
            <span>🔄</span> Згенерувати інше число
          </button>
        </div>
      </div>

      {/* ТАБЛИЦЯ ДЛЯ ПРАКТИКИ */}
      <div className="overflow-x-auto pb-2 select-none">
        <table
          className={`w-full border-collapse border-2 font-mono text-xs md:text-sm text-center ${
            isDark ? 'border-slate-600' : 'border-slate-300'
          }`}
        >
          <thead>
            <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
              <th
                className={`border-2 w-14 p-2 font-semibold ${
                  isDark ? 'border-slate-600 text-slate-600' : 'border-slate-300 text-slate-400'
                }`}
              >
                ±d
              </th>

              {/* Діагональна клітинка Q \ A */}
              <th
                className={`border-2 w-16 p-0 relative ${
                  isDark ? 'border-slate-600 bg-slate-950' : 'border-slate-300 bg-slate-100'
                }`}
              >
                <svg className="w-full h-10" viewBox="0 0 64 40" preserveAspectRatio="none">
                  <line x1="0" y1="0" x2="64" y2="40" stroke={isDark ? '#475569' : '#94a3b8'} strokeWidth="2" />
                </svg>
                <span className="absolute top-1 right-2 font-bold text-xs text-slate-500 select-none">A</span>
                <span className="absolute bottom-1 left-2 font-bold text-xs text-slate-500 select-none">Q</span>
              </th>

              {ALPHABET.map((sym) => (
                <th
                  key={sym}
                  className={`border-2 p-2 min-w-[56px] font-extrabold ${
                    isDark ? 'border-slate-600 text-cyan-400' : 'border-slate-300 text-cyan-700'
                  }`}
                >
                  {sym === 'a0' ? 'a₀' : sym}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {expectedMachine.states.map((st) => (
              <tr key={st.id} className={isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50'}>
                <td
                  className={`border-2 p-2 font-bold ${
                    isDark ? 'border-slate-600 text-slate-600' : 'border-slate-300 text-slate-300'
                  }`}
                >
                  —
                </td>

                <td
                  className={`border-2 p-2 font-black ${
                    isDark ? 'border-slate-600 text-slate-200 bg-slate-950/80' : 'border-slate-300 text-slate-800 bg-slate-100'
                  }`}
                >
                  {st.id}
                </td>

                {ALPHABET.map((sym) => {
                  const isCurrentEditing = editing?.rowId === st.id && editing?.sym === sym;
                  const cell = userGrid[st.id]?.[sym];

                  const isAutoFillTarget =
                    autoFillPreview &&
                    autoFillPreview.rowId === st.id &&
                    autoFillPreview.items.some((it) => it.sym === sym);
                  const autoFillItem = isAutoFillTarget
                    ? autoFillPreview?.items.find((it) => it.sym === sym)
                    : null;

                  const valStatus = validation?.[st.id]?.[sym];

                  let cellBg = isDark ? 'bg-slate-900/40' : 'bg-white';
                  if (valStatus === 'correct') {
                    cellBg = isDark ? 'bg-emerald-500/20 border-emerald-500' : 'bg-emerald-100 border-emerald-500';
                  } else if (valStatus === 'misplaced') {
                    cellBg = isDark
                      ? 'bg-amber-500/30 border-amber-500 text-amber-200'
                      : 'bg-amber-100 border-amber-500 text-amber-900';
                  } else if (valStatus === 'wrong') {
                    cellBg = isDark
                      ? 'bg-rose-500/30 border-rose-500 text-rose-200'
                      : 'bg-rose-100 border-rose-500 text-rose-900';
                  }

                  return (
                    <td
                      key={sym}
                      onClick={() => {
                        setAutoFillPreview(null);
                        setEditing({ rowId: st.id, sym, field: 0 });
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        if (isCurrentEditing) handleMoveMouseDown(e, st.id, sym);
                      }}
                      onMouseDown={(e) => {
                        // Якщо курсор уже стоїть на полі зсуву (field === 2) — клік будь-якою кнопкою змінює значення
                        if (isCurrentEditing && editing.field === 2) {
                          handleMoveMouseDown(e, st.id, sym);
                        }
                      }}
                      className={`border-2 p-2 cursor-pointer transition-all duration-150 relative ${
                        isDark ? 'border-slate-600' : 'border-slate-300'
                      } ${cellBg} ${
                        isCurrentEditing
                          ? isDark
                            ? 'shadow-[inset_0_3px_6px_rgba(0,0,0,0.8)] ring-2 ring-cyan-400 border-cyan-400 bg-cyan-950/60 scale-[0.97]'
                            : 'shadow-[inset_0_3px_6px_rgba(0,0,0,0.3)] ring-2 ring-cyan-500 border-cyan-500 bg-cyan-50 scale-[0.97]'
                          : ''
                      } ${isAutoFillTarget ? 'border-2 border-white ring-2 ring-white/60 bg-white/10' : ''}`}
                    >
                      {isCurrentEditing ? (
                        <span className="inline-flex items-baseline justify-center font-mono tracking-tight">
                          <span className="text-sm font-bold text-slate-400">q</span>
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditing({ ...editing, field: 0 });
                            }}
                            className={`px-1 rounded text-xs font-bold transition-all ${
                              editing.field === 0
                                ? 'bg-cyan-500 text-slate-950 font-black scale-110 ring-1 ring-cyan-300'
                                : 'text-slate-300 hover:bg-slate-700/50'
                            }`}
                          >
                            {cell?.stateNum || '_'}
                          </span>

                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditing({ ...editing, field: 1 });
                            }}
                            className={`px-1 ml-1 rounded text-base font-extrabold transition-all ${
                              editing.field === 1
                                ? 'bg-amber-400 text-slate-950 font-black scale-110 ring-1 ring-amber-300'
                                : 'text-amber-400 hover:bg-slate-700/50'
                            }`}
                          >
                            {cell?.writeSym || '_'}
                          </span>

                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditing({ ...editing, field: 2 });
                              const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                              onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'L' });
                            }}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setEditing({ ...editing, field: 2 });
                              const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                              onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'R' });
                            }}
                            onMouseDown={(e) => {
                              if (e.button === 1) {
                                e.preventDefault();
                                e.stopPropagation();
                                setEditing({ ...editing, field: 2 });
                                const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                                onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'S' });
                              }
                            }}
                            className={`px-1 ml-1 rounded text-lg font-black transition-all cursor-pointer ${
                              editing.field === 2
                                ? 'bg-emerald-400 text-slate-950 scale-110 ring-1 ring-emerald-300'
                                : cell?.move === 'L'
                                ? 'text-cyan-400'
                                : cell?.move === 'R'
                                ? 'text-emerald-400'
                                : 'text-slate-500'
                            }`}
                            title="ЛКМ: Λ | ПКМ: П | Коліщатко: Зупинка"
                          >
                            {cell?.move === 'L' ? 'Λ' : cell?.move === 'R' ? 'П' : '—'}
                          </span>
                        </span>
                      ) : isAutoFillTarget && autoFillItem ? (
                        <span className="inline-flex items-baseline justify-center font-mono opacity-50 italic">
                          <span className="text-sm font-bold text-slate-400">q</span>
                          <span className="text-[10px] font-bold mr-1 align-sub">{autoFillItem.val.stateNum}</span>
                          <span className="text-base font-extrabold mr-1 text-amber-300">{autoFillItem.val.writeSym}</span>
                          {autoFillItem.val.move === 'L' && <span className="text-lg font-black text-cyan-400">Λ</span>}
                          {autoFillItem.val.move === 'R' && <span className="text-lg font-black text-emerald-400">П</span>}
                        </span>
                      ) : cell && (cell.stateNum || cell.writeSym) ? (
                        <span className="inline-flex items-baseline justify-center font-mono tracking-tight">
                          <span className={`text-sm font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>q</span>
                          <span className={`text-[10px] font-bold mr-1 align-sub ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {cell.stateNum}
                          </span>
                          <span className={`text-base font-extrabold mr-1 ${isDark ? 'text-amber-300' : 'text-amber-600'}`}>
                            {cell.writeSym}
                          </span>
                          {cell.move === 'L' && (
                            <span className={`text-lg font-black scale-y-110 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>Λ</span>
                          )}
                          {cell.move === 'R' && (
                            <span className={`text-lg font-black scale-y-110 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>П</span>
                          )}
                        </span>
                      ) : (
                        <span className="text-slate-600 dark:text-slate-700 font-bold">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ТАКТИЛЬНІ СТРІЛОЧКИ ТА ПІДКАЗКИ */}
      {editing && (
        <div
          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-all ${
            isDark ? 'bg-slate-950 border-cyan-500/40' : 'bg-slate-50 border-cyan-400/50'
          }`}
        >
          <div className="text-xs font-mono font-bold text-slate-400">
            Редагування комірки ({editing.rowId}, {editing.sym === 'a0' ? 'a₀' : editing.sym}):
          </div>

          <div className="flex items-center justify-between w-full max-w-md gap-4">
            <div className="w-12 flex justify-center">
              {editing.field > 0 ? (
                <button
                  onClick={() => setEditing({ ...editing, field: (editing.field - 1) as 0 | 1 | 2 })}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-cyan-600 text-white font-black transition-all shadow active:scale-90"
                  title="Перейти ліворуч"
                >
                  ◀
                </button>
              ) : (
                <div className="w-10 h-10" />
              )}
            </div>

            <div className="text-center font-mono text-xs md:text-sm font-semibold flex-1">
              {editing.field === 0 && (
                <span className="text-cyan-400">
                  Введіть номер стану біля <b>q</b> (з клавіатури 0-9)
                </span>
              )}
              {editing.field === 1 && (
                <span className="text-amber-400">
                  Введіть цифру запису на розряд (з клавіатури 0-9)
                </span>
              )}
              {editing.field === 2 && (
                <div className="space-y-1">
                  <div className="text-emerald-400 font-bold">
                    ЛКМ — <b>Λ</b> (вліво) | ПКМ — <b>П</b> (вправо) | Коліщатко — <b>Зупинка</b>
                  </div>
                  <div className="flex justify-center gap-2 mt-1">
                    <button
                      onClick={() => {
                        const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                        onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'L' });
                      }}
                      className="px-2 py-0.5 rounded bg-cyan-600/30 border border-cyan-500 text-cyan-300 text-xs font-black"
                    >
                      Λ (вліво)
                    </button>
                    <button
                      onClick={() => {
                        const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                        onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'R' });
                      }}
                      className="px-2 py-0.5 rounded bg-emerald-600/30 border border-emerald-500 text-emerald-300 text-xs font-black"
                    >
                      П (вправо)
                    </button>
                    <button
                      onClick={() => {
                        const cell = userGrid[editing.rowId]?.[editing.sym] || { stateNum: '', writeSym: '', move: '' };
                        onUpdateCell(editing.rowId, editing.sym, { ...cell, move: 'S' });
                      }}
                      className="px-2 py-0.5 rounded bg-slate-700 text-slate-300 text-xs font-black"
                    >
                      Зупинка (—)
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="w-12 flex justify-center">
              {editing.field < 2 ? (
                <button
                  onClick={() => setEditing({ ...editing, field: (editing.field + 1) as 0 | 1 | 2 })}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-cyan-600 text-white font-black transition-all shadow active:scale-90"
                  title="Перейти праворуч"
                >
                  ▶
                </button>
              ) : (
                <div className="w-10 h-10" />
              )}
            </div>
          </div>

          <button
            onClick={() => confirmCell(editing.rowId, editing.sym)}
            className="mt-1 px-6 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black text-xs transition-all shadow active:scale-95"
          >
            ✓ Підтвердити клітинку (Enter)
          </button>
        </div>
      )}

      {/* ДОЗАПОВНЕННЯ ВПРАВО */}
      {autoFillPreview && (
        <div
          className={`p-4 rounded-xl border-2 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in ${
            isDark ? 'bg-indigo-950/40 border-indigo-500/50' : 'bg-indigo-50 border-indigo-300'
          }`}
        >
          <div className="text-xs md:text-sm font-semibold text-slate-200">
            🪄 Виявлено закономірність: бажаєте автоматично дозаповнити наступні клітинки рядка до 9?
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                onApplyAutoFill(autoFillPreview.rowId, autoFillPreview.items);
                setAutoFillPreview(null);
              }}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition-all shadow active:scale-95"
            >
              ✓ Заповнити виділені комірки
            </button>
            <button
              onClick={() => setAutoFillPreview(null)}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
            >
              Скасувати
            </button>
          </div>
        </div>
      )}

      {/* ПАНЕЛЬ ПЕРЕВІРКИ */}
      <div className="border-t pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-slate-800">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-rose-500/40 border border-rose-500 inline-block" />
            <span className="text-slate-400">— помилка</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-amber-500/40 border border-amber-500 inline-block" />
            <span className="text-slate-400">— є в рядку, але не тут</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-emerald-500/40 border border-emerald-500 inline-block" />
            <span className="text-slate-400">— вірно</span>
          </div>
        </div>

        <button
          onClick={verifyTable}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-black text-sm tracking-wide shadow-lg shadow-indigo-600/30 active:scale-95 transition-all"
        >
          🔍 Перевірити правильність
        </button>
      </div>

      {/* БАНЕР ПЕРЕМОГИ */}
      {isSuccess && (
        <div
          className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row items-center justify-between gap-4 ${
            activeTaskId === 5
              ? 'bg-amber-950/40 border-amber-500/70 text-amber-200'
              : 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
          }`}
        >
          <div>
            <div className="font-extrabold text-base md:text-lg flex items-center gap-2">
              <span>{activeTaskId === 5 ? '🏆' : '🎉'}</span>
              {activeTaskId === 5
                ? 'ГРАНДІОЗНА ПЕРЕМОГА! Фінальне 4-значне завдання пройдено!'
                : `Чудова робота! Завдання #${activeTaskId} складено абсолютно правильно!`}
            </div>
            <p className="text-xs text-slate-400 mt-1">Прогрес збережено для вашого акаунта.</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onBackToHub}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all shadow"
            >
              До списку завдань 📋
            </button>
          </div>
        </div>
      )}
    </div>
  );
};