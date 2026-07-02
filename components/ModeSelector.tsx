"use client";

import { Mode, MODE_LABELS } from "@/lib/types";

const MODES: Mode[] = [
  "eli10",
  "summarize",
  "translate",
  "checklist",
  "keyTerms",
  "dyslexiaFriendly",
];

interface ModeSelectorProps {
  value: Mode;
  onChange: (mode: Mode) => void;
}

export default function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-semibold text-slate-800">
        Choose a mode
      </legend>
      <div
        role="radiogroup"
        aria-label="Choose a mode"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3"
      >
        {MODES.map((mode) => {
          const active = mode === value;
          return (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(mode)}
              className={`rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50"
              }`}
            >
              {MODE_LABELS[mode]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
