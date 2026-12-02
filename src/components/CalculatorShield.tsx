import React, { useEffect, useReducer } from 'react';
import { Delete, LockOpen } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import type { LanguageCode } from '../types/nadiscan';

interface CalculatorShieldProps {
  lang: LanguageCode;
  onUnlock: () => void;
}

type Operator = '+' | '-' | '×' | '÷';

interface CalcState {
  display: string;
  storedValue: number | null;
  pendingOp: Operator | null;
  resetNext: boolean;
  lastActionWasEquals: boolean;
  unlocked: boolean;
}

type CalcAction =
  | { type: 'digit'; digit: string }
  | { type: 'operator'; op: Operator }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'backspace' };

const INITIAL_CALC_STATE: CalcState = {
  display: '0',
  storedValue: null,
  pendingOp: null,
  resetNext: false,
  lastActionWasEquals: false,
  unlocked: false,
};

function compute(a: number, b: number, op: Operator): number {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return b === 0 ? 0 : a / b;
  }
}

function calcReducer(state: CalcState, action: CalcAction): CalcState {
  switch (action.type) {
    case 'digit': {
      const { digit } = action;
      if (state.resetNext) {
        return {
          ...state,
          display: digit === '.' ? '0.' : digit,
          resetNext: false,
          lastActionWasEquals: false,
        };
      }
      if (digit === '.' && state.display.includes('.')) {
        return { ...state, lastActionWasEquals: false };
      }
      const nextDisplay =
        state.display === '0' && digit !== '.'
          ? digit
          : state.display.length >= 12
            ? state.display
            : state.display + digit;
      return {
        ...state,
        display: nextDisplay,
        lastActionWasEquals: false,
      };
    }

    case 'operator': {
      const current = parseFloat(state.display) || 0;
      if (state.storedValue !== null && state.pendingOp && !state.resetNext) {
        const result = compute(state.storedValue, current, state.pendingOp);
        return {
          ...state,
          display: String(Number(result.toFixed(6))),
          storedValue: result,
          pendingOp: action.op,
          resetNext: true,
          lastActionWasEquals: false,
        };
      }
      return {
        ...state,
        storedValue: current,
        pendingOp: action.op,
        resetNext: true,
        lastActionWasEquals: false,
      };
    }

    case 'equals': {
      if (state.lastActionWasEquals) {
        return {
          ...state,
          lastActionWasEquals: false,
          unlocked: true,
        };
      }
      if (state.storedValue !== null && state.pendingOp) {
        const current = parseFloat(state.display) || 0;
        const result = compute(state.storedValue, current, state.pendingOp);
        return {
          ...state,
          display: String(Number(result.toFixed(6))),
          storedValue: null,
          pendingOp: null,
          resetNext: true,
          lastActionWasEquals: true,
        };
      }
      return {
        ...state,
        lastActionWasEquals: true,
      };
    }

    case 'clear':
      return INITIAL_CALC_STATE;

    case 'backspace':
      return {
        ...state,
        display: state.display.length <= 1 ? '0' : state.display.slice(0, -1),
        lastActionWasEquals: false,
      };
  }
}

export const CalculatorShield: React.FC<CalculatorShieldProps> = ({
  lang,
  onUnlock,
}) => {
  const t = TRANSLATIONS[lang];
  const [state, dispatch] = useReducer(calcReducer, INITIAL_CALC_STATE);

  useEffect(() => {
    if (state.unlocked) {
      onUnlock();
    }
  }, [onUnlock, state.unlocked]);

  const { display, storedValue, pendingOp } = state;

  const handleDigit = (digit: string) => dispatch({ type: 'digit', digit });
  const handleOperator = (op: Operator) => dispatch({ type: 'operator', op });
  const handleEquals = () => dispatch({ type: 'equals' });
  const handleClear = () => dispatch({ type: 'clear' });
  const handleBackspace = () => dispatch({ type: 'backspace' });

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#FBF9F4] text-[#102A26]"
      role="dialog"
      aria-modal="true"
      aria-label={t.calculatorTitle}
    >
      <header className="flex h-14 items-center justify-between border-b border-[#DCE7E1] px-4">
        <span className="text-[20px] font-bold text-[#102A26]">
          {t.calculatorTitle}
        </span>
        <button
          type="button"
          onClick={onUnlock}
          aria-label="Unlock NadiScan"
          title="Unlock NadiScan"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#6A8882] hover:bg-[#EEF5F1] hover:text-[#0F6E6E]"
        >
          <LockOpen className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-end gap-4 p-4 pb-6">
        <div className="rounded-2xl border border-[#D4E2DC] bg-white p-5 text-right shadow-sm">
          <div className="min-h-[24px] text-[16px] font-medium text-[#5B7771] tabular-nums">
            {storedValue !== null && pendingOp ? `${storedValue} ${pendingOp}` : ''}
          </div>
          <div
            data-testid="calculator-display"
            className="mt-1 truncate text-[42px] font-extrabold text-[#102A26] tabular-nums leading-none"
          >
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button
            type="button"
            onClick={handleClear}
            className="col-span-2 min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-[#EEF5F1] text-[22px] font-bold text-[#0F6E6E] active:scale-[0.97]"
          >
            C
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Backspace"
            className="flex min-h-[64px] items-center justify-center rounded-2xl border border-[#D4E2DC] bg-[#EEF5F1] text-[#0F6E6E] active:scale-[0.97]"
          >
            <Delete className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleOperator('÷')}
            className="min-h-[64px] rounded-2xl bg-[#0F6E6E] text-[24px] font-bold text-white active:scale-[0.97]"
          >
            ÷
          </button>

          {['7', '8', '9'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleDigit(d)}
              className="min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-white text-[24px] font-bold text-[#102A26] active:scale-[0.97]"
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleOperator('×')}
            className="min-h-[64px] rounded-2xl bg-[#0F6E6E] text-[24px] font-bold text-white active:scale-[0.97]"
          >
            ×
          </button>

          {['4', '5', '6'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleDigit(d)}
              className="min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-white text-[24px] font-bold text-[#102A26] active:scale-[0.97]"
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleOperator('-')}
            className="min-h-[64px] rounded-2xl bg-[#0F6E6E] text-[24px] font-bold text-white active:scale-[0.97]"
          >
            -
          </button>

          {['1', '2', '3'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleDigit(d)}
              className="min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-white text-[24px] font-bold text-[#102A26] active:scale-[0.97]"
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleOperator('+')}
            className="min-h-[64px] rounded-2xl bg-[#0F6E6E] text-[24px] font-bold text-white active:scale-[0.97]"
          >
            +
          </button>

          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="col-span-2 min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-white text-[24px] font-bold text-[#102A26] active:scale-[0.97]"
          >
            0
          </button>
          <button
            type="button"
            onClick={() => handleDigit('.')}
            className="min-h-[64px] rounded-2xl border border-[#D4E2DC] bg-white text-[24px] font-bold text-[#102A26] active:scale-[0.97]"
          >
            .
          </button>
          <button
            type="button"
            onClick={handleEquals}
            className="min-h-[64px] rounded-2xl bg-[#1F7A53] text-[26px] font-extrabold text-white active:scale-[0.97]"
          >
            =
          </button>
        </div>

        <p className="text-center text-[13px] font-medium text-[#708D87]">
          {t.calculatorReturnHint}
        </p>
      </div>
    </div>
  );
};
