/* Traduction de formules Excel entre le français et l'anglais.
   Traduit : noms de fonctions, séparateur d'arguments (; ↔ ,), virgule décimale (1,5 ↔ 1.5),
   VRAI/FAUX ↔ TRUE/FALSE et codes d'erreur (#NOM? ↔ #NAME?).
   Laisse intacts : texte entre guillemets, noms de feuilles entre apostrophes, références, noms définis.
   Tolérant : une formule incomplète ou fausse est traduite au mieux, jamais rejetée. */

import type { Lang } from "../data/types";
import { BY_EN, ENTRIES } from "../lib/functions";

export interface FnHit { en: string; from: string; to: string }
export type TranslationNote =
  | { kind: "unknown"; names: string[] }
  | { kind: "ambiguous"; name: string; chosen: string; others: string[] }
  | { kind: "array" }
  | { kind: "textFormat" }
  | { kind: "mixedSep" };
export interface Translation { text: string; from: Lang; to: Lang; functions: FnHit[]; notes: TranslationNote[] }

/* ---------- Index des noms ---------- */
let INDEX: { fr: Map<string, string[]>; en: Map<string, string> } | null = null;
function index() {
  if (!INDEX) {
    const fr = new Map<string, string[]>(), en = new Map<string, string>();
    for (const e of ENTRIES) {
      const k = e.fr.toUpperCase();
      fr.set(k, [...(fr.get(k) ?? []), e.en]);
      en.set(e.en.toUpperCase(), e.en);
    }
    INDEX = { fr, en };
  }
  return INDEX;
}
/** Quand un nom français désigne plusieurs fonctions (version moderne et ancienne), on préfère la moderne (avec un point). */
const preferModern = (ens: string[]) => ens.find((x) => x.includes(".")) ?? ens[0];

const ERRORS: readonly (readonly [string, string])[] = [
  ["#NOM?", "#NAME?"], ["#VALEUR!", "#VALUE!"], ["#DIV/0!", "#DIV/0!"], ["#REF!", "#REF!"],
  ["#N/A", "#N/A"], ["#NUL!", "#NULL!"], ["#NOMBRE!", "#NUM!"], ["#PROPAGATION!", "#SPILL!"], ["#CALC!", "#CALC!"],
];
const BOOLS: readonly (readonly [string, string])[] = [["VRAI", "TRUE"], ["FAUX", "FALSE"]];
const IDENT = /[\p{L}_$\\]/u, IDENT_REST = /[\p{L}\p{N}._$\\]/u;
const isDigit = (ch: string | undefined) => !!ch && ch >= "0" && ch <= "9";

/** Langue probable d'une formule, ou null si rien ne permet de trancher (=SOMME… vs =SUM…, ; vs ,). */
export function detectLang(src: string): Lang | null {
  const { fr, en } = index();
  let sFr = 0, sEn = 0;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'") { const end = src.indexOf(ch, i + 1); i = end < 0 ? src.length : end; continue; }
    if (ch === ";") sFr += 2;
    else if (IDENT.test(ch)) {
      let j = i;
      while (j < src.length && IDENT_REST.test(src[j])) j++;
      const u = src.slice(i, j).toUpperCase();
      if (src[j] === "(") {
        const inFr = fr.has(u), inEn = en.has(u);
        if (inFr && !inEn) sFr += 3;
        if (inEn && !inFr) sEn += 3;
      } else if (u === "VRAI" || u === "FAUX") sFr += 2;
      else if (u === "TRUE" || u === "FALSE") sEn += 2;
      i = j - 1;
    } else if (ch === "," && !(isDigit(src[i - 1]) && isDigit(src[i + 1]))) sEn += 1;
  }
  return sFr > sEn ? "fr" : sEn > sFr ? "en" : null;
}

export function translateFormula(src: string, from: Lang): Translation {
  const to: Lang = from === "fr" ? "en" : "fr";
  const { fr: FR, en: EN } = index();
  const SEP = from === "fr" ? ";" : ",", TO_SEP = from === "fr" ? "," : ";";
  const DEC = from === "fr" ? "," : ".", TO_DEC = from === "fr" ? "." : ",";
  const si = from === "fr" ? 0 : 1, ti = 1 - si;

  let out = "";
  const functions: FnHit[] = [], unknown: string[] = [], notes: TranslationNote[] = [];
  const once = (n: TranslationNote) => { if (!notes.some((x) => x.kind === n.kind && JSON.stringify(x) === JSON.stringify(n))) notes.push(n); };

  for (let i = 0; i < src.length;) {
    const ch = src[i];

    // Texte "…" et noms de feuille '…' : recopiés tels quels ("" et '' sont des guillemets échappés).
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < src.length) { if (src[j] === ch) { if (src[j + 1] === ch) { j += 2; continue; } j++; break; } j++; }
      out += src.slice(i, j); i = j; continue;
    }
    // Constantes matricielles {…} : séparateurs propres à chaque version, recopiées et signalées.
    if (ch === "{") {
      const end = src.indexOf("}", i);
      const j = end < 0 ? src.length : end + 1;
      out += src.slice(i, j); i = j; once({ kind: "array" }); continue;
    }
    // Codes d'erreur.
    if (ch === "#") {
      const hit = ERRORS.find((pair) => src.slice(i, i + pair[si].length).toUpperCase() === pair[si]);
      if (hit) { out += hit[ti]; i += hit[si].length; continue; }
      out += ch; i++; continue;
    }
    // Nombres : on change le séparateur décimal.
    if (isDigit(ch)) {
      let j = i;
      while (isDigit(src[j])) j++;
      if (src[j] === DEC && isDigit(src[j + 1])) {
        let k = j + 1;
        while (isDigit(src[k])) k++;
        out += src.slice(i, j) + TO_DEC + src.slice(j + 1, k); i = k; continue;
      }
      out += src.slice(i, j); i = j; continue;
    }
    // Noms : fonctions, booléens, références (A1, $B$2), noms définis.
    if (IDENT.test(ch)) {
      let j = i;
      while (j < src.length && IDENT_REST.test(src[j])) j++;
      let word = src.slice(i, j);
      if (src[j] === "(") {
        word = word.replace(/^_xl(fn|ws)\./i, ""); // préfixes internes d'Excel, visibles dans certains copier-coller
        const u = word.toUpperCase();
        const ens = from === "fr" ? (FR.get(u) ?? (EN.has(u) ? [EN.get(u)!] : undefined)) : (EN.has(u) ? [EN.get(u)!] : FR.get(u));
        if (ens) {
          const en = preferModern(ens), e = BY_EN[en];
          const target = to === "fr" ? e.fr : e.en;
          if (from === "fr" && ens.length > 1) once({ kind: "ambiguous", name: e.fr, chosen: en, others: ens.filter((x) => x !== en) });
          if (en === "TEXT") once({ kind: "textFormat" });
          if (!functions.some((f) => f.en === en)) functions.push({ en, from: from === "fr" ? e.fr : e.en, to: target });
          out += target;
        } else {
          if (!unknown.includes(u)) unknown.push(u);
          out += word;
        }
      } else {
        const b = BOOLS.find((pair) => pair[si] === word.toUpperCase());
        out += b ? b[ti] : word;
      }
      i = j; continue;
    }
    if (ch === SEP) { out += TO_SEP; i++; continue; }
    if (ch === TO_SEP) once({ kind: "mixedSep" });
    out += ch; i++;
  }

  if (unknown.length) notes.unshift({ kind: "unknown", names: unknown });
  return { text: out, from, to, functions, notes };
}
