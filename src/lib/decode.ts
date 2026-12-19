/* Décodeur d'erreurs : reconnaît les codes d'erreur dans un texte collé, et diagnostique une formule
   sans connaître ses données (nom inconnu, texte sans guillemets, FAUX oublié, mauvaise langue…). */
import type { ErrorId } from "../data/errors";
import type { Lang } from "../data/types";
import { createEngine, type Ast, type ErrCode, type SheetCtx } from "../engine/engine";
import { BY_EN } from "./functions";

/** Motifs reconnus pour chaque erreur, en français et en anglais (le # est facultatif). */
const PATTERNS: [ErrorId, RegExp][] = [
  ["na", /#?\bN\/A\b|#N\/D/i],
  ["value", /#(VALEUR|VALUE)!?/i],
  ["name", /#(NOM|NAME)\?/i],
  ["div0", /#?DIV\/0!?/i],
  ["ref", /#REF!?/i],
  ["num", /#(NOMBRE|NUM)!/i],
  ["spill", /#(PROPAGATION|SPILL)!?/i],
  ["null", /#(NUL|NULL)!/i],
  ["calc", /#CALC!?/i],
  ["hash", /#{3,}/],
];

export const ENGINE_ERROR: Partial<Record<ErrCode, ErrorId>> = { NA: "na", VALUE: "value", NAME: "name", DIV0: "div0", REF: "ref", NUM: "num" };

export type Finding =
  | { kind: "syntax"; msg: string }
  | { kind: "name"; msg: string }
  | { kind: "vlookupExact"; fn: string }
  | { kind: "matchExact"; fn: string }
  | { kind: "otherLang"; raw: string; right: string };

export interface Diagnosis {
  /** Erreurs repérées dans le texte, ou probables d'après la formule. */
  errors: ErrorId[];
  findings: Finding[];
  /** Fonctions de la formule (noms anglais), dans l'ordre d'apparition. */
  functions: string[];
}

const EMPTY: SheetCtx = { get: () => null, isSelf: () => false };

/** Les formules collées depuis un vrai classeur citent d'autres feuilles (Produits!A2, 'Mes ventes'!B:C)
    et des colonnes entières (A:C), que le moteur du bac à sable ne lit pas. Pour l'analyse, on les remplace
    par une plage locale de même forme. Les textes entre guillemets restent intacts. */
export function localizeRefs(f: string): string {
  return f.split(/("(?:[^"]|"")*"?)/).map((part, i) => i % 2 ? part : part
    .replace(/(?<![#\p{L}\p{N}_.])(?:'(?:[^']|'')*'|[\p{L}_][\p{L}\p{N}_.]*)!/gu, "")
    .replace(/(?<![\p{L}\p{N}_$.])\$?([A-Z]{1,3}):\$?([A-Z]{1,3})(?![\p{L}\p{N}_(])/giu, "$11:$22"),
  ).join("");
}

function calls(n: Ast, out: (Ast & { t: "call" })[] = []) {
  if (n.t === "call") { out.push(n); n.args.forEach((a) => calls(a, out)); }
  else if (n.t === "bin") { calls(n.a, out); calls(n.b, out); }
  else if (n.t === "neg") calls(n.a, out);
  return out;
}

export function diagnose(input: string, lang: Lang): Diagnosis {
  const errors: ErrorId[] = [];
  const add = (id: ErrorId) => { if (!errors.includes(id)) errors.push(id); };
  const text = input.trim();
  // Les codes cités dans le texte (hors formule, ou en résultat collé à côté).
  for (const [id, re] of PATTERNS) if (re.test(text.startsWith("=") ? text.replace(/"[^"]*"/g, "") : text)) add(id);

  const findings: Finding[] = [], functions: string[] = [];
  const f = text.match(/=.*$/s)?.[0];
  if (!f) return { errors, findings, functions };

  const eng = createEngine(lang);
  // Sur une feuille vide, seules les erreurs qui ne dépendent pas des données sont fiables : syntaxe et noms.
  const out = eng.run(localizeRefs(f), EMPTY);
  if (out.kind === "syntax") { if (!out.incomplete) findings.push({ kind: "syntax", msg: out.msg }); return { errors, findings, functions }; }
  if (out.kind === "blank") return { errors, findings, functions };
  if (out.kind === "error" && out.err.code === "NAME") { findings.push({ kind: "name", msg: eng.errMsg(out.err) }); add("name"); }

  for (const c of calls(out.ast)) {
    if (!c.en) continue;
    if (!functions.includes(c.en)) functions.push(c.en);
    const label = eng.fnLabel(c.en, c.raw);
    if (c.en === "VLOOKUP" && c.args.length === 3) { findings.push({ kind: "vlookupExact", fn: label }); add("na"); }
    if (c.en === "MATCH" && c.args.length === 2) { findings.push({ kind: "matchExact", fn: label }); add("na"); }
    // Le moteur accepte les deux langues, Excel non : SUM dans un Excel en français donne #NOM?.
    const e = BY_EN[c.en], right = lang === "fr" ? e.fr : e.en, wrong = lang === "fr" ? e.en : e.fr;
    if (c.raw.toUpperCase() === wrong.toUpperCase() && wrong.toUpperCase() !== right.toUpperCase()) {
      findings.push({ kind: "otherLang", raw: c.raw.toUpperCase(), right });
      add("name");
    }
  }
  return { errors, findings, functions };
}
