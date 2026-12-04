import type { OperationMode, StateRow, TuringMachineData, TraceResult, TraceFrame } from '../types';

export const ALPHABET = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a0'];

// Синтез машини Тюрінга для довільного n
export function buildTuringMachine(n: number, mode: OperationMode = 'add'): TuringMachineData {
  const digits = n.toString().split('').reverse().map(Number);
  const k = digits.length;
  const states: StateRow[] = [];

  if (mode === 'add') {
    // ДОДАВАННЯ
    states.push({
      id: 'q1',
      val: digits[0],
      label: `+${digits[0]}`,
      transitions: {},
    });

    for (let i = 1; i < k; i++) {
      const d = digits[i];
      states.push({
        id: `q${2 * i}`,
        val: d,
        label: `+${d}`,
        transitions: {},
      });
      states.push({
        id: `q${2 * i + 1}`,
        val: d + 1,
        label: `+${d + 1}`,
        transitions: {},
      });
    }

    const overflowStateId = `q${2 * k}`;
    states.push({
      id: overflowStateId,
      val: 1,
      label: '+1',
      transitions: {},
    });

    states.forEach((row) => {
      const isOverflowState = row.id === overflowStateId;
      const isUnits = row.id === 'q1';

      let digitIdx = 0;
      if (!isUnits && !isOverflowState) {
        const stateNum = parseInt(row.id.replace('q', ''));
        digitIdx = Math.floor(stateNum / 2);
      } else if (isOverflowState) {
        digitIdx = k;
      }

      const isLastDigitOfN = digitIdx === k - 1;

      ALPHABET.forEach((sym) => {
        if (isUnits && sym === 'a0') {
          row.transitions[sym] = null;
          return;
        }

        const isBlank = sym === 'a0';
        const readVal = isBlank ? 0 : parseInt(sym);
        const sum = readVal + row.val;
        const writeDigit = (sum % 10).toString();
        const hasCarry = sum >= 10;

        let nextState = 'q0';
        let move: 'L' | 'R' | 'S' = 'L';

        if (isOverflowState || isLastDigitOfN) {
          if (hasCarry) {
            nextState = overflowStateId;
            move = 'L';
          } else {
            nextState = 'q0';
            move = 'S';
          }
        } else {
          const nextNoCarryState = `q${2 * (digitIdx + 1)}`;
          const nextCarryState = `q${2 * (digitIdx + 1) + 1}`;
          nextState = hasCarry ? nextCarryState : nextNoCarryState;
          move = 'L';
        }

        row.transitions[sym] = {
          nextState,
          writeSymbol: writeDigit,
          move,
        };
      });
    });

    return { states, overflowStateId };

  } else {
    // ВІДНІМАННЯ ЗІ СТАНАМИ СТИРАННЯ ("стир")
    const firstClearStateId = `q${2 * k + 1}`;

    states.push({
      id: 'q1',
      val: digits[0],
      label: `-${digits[0]}`,
      transitions: {},
    });

    for (let i = 1; i < k; i++) {
      const d = digits[i];
      states.push({
        id: `q${2 * i}`,
        val: d,
        label: `-${d}`,
        transitions: {},
      });
      states.push({
        id: `q${2 * i + 1}`,
        val: d + 1,
        label: `-${d + 1}`,
        transitions: {},
      });
    }

    const borrowCascadeStateId = `q${2 * k}`;
    states.push({
      id: borrowCascadeStateId,
      val: 1,
      label: '-1',
      transitions: {},
    });

    for (let i = 1; i <= k; i++) {
      states.push({
        id: `q${2 * k + i}`,
        val: 0,
        label: 'стир',
        isClearState: true,
        transitions: {},
      });
    }

    states.forEach((row) => {
      if (row.isClearState) {
        const clearIdx = parseInt(row.id.replace('q', '')) - 2 * k;
        const isLastClear = clearIdx === k;

        ALPHABET.forEach((sym) => {
          if (sym === 'a0') {
            row.transitions[sym] = null;
          } else {
            row.transitions[sym] = {
              nextState: isLastClear ? 'q0' : `q${2 * k + clearIdx + 1}`,
              writeSymbol: '0',
              move: isLastClear ? 'S' : 'R',
            };
          }
        });
        return;
      }

      const isBorrowCascade = row.id === borrowCascadeStateId;
      const isUnits = row.id === 'q1';

      let digitIdx = 0;
      if (!isUnits && !isBorrowCascade) {
        const stateNum = parseInt(row.id.replace('q', ''));
        digitIdx = Math.floor(stateNum / 2);
      } else if (isBorrowCascade) {
        digitIdx = k;
      }

      const isLastDigitOfN = digitIdx === k - 1;

      ALPHABET.forEach((sym) => {
        if (sym === 'a0') {
          row.transitions[sym] = {
            nextState: firstClearStateId,
            writeSymbol: 'a0',
            move: 'R',
          };
          return;
        }

        const readVal = parseInt(sym);
        const diff = readVal - row.val;
        const hasBorrow = diff < 0;
        const writeDigit = hasBorrow ? (diff + 10).toString() : diff.toString();

        let nextState = 'q0';
        let move: 'L' | 'R' | 'S' = 'L';

        if (isBorrowCascade || isLastDigitOfN) {
          if (hasBorrow) {
            nextState = borrowCascadeStateId;
            move = 'L';
          } else {
            nextState = 'q0';
            move = 'S';
          }
        } else {
          const nextNoBorrow = `q${2 * (digitIdx + 1)}`;
          const nextWithBorrow = `q${2 * (digitIdx + 1) + 1}`;
          nextState = hasBorrow ? nextWithBorrow : nextNoBorrow;
          move = 'L';
        }

        row.transitions[sym] = {
          nextState,
          writeSymbol: writeDigit,
          move,
        };
      });
    });

    return { states, overflowStateId: borrowCascadeStateId };
  }
}

// Емуляція кроків на стрічці
export function computeTrace(
  machine: TuringMachineData,
  nVal: number,
  x: number,
  mode: OperationMode
): TraceResult | null {
  if (isNaN(x) || x < 0 || x > 1000000) return null;

  const stateMap = new Map<string, StateRow>();
  machine.states.forEach((s) => stateMap.set(s.id, s));

  let tape = x.toString().split('');
  let head = tape.length - 1;
  let currentState = 'q1';
  const frames: TraceFrame[] = [];

  let safety = 0;
  while (currentState !== 'q0' && safety < 120) { // ?
    safety++;

    if (head < 0) {
      tape = ['a0', ...tape];
      head = 0;
    }
    if (head >= tape.length) {
      tape = [...tape, 'a0'];
    }

    const sym = tape[head];
    frames.push({
      tape: [...tape],
      headPos: head,
      state: currentState,
      targetSym: sym,
    });

    const stObj = stateMap.get(currentState);
    if (!stObj) break;
    const act = stObj.transitions[sym];
    if (!act) break;

    if (act.writeSymbol !== 'a0') {
      tape[head] = act.writeSymbol;
    }

    if (act.move === 'L') {
      head -= 1;
      currentState = act.nextState;
    } else if (act.move === 'R') {
      head += 1;
      currentState = act.nextState;
    } else {
      currentState = 'q0';
    }
  }

  const cleanedFinalTape = tape.filter((c) => c !== 'a0');
  while (cleanedFinalTape.length > 1 && cleanedFinalTape[0] === '0') {
    cleanedFinalTape.shift();
  }
  if (cleanedFinalTape.length === 0) cleanedFinalTape.push('0');

  const finalFrame: TraceFrame = {
    tape: cleanedFinalTape,
    headPos: 0,
    state: 'q0',
    targetSym: '',
  };

  return {
    frames,
    finalFrame,
    resultStr: cleanedFinalTape.join(''),
    isClampedToZero: mode === 'sub' && x < nVal,
  };
}