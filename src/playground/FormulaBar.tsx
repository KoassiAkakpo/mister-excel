import { useLayoutEffect, useRef, type RefObject } from "react";
import type { FormulaToken } from "../engine/highlight";

export interface Caret { pos: number; focused: boolean }

/** Barre ƒx : un input transparent posé sur un « miroir » qui affiche le même texte en couleurs. */
export default function FormulaBar({ value, tokens, cellName, placeholder, label, inputRef, onChange, onEnter, onCaret }: {
  value: string;
  tokens: FormulaToken[];
  cellName: string;
  placeholder: string;
  label: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (v: string) => void;
  onEnter: () => void;
  onCaret: (c: Caret) => void;
}) {
  const mirrorRef = useRef<HTMLDivElement>(null);

  const sync = () => {
    const input = inputRef.current;
    if (!input) return;
    if (mirrorRef.current) mirrorRef.current.scrollLeft = input.scrollLeft;
    onCaret({ pos: input.selectionStart ?? input.value.length, focused: document.activeElement === input });
  };
  // Garde le miroir aligné après chaque rendu (texte inséré par un clic sur la feuille, etc.).
  useLayoutEffect(() => {
    if (mirrorRef.current && inputRef.current) mirrorRef.current.scrollLeft = inputRef.current.scrollLeft;
  });

  return (
    <div className="flex items-stretch overflow-hidden rounded-[10px] border border-[#CFD8CB] bg-white shadow-card transition focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(14,122,77,.15)]">
      <div className="flex w-[60px] flex-none items-center justify-center border-r border-line bg-subtle font-mono text-[13px] font-semibold text-muted">{cellName}</div>
      <div className="flex w-10 flex-none items-center justify-center border-r border-line font-bold text-brand italic">ƒx</div>
      <div className="relative min-w-0 flex-1">
        <div ref={mirrorRef} aria-hidden className="formula-text pointer-events-none absolute inset-0 overflow-hidden text-ink">
          {tokens.map((tk, i) =>
            tk.k === "ref" ? <span key={i} style={{ color: tk.color }}>{tk.s}</span>
            : tk.k === "str" ? <span key={i} className="text-[#B45309]">{tk.s}</span>
            : tk.k === "fn" ? <span key={i} className="text-brand">{tk.s}</span>
            : tk.s)}
        </div>
        <input
          ref={inputRef}
          value={value}
          aria-label={label}
          placeholder={placeholder}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="formula-text relative z-10 block w-full bg-transparent text-transparent caret-ink outline-none selection:bg-brand/20 placeholder:text-[#A4AEA6]"
          onChange={(ev) => onChange(ev.target.value)}
          onKeyDown={(ev) => { if (ev.key === "Enter") { ev.preventDefault(); onEnter(); } }}
          onKeyUp={sync} onClick={sync} onSelect={sync} onFocus={sync} onBlur={sync} onScroll={sync}
        />
      </div>
    </div>
  );
}
