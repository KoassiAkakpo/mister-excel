/* Outils pour la barre de formule : coloration façon Excel et infobulle de syntaxe.
   Ils tolèrent les formules incomplètes (on les appelle à chaque frappe). */

import type { Lang } from "../data/types";

/** Couleurs des plages, dans l'ordre d'apparition (comme Excel). */
export const RANGE_COLORS = ["#2563EB", "#DC2626", "#7C3AED", "#059669", "#DB2777", "#EA580C"];

export type FormulaToken =
  | { k: "str" | "fn" | "id" | "o"; s: string }
  | { k: "ref"; s: string; color: string };

export interface RefHighlight { key: string; color: string }

const TOKEN_RE = /("(?:[^"]|"")*"?)|(\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?)(?![\p{L}\p{N}._(])|([\p{L}_][\p{L}\p{N}._]*)|([\s\S])/gu;

/** Découpe la formule en morceaux colorables et liste les références (même couleur pour la même référence). */
export function tokenize(src: string): { tokens: FormulaToken[]; refs: RefHighlight[] } {
  const tokens: FormulaToken[] = [], refs: RefHighlight[] = [], colorOf: Record<string, string> = {};
  for (const m of src.matchAll(TOKEN_RE)) {
    if (m[1] !== undefined) tokens.push({ k: "str", s: m[1] });
    else if (m[2] !== undefined) {
      const key = m[2].replace(/\$/g, "").toUpperCase();
      if (!(key in colorOf)) {
        colorOf[key] = RANGE_COLORS[refs.length % RANGE_COLORS.length];
        refs.push({ key, color: colorOf[key] });
      }
      tokens.push({ k: "ref", s: m[2], color: colorOf[key] });
    } else if (m[3] !== undefined) tokens.push({ k: src[m.index + m[3].length] === "(" ? "fn" : "id", s: m[3] });
    else tokens.push({ k: "o", s: m[4] });
  }
  return { tokens, refs };
}

/** Fonction ouverte sous le curseur et numéro (base 0) de l'argument en cours. */
export function fnContext(text: string, caret: number, lang: Lang): { name: string; arg: number } | null {
  const s = text.slice(0, caret), SEP = lang === "fr" ? ";" : ",";
  const stack: { name: string | null; arg: number }[] = [];
  let inStr = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) { if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true;
    else if (ch === "(") stack.push({ name: /([\p{L}_][\p{L}\p{N}._]*)$/u.exec(s.slice(0, i))?.[1] ?? null, arg: 0 });
    else if (ch === ")") stack.pop();
    else if (ch === SEP && stack.length) stack[stack.length - 1].arg++;
  }
  for (let k = stack.length - 1; k >= 0; k--) {
    const f = stack[k];
    if (f.name) return { name: f.name, arg: f.arg };
  }
  return null;
}

/** Pendant la saisie, un clic sur la feuille insère une référence si le curseur suit « = ( ; + … ». */
export function canInsertRef(text: string, caret: number): boolean {
  const before = text.slice(0, caret).replace(/\s+$/, "");
  return before.startsWith("=") && "=(;,+-*/^&<>:".includes(before.slice(-1));
}
