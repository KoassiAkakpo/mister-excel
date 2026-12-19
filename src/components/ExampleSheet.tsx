import { useLayoutEffect, useRef, type CSSProperties } from "react";
import type { Bi, CellFmt, CellInit, ExampleGrid } from "../data/types";
import { parseArea, parseRef } from "../engine/refs";
import { useT } from "../i18n";
import FormulaText from "./FormulaText";

/* Mini-feuille d'exemple, comme une capture d'Excel : barre de formule, grille,
   tableau source, résultat (qui « déborde » quand c'est un tableau dynamique)
   et une annotation manuscrite. */

const colName = (c: number) => String.fromCharCode(64 + c);
const BLUE = "#4F7CD9";

export default function ExampleSheet({ grid, formula }: { grid: ExampleGrid; formula: string }) {
  const { lang, pick } = useT();
  const at = parseRef(grid.at)!;
  const resH = grid.result.length, resW = Math.max(...grid.result.map((r) => r.length));
  const note = grid.note && grid.noteAt ? parseRef(grid.noteAt) : null;
  const copied = grid.copied ? parseArea(grid.copied) : null;

  // Écran étroit : on fait défiler la grille pour que le résultat soit visible d'emblée.
  const scroller = useRef<HTMLDivElement>(null);
  const formulaCell = useRef<HTMLTableCellElement>(null);
  // On défile juste assez pour voir le bord droit du résultat : les données restent visibles à gauche.
  useLayoutEffect(() => {
    const adjust = () => {
      const box = scroller.current, cell = formulaCell.current;
      const last = cell?.parentElement?.children[at.c + resW - 1] as HTMLElement | undefined;
      if (!box || !cell || !last || box.scrollWidth <= box.clientWidth) return;
      // Positions dans la zone qui défile (offsetLeft dépendrait du parent positionné).
      const x0 = box.getBoundingClientRect().left - box.scrollLeft;
      const left = cell.getBoundingClientRect().left - x0;
      const right = last.getBoundingClientRect().right - x0 + 12;
      // Sans dépasser le début du résultat, qui doit rester à droite des numéros de ligne.
      box.scrollLeft = Math.max(0, Math.min(right - box.clientWidth, left - 40));
    };
    adjust();
    document.fonts?.ready.then(adjust);
  }, [lang, resW, at.c]);

  // Une colonne et une ligne vides de plus, comme dans une vraie feuille, et de la place pour la note.
  const cols = Math.max(...grid.rows.map((r) => r.length), at.c + resW - 1, note ? note.c + 2 : 0) + 1;
  const rows = Math.max(grid.rows.length, at.r + resH - 1, note ? note.r + 1 : 0) + 1;

  const inResult = (c: number, r: number) => c >= at.c && c < at.c + resW && r >= at.r && r < at.r + resH;
  const valueAt = (c: number, r: number): CellInit | undefined =>
    inResult(c, r) ? grid.result[r - at.r]?.[c - at.c] : grid.rows[r - 1]?.[c - 1];

  const loc = lang === "fr" ? "fr-FR" : "en-US";
  const show = (v: CellInit | undefined, fmt?: CellFmt): string => {
    if (v === null || v === undefined) return "";
    if (Array.isArray(v)) return pick(v as Bi);
    if (typeof v === "boolean") return lang === "fr" ? (v ? "VRAI" : "FAUX") : (v ? "TRUE" : "FALSE");
    if (typeof v === "string") return fmt === "date" || fmt === "datetime" ? showDate(v, fmt, loc) : v;
    if (typeof v !== "number") return "";
    const n = v;
    const num = (o: Intl.NumberFormatOptions) => new Intl.NumberFormat(loc, o).format(n);
    switch (fmt) {
      case "eur": return num({ style: "currency", currency: "EUR", maximumFractionDigits: Number.isInteger(n) ? 0 : 2 });
      case "eur2": return num({ style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
      case "dec1": return num({ minimumFractionDigits: 1, maximumFractionDigits: 1 });
      case "dec2": return num({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
      case "pct": return num({ style: "percent", maximumFractionDigits: 1 });
      case "pct1": return num({ style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
      case "duration": {
        // Comme le format [h]:mm d'Excel : les heures dépassent 24.
        const m = Math.round(n * 24 * 60);
        return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
      }
      default: return num({ maximumFractionDigits: 4 });
    }
  };

  const head = "border border-[#DCE2D7] bg-[#F3F5EF] px-2 py-1 text-center text-[11px] font-semibold text-[#8A958D]";
  const C = Array.from({ length: cols }, (_, i) => i + 1);
  const R = Array.from({ length: rows }, (_, i) => i + 1);

  return (
    <div className="overflow-hidden rounded-xl border border-[#CFD8CB] bg-white">
      {/* Barre de formule */}
      <div className="flex items-stretch border-b border-[#DCE2D7] bg-[#FBFCF8] text-[13px]">
        <span className="flex w-14 flex-none items-center justify-center border-r border-[#DCE2D7] font-mono text-[12px] font-semibold text-soft">{grid.at}</span>
        <span className="flex w-9 flex-none items-center justify-center border-r border-[#DCE2D7] font-serif text-[15px] italic text-brand">fx</span>
        <span className="min-w-0 flex-1 px-3 py-2 font-mono leading-relaxed break-words text-[#24402F]"><FormulaText formula={formula} wrap /></span>
      </div>
      {/* Grille */}
      <div ref={scroller} className="overflow-x-auto">
        <table className="min-w-full border-collapse text-[13px] [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0">
          <thead>
            <tr>
              <th className={`${head} sticky left-0 z-20 w-8 border-t-0`} />
              {C.map((c) => (
                <th key={c} className={`${head} min-w-[84px] border-t-0 ${c < cols ? "w-[1%]" : ""} ${c === at.c ? "border-b-2 border-b-brand bg-[#E6EFE8] text-brand" : ""}`}>{colName(c)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {R.map((r) => (
              <tr key={r}>
                <th className={`${head} sticky left-0 z-20 ${r === at.r ? "border-r-2 border-r-brand bg-[#E6EFE8] text-brand" : ""}`}>{r}</th>
                {C.map((c) => {
                  const v = valueAt(c, r);
                  const isRes = inResult(c, r);
                  const filled = v !== null && v !== undefined && v !== "";
                  const header = r === 1 && filled;
                  // En-tête vert au-dessus des colonnes de la formule, bleu au-dessus des données.
                  const overResult = header && ((c >= at.c && c < at.c + resW) || (copied !== null && c >= copied.c1 && c <= copied.c2));
                  const style: CSSProperties = {};
                  const edges: string[] = [];
                  if (isRes) {
                    if (r === at.r) edges.push(`inset 0 1.5px 0 ${BLUE}`);
                    if (r === at.r + resH - 1) edges.push(`inset 0 -1.5px 0 ${BLUE}`);
                    if (c === at.c) edges.push(`inset 1.5px 0 0 ${BLUE}`);
                    if (c === at.c + resW - 1) edges.push(`inset -1.5px 0 0 ${BLUE}`);
                  }
                  if (c === at.c && r === at.r) edges.unshift("inset 0 0 0 2px #0E7A4D");
                  if (edges.length) style.boxShadow = edges.join(", ");
                  const isNum = typeof v === "number";
                  return (
                    <td key={c} style={style} ref={c === at.c && r === at.r ? formulaCell : undefined}
                      className={`relative h-[30px] border px-2 whitespace-pre ${
                        header ? `font-bold ${overResult ? "bg-[#E2F1E8]" : "bg-[#E4EDFD]"}` : ""} ${
                        filled || isRes ? "border-[#C9D3C4]" : "border-[#EEF1E9]"} ${isNum ? "text-right tabular-nums" : ""}`}>
                      {show(v, grid.fmt?.[colName(c) + r] ?? grid.fmt?.[colName(c)])}
                      {note && note.c === c && note.r === r && (
                        <span className="pointer-events-none absolute top-0.5 left-2 z-10 w-[230px] font-hand text-[20px] leading-[1.15] whitespace-normal text-[#8A948C]">
                          {pick(grid.note!)}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** "2026-12-18" ou "2026-12-18T14:35", affichée comme Excel le ferait dans chaque langue. */
function showDate(iso: string, fmt: "date" | "datetime", loc: string): string {
  const [d, t] = iso.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, day));
  const out = new Intl.DateTimeFormat(loc, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }).format(date);
  return fmt === "datetime" && t ? `${out} ${t}` : out;
}
