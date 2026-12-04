import React, { useState, useEffect, useRef } from 'react';
import type { OperationMode, TaskData} from '../types';
import { createEmptyTasks, STORAGE_KEY_PREFIX, getDefaultN } from '../utils/practiceUtils';
import { OperationSelectScreen } from './practice/OperationSelectScreen';
import { PracticeHub } from './practice/PracticeHub';
import { TaskWorkspace } from './practice/TaskWorkspace';

interface PracticeSectionProps {
  isDark: boolean;
  isAdmin: boolean;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({ isDark, isAdmin }) => {
  const [selectedOp, setSelectedOp] = useState<OperationMode | null>(null);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);

  const [isSelectActive, setIsSelectActive] = useState<boolean>(true);
  const [isHubActive, setIsHubActive] = useState<boolean>(false);
  const [staggerCount, setStaggerCount] = useState<number>(0);
  const animTimersRef = useRef<number[]>([]);

  // База даних прогресу: [user/admin][add/sub]
  const [allProgress, setAllProgress] = useState<Record<string, Record<OperationMode, Record<number, TaskData>>>>(() => {
    const loadAccountOp = (acc: string, op: OperationMode) => {
      try {
        const key = `${STORAGE_KEY_PREFIX}_${acc}_${op}_v5`;
        const data = localStorage.getItem(key);
        if (data) return JSON.parse(data);
      } catch {
        // fallback
      }
      return createEmptyTasks();
    };

    return {
      user: { add: loadAccountOp('user', 'add'), sub: loadAccountOp('user', 'sub') },
      admin: { add: loadAccountOp('admin', 'add'), sub: loadAccountOp('admin', 'sub') },
    };
  });

  const accountKey = isAdmin ? 'admin' : 'user';
  const currentOp = selectedOp || 'add';
  const tasksState = allProgress[accountKey][currentOp];

  const clearAnimTimers = () => {
    animTimersRef.current.forEach((t) => window.clearTimeout(t));
    animTimersRef.current = [];
  };

  useEffect(() => () => clearAnimTimers(), []);

  // Скидання активного завдання при зміні прав адміна
  useEffect(() => {
    setActiveTaskId(null);
  }, [isAdmin]);

  // АНІМАЦІЯ ВХОДУ В ХАБ
  const handleSelectOperation = (op: OperationMode) => {
    clearAnimTimers();
    setSelectedOp(op);
    setIsSelectActive(false);
    setStaggerCount(0);

    const t0 = window.setTimeout(() => setIsHubActive(true), 50);
    const t1 = window.setTimeout(() => setStaggerCount(1), 250);
    const t2 = window.setTimeout(() => setStaggerCount(2), 370);
    const t3 = window.setTimeout(() => setStaggerCount(3), 490);
    const t4 = window.setTimeout(() => setStaggerCount(4), 610);
    const t5 = window.setTimeout(() => setStaggerCount(5), 730);

    animTimersRef.current = [t0, t1, t2, t3, t4, t5];
  };

  // АНІМАЦІЯ ВИХОДУ З ХАБУ
  const handleBackToSelect = () => {
    clearAnimTimers();

    const t5 = window.setTimeout(() => setStaggerCount(4), 0);
    const t4 = window.setTimeout(() => setStaggerCount(3), 80);
    const t3 = window.setTimeout(() => setStaggerCount(2), 160);
    const t2 = window.setTimeout(() => setStaggerCount(1), 240);
    const t1 = window.setTimeout(() => setStaggerCount(0), 320);

    const tExitHub = window.setTimeout(() => setIsHubActive(false), 380);
    const tEnterSelect = window.setTimeout(() => setIsSelectActive(true), 450);
    const tFinish = window.setTimeout(() => {
      setSelectedOp(null);
      setActiveTaskId(null);
    }, 850);

    animTimersRef.current = [t5, t4, t3, t2, t1, tExitHub, tEnterSelect, tFinish];
  };

  const saveTaskState = (updater: (prevTasks: Record<number, TaskData>) => Record<number, TaskData>) => {
    if (!selectedOp) return;

    setAllProgress((prev) => {
      const currentTasks = prev[accountKey][selectedOp];
      const updatedTasks = updater(currentTasks);

      const updatedAll = {
        ...prev,
        [accountKey]: { ...prev[accountKey], [selectedOp]: updatedTasks },
      };

      try {
        localStorage.setItem(`${STORAGE_KEY_PREFIX}_${accountKey}_${selectedOp}_v5`, JSON.stringify(updatedTasks));
      } catch {
        // storage quota
      }

      return updatedAll;
    });
  };

  const isTask5Unlocked = Boolean(isAdmin || [1, 2, 3, 4].every((id) => tasksState[id]?.status === 3));

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border-2 shadow-2xl grid grid-cols-1 grid-rows-1 min-h-[580px] transition-colors duration-200 ${
        isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      {/* 1. ЕКРАН ВИБОРУ ОПЕРАЦІЇ */}
      <OperationSelectScreen
        isDark={isDark}
        isActive={isSelectActive}
        onSelectOperation={handleSelectOperation}
      />

      {/* 2. ХАБ ЗАВДАНЬ */}
      {selectedOp !== null && activeTaskId === null && (
        <PracticeHub
          isDark={isDark}
          isAdmin={isAdmin}
          selectedOp={selectedOp}
          tasksState={tasksState}
          isTask5Unlocked={isTask5Unlocked}
          staggerCount={staggerCount}
          isActive={isHubActive}
          onOpenTask={(taskId) => {
            saveTaskState((prev) => (prev[taskId].status === 0 ? { ...prev, [taskId]: { ...prev[taskId], status: 1 } } : prev));
            setActiveTaskId(taskId);
          }}
          onBackToSelect={handleBackToSelect}
        />
      )}

      {/* 3. РОБОЧА ОБЛАСТЬ ЗАВДАННЯ */}
      {selectedOp !== null && activeTaskId !== null && (
        <TaskWorkspace
          isDark={isDark}
          isAdmin={isAdmin}
          selectedOp={selectedOp}
          activeTaskId={activeTaskId}
          task={tasksState[activeTaskId]}
          onBackToHub={() => setActiveTaskId(null)}
          onRegenerateN={() =>
            saveTaskState((prev) => ({
              ...prev,
              [activeTaskId]: { ...prev[activeTaskId], n: getDefaultN(activeTaskId), userGrid: {}, status: 1 },
            }))
          }
          onUpdateCell={(rowId, sym, val) =>
            saveTaskState((prev) => {
              const task = prev[activeTaskId];
              const newGrid = { ...task.userGrid, [rowId]: { ...(task.userGrid[rowId] || {}), [sym]: val } };
              const hasValues = Object.values(newGrid).some((r) => Object.values(r).some((c) => c.stateNum || c.writeSym));
              return { ...prev, [activeTaskId]: { ...task, userGrid: newGrid, status: hasValues ? 2 : 1 } };
            })
          }
          onApplyAutoFill={(rowId, items) =>
            saveTaskState((prev) => {
              const task = prev[activeTaskId];
              const rowCopy = { ...(task.userGrid[rowId] || {}) };
              items.forEach((item) => (rowCopy[item.sym] = item.val));
              return { ...prev, [activeTaskId]: { ...task, userGrid: { ...task.userGrid, [rowId]: rowCopy }, status: 2 } };
            })
          }
          onAdminAutoSolve={() =>
            saveTaskState((prev) => ({
              ...prev,
              [activeTaskId]: { ...prev[activeTaskId], status: 3 },
            }))
          }
          onTaskSuccess={() =>
            saveTaskState((prev) => ({
              ...prev,
              [activeTaskId]: { ...prev[activeTaskId], status: 3 },
            }))
          }
        />
      )}
    </div>
  );
};