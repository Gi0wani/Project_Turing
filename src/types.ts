export type OperationMode = 'add' | 'sub';
export type ThemeMode = 'dark' | 'light';

export interface Transition {
  nextState: string;
  writeSymbol: string;
  move: 'L' | 'R' | 'S'; // L = Λ, R = П, S = Зупинка
}

export interface StateRow {
  id: string;
  val: number;
  label: string;
  isClearState?: boolean;
  transitions: Record<string, Transition | null>;
}

export interface TraceFrame {
  tape: string[];
  headPos: number;
  state: string;
  targetSym: string;
}

export interface TraceResult {
  frames: TraceFrame[];
  finalFrame: TraceFrame;
  resultStr: string;
  isClampedToZero: boolean;
}

export interface TuringMachineData {
  states: StateRow[];
  overflowStateId: string;
}

export interface TutorialStage {
  title: string;
  text: string;
  highlight: string | null;
  customBlock?: string;
  isGroupHighlight?: boolean;
}

export interface UserCellState {
  stateNum: string;
  writeSym: string;
  move: 'L' | 'R' | 'S' | '';
}

export type ValidationStatus = 'correct' | 'misplaced' | 'wrong';

export interface TaskData {
  id: number;
  n: number;
  userGrid: Record<string, Record<string, UserCellState>>;
  status: 0 | 1 | 2 | 3;
}