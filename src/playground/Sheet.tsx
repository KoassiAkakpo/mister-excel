import { useState, type CSSProperties, type MouseEvent } from "react";
import type { Engine, Scalar } from "../engine/engine";
import { cellKey, colName, type Cell } from "../engine/refs";

export interface ResultView { text: string; state: "ok" | "err" | "typing"; title?: string }

/** La grille : en-têtes A B C…, numéros de ligne, cellules éditables et cellule résultat. */
export default function Sheet({ cols, rows, result, eng, valueAt, isDate, onEdit, display, highlights, picking, win, onPickStart, onPickMove }: {
  cols: number;
  rows: number;
  result: Cell;
  eng: Engine;
  valueAt: (c: number, r: number) => Scalar;
  /** Colonne affichée en dates (19/12/2026). */
  isDate: (c: number) => boolean;
  onEdit: (key: string, text: string) => void;
  display: ResultView;
  highlights: Record<string, CSSProperties>;
  /** Mode insertion : un clic ou un glisser insère une référence dans la formule. */
  picking: boolean;
  win: number;
  onPickStart: (cell: Cell) => void;
  onPickMove: (cell: Cell) => void;
}) {
  const C = Array.from({ length: cols }, (_, i) => i + 1);
  const R = Array.from({ length: rows }, (_, i) => i + 1);
  const th = "border border-line bg-hover px-2 py-1.5 text-center text-xs font-semibold text-[#7A877F]";

  return (
    <div className="mb-4 overflow-x-auto rounded-[10px] border border-[#CFD8CB] bg-white">
      <table className={`w-full border-collapse text-sm select-none [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_tbody_tr:last-child>*]:border-b-0 ${picking ? "cursor-cell [&_input]:cursor-cell" : ""}`}>
        <thead>
          <tr><th className={`${th} min-w-9 border-t-0`} />{C.map((c) => <th key={c} className={`${th} border-t-0`}>{colName(c)}</th>)}</tr>
        </thead>
        <tbody>
          {R.map((r) => (
            <tr key={r}>
              <th className={`${th} min-w-9`}>{r}</th>
              {C.map((c) => {
                const key = cellKey(c, r);
                if (c === result.c && r === result.r) {
                  return (
                    <td key={key} className="h-9 min-w-[118px] border border-line bg-sun-soft p-0 shadow-[inset_0_0_0_2px_#E2C02F]">
                      <div key={win} title={display.title}
                        className={`px-2.5 text-right leading-9 font-extrabold whitespace-nowrap tabular-nums ${win ? "animate-win" : ""} ${
                          display.state === "err" ? "text-[#B42318]" : display.state === "typing" ? "text-[#A4AEA6]" : "text-forest"}`}>
                        {display.text}
                      </div>
                    </td>
                  );
                }
                const pick = (ev: MouseEvent) => { if (picking) { ev.preventDefault(); onPickStart({ c, r }); } };
                return (
                  <td key={key} style={highlights[key]} className="h-9 min-w-[118px] border border-line p-0 transition-colors"
                    onMouseDown={pick} onMouseEnter={() => onPickMove({ c, r })}>
                    <SheetCell cellRef={key} value={valueAt(c, r)} head={r === 1} date={r > 1 && isDate(c)} eng={eng} onEdit={onEdit} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Cellule éditable : affiche la valeur formatée (1 250), et le nombre brut pendant l'édition (1250). */
function SheetCell({ cellRef, value, head, date, eng, onEdit }: {
  cellRef: string; value: Scalar; head: boolean; date: boolean; eng: Engine; onEdit: (key: string, text: string) => void;
}) {
  // Une date s'affiche et se modifie comme dans Excel : 19/12/2026, pas 46375.
  const shown = date && typeof value === "number" ? eng.fmtDate(value) : null;
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      aria-label={cellRef}
      data-cell={cellRef}
      spellCheck={false}
      autoComplete="off"
      value={draft ?? shown ?? eng.fmt(value)}
      onFocus={(ev) => { setDraft(shown ?? eng.toInputText(value)); ev.target.select(); }}
      onBlur={() => setDraft(null)}
      onChange={(ev) => { setDraft(ev.target.value); onEdit(cellRef, ev.target.value); }}
      onKeyDown={(ev) => {
        if (ev.key !== "Enter") return;
        ev.preventDefault();
        // Entrée : on descend d'une ligne, comme dans Excel.
        const m = /^([A-Z]+)(\d+)$/.exec(cellRef)!;
        const below = document.querySelector<HTMLInputElement>(`input[data-cell="${m[1]}${+m[2] + 1}"]`);
        if (below) below.focus(); else ev.currentTarget.blur();
      }}
      className={`block h-9 w-full bg-transparent px-2.5 text-ink outline-none focus:bg-white focus:shadow-[inset_0_0_0_2px_var(--color-brand)] ${
        head ? "font-bold" : ""} ${typeof value === "number" ? "text-right tabular-nums" : ""}`}
    />
  );
}
