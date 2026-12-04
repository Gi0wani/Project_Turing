import type { TaskData } from '../types';

export const STORAGE_KEY_PREFIX = 'turing_prog';

// Генератор чисел n за рівнями складності
export const getDefaultN = (taskId: number): number => {
  if (taskId <= 2) return Math.floor(Math.random() * (99 - 10 + 1)) + 10;
  if (taskId <= 4) return Math.floor(Math.random() * (999 - 100 + 1)) + 100;
  return Math.floor(Math.random() * (1200 - 1000 + 1)) + 1000;
};

// Фабрика створення чистих завдань
export const createEmptyTasks = (): Record<number, TaskData> => ({
  1: { id: 1, n: getDefaultN(1), userGrid: {}, status: 0 },
  2: { id: 2, n: getDefaultN(2), userGrid: {}, status: 0 },
  3: { id: 3, n: getDefaultN(3), userGrid: {}, status: 0 },
  4: { id: 4, n: getDefaultN(4), userGrid: {}, status: 0 },
  5: { id: 5, n: getDefaultN(5), userGrid: {}, status: 0 },
});