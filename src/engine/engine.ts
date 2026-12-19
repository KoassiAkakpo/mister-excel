/* Mini-moteur de formules Excel : analyse lexicale → arbre syntaxique → évaluation.
   createEngine(lang) renvoie un moteur réglé pour une langue :
   - fr : arguments séparés par « ; », virgule décimale, messages en français ;
   - en : arguments séparés par « , », point décimal, messages en anglais.
   Les noms de fonctions sont acceptés dans les deux langues. */

import type { Lang } from "../data/types";
import { BY_EN, ENTRIES } from "../lib/functions";
import { dayOfWeek, daysInMonth, formatDate, nowSerial, parseDate, serialOf, ymdOf } from "./dates";
import { cellKey, parseRef } from "./refs";

/* ---------- Types ---------- */
export type Scalar = number | string | boolean | null;
export interface RangeVal { range: true; c1: number; r1: number; c2: number; r2: number; w: number; h: number; vals: Scalar[][] }
type Value = Scalar | RangeVal;

export type Ast =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "bool"; v: boolean }
  | { t: "empty" }
  | { t: "name"; v: string }
  | { t: "ref"; c: number; r: number }
  | { t: "range"; c1: number; r1: number; c2: number; r2: number }
  | { t: "neg"; a: Ast }
  | { t: "bin"; op: string; a: Ast; b: Ast }
  | { t: "call"; raw: string; en: string | null; args: Ast[] };

/** Ce que le moteur peut lire de la feuille. */
export interface SheetCtx {
  get(c: number, r: number): Scalar;
  /** Vrai si la zone contient la cellule de la formule (référence circulaire). */
  isSelf(c1: number, r1: number, c2: number, r2: number): boolean;
}

export type ErrCode = "NAME" | "VALUE" | "DIV0" | "REF" | "NA" | "NUM" | "SOON";

/** Erreur Excel (#NOM?, #VALEUR!…). SOON : fonction connue mais pas encore calculée par le moteur. */
export class XlErr {
  code: ErrCode;
  msg: string;
  constructor(code: ErrCode, msg = "") { this.code = code; this.msg = msg; }
}
/** Formule mal écrite. incomplete : simplement pas finie (on est en train de la taper). */
export class SynErr {
  msg: string;
  incomplete: boolean;
  constructor(msg: string, incomplete = false) { this.msg = msg; this.incomplete = incomplete; }
}

export type RunResult =
  | { kind: "blank" }
  | { kind: "syntax"; msg: string; incomplete: boolean }
  | { kind: "error"; err: XlErr; ast: Ast }
  | { kind: "value"; v: Exclude<Scalar, null>; ast: Ast };

interface Token { t: "str" | "num" | "fn" | "ref" | "bool" | "name" | "sep" | "op"; v?: string | number | boolean; raw: string }
type FnImpl =
  | { min: number; max: number; lazy?: false; f: (a: Value[], label: string) => Value }
  | { min: number; max: number; lazy: true; f: (n: Ast[], E: (n: Ast) => Value) => Value };

/* ---------- Noms de fonctions (partagés par les deux langues) ---------- */
let FN_FR: Record<string, string> | null = null;
let FN_EN: Record<string, string> = {};
function fnIndex() {
  if (!FN_FR) {
    FN_FR = {};
    for (const e of ENTRIES) { FN_FR[e.fr.toUpperCase()] = e.en; FN_EN[e.en.toUpperCase()] = e.en; }
  }
  return { fr: FN_FR, en: FN_EN };
}
function lev(a: string, b: string, cap: number): number {
  if (Math.abs(a.length - b.length) >= cap) return cap;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

const ERR_LABEL: Record<ErrCode, readonly [string, string]> = {
  NAME: ["#NOM?", "#NAME?"], VALUE: ["#VALEUR!", "#VALUE!"], DIV0: ["#DIV/0!", "#DIV/0!"],
  REF: ["#REF!", "#REF!"], NA: ["#N/A", "#N/A"], NUM: ["#NOMBRE!", "#NUM!"], SOON: ["?", "?"],
};
const ERR_DEFAULT: Partial<Record<ErrCode, readonly [string, string]>> = {
  NAME: ["Excel ne reconnaît pas un nom dans la formule.", "Excel doesn't recognise a name in the formula."],
  VALUE: ["Un élément n'a pas le bon type, par exemple du texte à la place d'un nombre.", "Something has the wrong type, for example text where a number is expected."],
  DIV0: ["La formule divise par zéro, ou par une cellule vide.", "The formula divides by zero, or by an empty cell."],
  REF: ["La formule fait référence à une cellule impossible.", "The formula refers to an impossible cell."],
  NA: ["Valeur non disponible.", "Value not available."],
  NUM: ["Un nombre est impossible ici, par exemple une date avant 1900.", "A number is impossible here, for example a date before 1900."],
};

const isRange = (v: unknown): v is RangeVal => typeof v === "object" && v !== null && (v as RangeVal).range === true;

/** Un appel utilise-t-il la fonction `en` quelque part dans l'arbre ? */
export function astUses(n: Ast, en: string): boolean {
  switch (n.t) {
    case "call": return n.en === en || n.args.some((x) => astUses(x, en));
    case "bin": return astUses(n.a, en) || astUses(n.b, en);
    case "neg": return astUses(n.a, en);
    default: return false;
  }
}

/* ---------- Le moteur ---------- */
export type Engine = ReturnType<typeof makeEngine>;
const ENGINES: Partial<Record<Lang, Engine>> = {};
export const createEngine = (lang: Lang): Engine => (ENGINES[lang] ??= makeEngine(lang));

function makeEngine(lang: Lang) {
  const fr = lang === "fr";
  const bi = (f: string, e: string) => (fr ? f : e);
  const SEP = fr ? ";" : ",", DEC = fr ? "," : ".", WRONG_SEP = fr ? "," : ";";

  /* Nombre tapé en texte : "1 250,5" (fr) ou "1,250.5" (en). */
  function num(s: string): number | null {
    let x = s.trim().replace(/[\s\u00a0\u202f]/g, "");
    if (!x) return null;
    x = fr ? x.replace(",", ".") : x.replace(/,(?=\d{3}(\D|$))/g, "");
    return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(x) ? parseFloat(x) : null;
  }
  function fnLookup(raw: string): string | null {
    const { fr: F, en: E } = fnIndex(), u = raw.toUpperCase();
    return fr ? (F[u] ?? E[u] ?? null) : (E[u] ?? F[u] ?? null);
  }
  const fnLabel = (en: string | null, raw: string) =>
    en && BY_EN[en] ? (fr ? BY_EN[en].fr : BY_EN[en].en) : raw.toUpperCase();
  function unknownFnMsg(raw: string) {
    const u = raw.toUpperCase();
    let best: string | null = null, bd = 3;
    for (const e of ENTRIES) {
      const n = fr ? e.fr : e.en, d = lev(u, n.toUpperCase(), bd);
      if (d < bd) { bd = d; best = n; }
    }
    return bi(`Excel ne connaît aucune fonction « ${raw} ».`, `Excel has no function called "${raw}".`) +
      (best ? bi(` Vouliez-vous écrire ${best} ?`, ` Did you mean ${best}?`) : bi(" Vérifiez l'orthographe.", " Check the spelling."));
  }

  /* ---------- Analyse lexicale ---------- */
  function lex(src: string): Token[] {
    const isDigit = (ch: string | undefined) => !!ch && ch >= "0" && ch <= "9";
    const toks: Token[] = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '"') {
        let j = i + 1, s = "";
        for (;;) {
          if (j >= src.length) throw new SynErr(bi('Il manque un guillemet fermant ".', 'A closing quote " is missing.'), true);
          if (src[j] === '"') { if (src[j + 1] === '"') { s += '"'; j += 2; continue; } break; }
          s += src[j++];
        }
        toks.push({ t: "str", v: s, raw: src.slice(i, j + 1) });
        i = j + 1; continue;
      }
      if (isDigit(ch) || (ch === DEC && isDigit(src[i + 1]))) {
        let j = i;
        while (isDigit(src[j])) j++;
        if (src[j] === DEC && isDigit(src[j + 1])) { j++; while (isDigit(src[j])) j++; }
        let v = parseFloat(src.slice(i, j).replace(DEC, "."));
        if (src[j] === "%") { v /= 100; j++; }
        toks.push({ t: "num", v, raw: src.slice(i, j) });
        i = j; continue;
      }
      if (/[\p{L}_$]/u.test(ch)) {
        let j = i;
        while (j < src.length && /[\p{L}\p{N}._$]/u.test(src[j])) j++;
        const w = src.slice(i, j);
        if (src[j] === "(") toks.push({ t: "fn", v: w, raw: w });
        else if (parseRef(w)) toks.push({ t: "ref", v: w, raw: w });
        else if (/^(VRAI|TRUE)$/i.test(w)) toks.push({ t: "bool", v: true, raw: w });
        else if (/^(FAUX|FALSE)$/i.test(w)) toks.push({ t: "bool", v: false, raw: w });
        else toks.push({ t: "name", v: w, raw: w });
        i = j; continue;
      }
      if (ch === SEP) { toks.push({ t: "sep", raw: ch }); i++; continue; }
      if (ch === WRONG_SEP) throw new SynErr(fr
        ? "En français, les arguments se séparent par un point-virgule (;), pas par une virgule. La virgule sert aux décimales."
        : "In English Excel, arguments are separated by commas (,), not semicolons.");
      const two = src.slice(i, i + 2);
      if (two === "<=" || two === ">=" || two === "<>") { toks.push({ t: "op", v: two, raw: two }); i += 2; continue; }
      if ("+-*/^&=<>():".includes(ch)) { toks.push({ t: "op", v: ch, raw: ch }); i++; continue; }
      throw new SynErr(bi(`Caractère inattendu : « ${ch} ».`, `Unexpected character: "${ch}".`));
    }
    return toks;
  }

  /* ---------- Analyse syntaxique (descente récursive) ---------- */
  function parse(src: string): Ast | null {
    const s = src.trim();
    if (!s) return null;
    if (s[0] !== "=") throw new SynErr(bi("Une formule commence toujours par le signe =.", "A formula always starts with an = sign."));
    const toks = lex(s.slice(1));
    let p = 0;
    const peek = (): Token | undefined => toks[p];
    const isOp = (v: string) => toks[p]?.t === "op" && toks[p].v === v;
    const end = () => new SynErr(bi("La formule n'est pas terminée.", "The formula isn't finished."), true);
    const noClose = () => new SynErr(bi("Il manque une parenthèse fermante « ) ».", 'A closing parenthesis ")" is missing.'), true);
    function unexpected(k: Token) {
      const prev = toks[p - 1];
      if (k.t === "op" && k.v === ")") return new SynErr(bi("Il y a une parenthèse fermante en trop.", "There's one closing parenthesis too many."));
      if (k.t === "op" && k.v === "(" && prev?.t === "name") return new SynErr(bi("Pas d'espace entre le nom de la fonction et sa parenthèse.", "No space between the function name and its parenthesis."));
      return new SynErr(bi(`« ${k.raw} » est mal placé ici. Il manque peut-être un opérateur ou un séparateur.`, `"${k.raw}" is out of place here. Maybe an operator or a separator is missing.`));
    }
    const CMP = ["=", "<>", "<", ">", "<=", ">="];
    const binLoop = (next: () => Ast, ops: string[]) => () => {
      let a = next();
      while (peek()?.t === "op" && ops.includes(peek()!.v as string)) {
        const op = toks[p++].v as string;
        a = { t: "bin", op, a, b: next() };
      }
      return a;
    };
    const prim = (): Ast => {
      const k = toks[p++];
      if (!k) throw end();
      if (k.t === "num") return { t: "num", v: k.v as number };
      if (k.t === "str") return { t: "str", v: k.v as string };
      if (k.t === "bool") return { t: "bool", v: k.v as boolean };
      if (k.t === "name") return { t: "name", v: k.v as string };
      if (k.t === "ref") {
        const a = parseRef(k.v as string)!;
        if (!isOp(":")) return { t: "ref", c: a.c, r: a.r };
        p++;
        const k2 = toks[p++];
        if (!k2) throw end();
        if (k2.t !== "ref") throw new SynErr(bi("Après « : », il faut une cellule, par exemple A9.", 'After ":" you need a cell, e.g. A9.'));
        const b = parseRef(k2.v as string)!;
        return { t: "range", c1: Math.min(a.c, b.c), r1: Math.min(a.r, b.r), c2: Math.max(a.c, b.c), r2: Math.max(a.r, b.r) };
      }
      if (k.t === "fn") {
        p++; // la parenthèse ouvrante
        const node: Ast & { t: "call" } = { t: "call", raw: k.v as string, en: fnLookup(k.v as string), args: [] };
        if (!peek()) throw noClose();
        if (isOp(")")) { p++; return node; }
        for (;;) {
          const nk = peek();
          node.args.push(nk && (nk.t === "sep" || isOp(")")) ? { t: "empty" } : cmp());
          const after = peek();
          if (!after) throw noClose();
          if (after.t === "sep") { p++; if (!peek()) throw end(); continue; }
          if (isOp(")")) { p++; return node; }
          throw unexpected(after);
        }
      }
      if (k.t === "op" && k.v === "(") {
        const e = cmp();
        const after = peek();
        if (!after) throw noClose();
        if (!isOp(")")) throw unexpected(after);
        p++;
        return e;
      }
      p--;
      throw unexpected(k);
    };
    const pow = (): Ast => {
      let a = prim();
      while (isOp("^")) { p++; a = { t: "bin", op: "^", a, b: una() }; }
      return a;
    };
    const una = (): Ast => {
      if (isOp("-")) { p++; return { t: "neg", a: una() }; }
      if (isOp("+")) { p++; return una(); }
      return pow();
    };
    const mul = binLoop(una, ["*", "/"]);
    const add = binLoop(mul, ["+", "-"]);
    const cat = binLoop(add, ["&"]);
    const cmp = binLoop(cat, CMP);
    const ast = cmp();
    if (p < toks.length) throw unexpected(toks[p]);
    return ast;
  }

  /* ---------- Conversions ---------- */
  function scalar(v: Value): Scalar {
    if (!isRange(v)) return v;
    if (v.w === 1 && v.h === 1) return v.vals[0][0];
    throw new XlErr("VALUE", bi("Une plage entière ne peut pas être utilisée ici. Prenez une seule cellule, ou une fonction comme SOMME.", "A whole range can't be used here. Use a single cell, or a function such as SUM."));
  }
  function toNum(v: Scalar): number {
    if (v === null) return 0;
    if (typeof v === "number") return v;
    if (typeof v === "boolean") return v ? 1 : 0;
    const n = num(v);
    if (n === null) throw new XlErr("VALUE", bi(`« ${v} » est du texte : on ne peut pas calculer avec.`, `"${v}" is text: it can't be used in a calculation.`));
    return n;
  }
  /** Texte d'une valeur, sans séparateur de milliers (concaténation, saisie). */
  function toStr(v: Scalar): string {
    if (v === null) return "";
    if (typeof v === "boolean") return v ? bi("VRAI", "TRUE") : bi("FAUX", "FALSE");
    if (typeof v === "number") { const s = String(+v.toPrecision(15)); return fr ? s.replace(".", ",") : s; }
    return v;
  }
  function toBool(v: Scalar): boolean {
    if (typeof v === "boolean") return v;
    if (typeof v === "number") return v !== 0;
    if (v === null) return false;
    if (/^(VRAI|TRUE)$/i.test(v)) return true;
    if (/^(FAUX|FALSE)$/i.test(v)) return false;
    throw new XlErr("VALUE", bi(`« ${v} » n'est ni VRAI ni FAUX.`, `"${v}" is neither TRUE nor FALSE.`));
  }
  function cmpVals(a: Scalar, b: Scalar): number {
    const rank = (v: Scalar) => (typeof v === "number" ? 0 : typeof v === "string" ? 1 : 2);
    if (a === null) a = typeof b === "string" ? "" : typeof b === "boolean" ? false : 0;
    if (b === null) b = typeof a === "string" ? "" : typeof a === "boolean" ? false : 0;
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    if (typeof a === "string") { const x = a.toLowerCase(), y = (b as string).toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
    return a! < b! ? -1 : a! > b! ? 1 : 0;
  }
  function binop(op: string, a: Scalar, b: Scalar): Scalar {
    switch (op) {
      case "+": return toNum(a) + toNum(b);
      case "-": return toNum(a) - toNum(b);
      case "*": return toNum(a) * toNum(b);
      case "/": { const d = toNum(b); if (d === 0) throw new XlErr("DIV0"); return toNum(a) / d; }
      case "^": return Math.pow(toNum(a), toNum(b));
      case "&": return toStr(a) + toStr(b);
    }
    const c = cmpVals(a, b);
    return ({ "=": c === 0, "<>": c !== 0, "<": c < 0, ">": c > 0, "<=": c <= 0, ">=": c >= 0 } as Record<string, boolean>)[op];
  }

  /* ---------- Critères façon SOMME.SI : 1250, "Paris", ">1000", "<>Paris", "C*"… ---------- */
  function wildcard(s: string): RegExp {
    let re = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === "~" && "*?~".includes(s[i + 1] ?? "")) { re += "\\" + s[++i]; continue; }
      re += ch === "*" ? "[\\s\\S]*" : ch === "?" ? "[\\s\\S]" : ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
    }
    return new RegExp("^" + re + "$", "i");
  }
  function critOf(v: Value): (x: Scalar) => boolean {
    const c = scalar(v);
    if (typeof c === "number") return (x) => typeof x === "number" && x === c;
    if (typeof c === "boolean") return (x) => x === c;
    const m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c ?? "")!;
    const op = m[1] || "=", rest = m[2], n = num(rest);
    if (n !== null) {
      const f = ({ "=": (x: number) => x === n, "<>": (x: number) => x !== n, "<": (x: number) => x < n, ">": (x: number) => x > n, "<=": (x: number) => x <= n, ">=": (x: number) => x >= n } as Record<string, (x: number) => boolean>)[op];
      return (x) => (typeof x === "number" ? f(x) : op === "<>");
    }
    if (op === "=" || op === "<>") {
      const re = rest === "" ? null : wildcard(rest);
      const eq = (x: Scalar) => (re ? typeof x === "string" && re.test(x) : x === null || x === "");
      return op === "=" ? eq : (x) => !eq(x);
    }
    const r = rest.toLowerCase();
    const f = ({ "<": (a: string) => a < r, ">": (a: string) => a > r, "<=": (a: string) => a <= r, ">=": (a: string) => a >= r } as Record<string, (a: string) => boolean>)[op];
    return (x) => typeof x === "string" && f(x.toLowerCase());
  }

  /* ---------- Fonctions disponibles ---------- */
  let ctx: SheetCtx; // feuille de l'évaluation en cours (l'évaluation est synchrone)
  function mkRange(c1: number, r1: number, c2: number, r2: number): RangeVal {
    if ((c2 - c1 + 1) * (r2 - r1 + 1) > 10000) throw new XlErr("VALUE", bi("Cette plage est trop grande pour le bac à sable.", "This range is too large for the sandbox."));
    const vals: Scalar[][] = [];
    for (let r = r1; r <= r2; r++) { const row: Scalar[] = []; for (let c = c1; c <= c2; c++) row.push(ctx.get(c, r)); vals.push(row); }
    return { range: true, c1, r1, c2, r2, w: c2 - c1 + 1, h: r2 - r1 + 1, vals };
  }
  function needRange(v: Value, label: string, pos: number): RangeVal {
    if (isRange(v)) return v;
    throw new XlErr("VALUE", bi(`L'argument ${pos} de ${label} doit être une plage de cellules, par exemple A2:A9.`, `Argument ${pos} of ${label} must be a cell range, e.g. A2:A9.`));
  }
  /* Comme Excel : la plage à additionner prend la forme de la plage testée, depuis son coin haut-gauche. */
  const reshape = (S: RangeVal, R: RangeVal) => (S.w === R.w && S.h === R.h ? S : mkRange(S.c1, S.r1, S.c1 + R.w - 1, S.r1 + R.h - 1));
  const optRange = (a: Value[], i: number, label: string, R: RangeVal) =>
    a[i] !== undefined && a[i] !== null ? reshape(needRange(a[i], label, i + 1), R) : R;
  function nums(args: Value[]): number[] {
    const out: number[] = [];
    for (const v of args) {
      if (isRange(v)) v.vals.flat().forEach((x) => { if (typeof x === "number") out.push(x); });
      else if (v !== null) out.push(toNum(v));
    }
    return out;
  }
  function bools(args: Value[]): boolean[] {
    const out: boolean[] = [];
    for (const v of args) {
      if (isRange(v)) v.vals.flat().forEach((x) => { if (typeof x === "boolean") out.push(x); else if (typeof x === "number") out.push(x !== 0); });
      else if (v !== null) out.push(toBool(v));
    }
    if (!out.length) throw new XlErr("VALUE");
    return out;
  }
  const div0 = () => new XlErr("DIV0", bi("Aucune valeur à moyenner : la division se fait par zéro.", "No values to average: it divides by zero."));
  const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
  /** Pour SOMME.SI.ENS / NB.SI.ENS : (i, j) → toutes les paires plage + critère sont-elles vraies ? */
  function ifsPairs(a: Value[], start: number, label: string) {
    const pairs: { R: RangeVal; test: (x: Scalar) => boolean }[] = [];
    for (let i = start; i < a.length; i += 2) pairs.push({ R: needRange(a[i], label, i + 1), test: critOf(a[i + 1]) });
    const { w, h } = pairs[0].R;
    if (pairs.some((q) => q.R.w !== w || q.R.h !== h)) throw new XlErr("VALUE", bi("Toutes les plages doivent avoir la même taille.", "Every range must be the same size."));
    return { w, h, ok: (i: number, j: number) => pairs.every((q) => q.test(q.R.vals[i][j])) };
  }
  /** Valeurs de S (sur la forme de R) dont la cellule de R passe le test. */
  function picked(R: RangeVal, S: RangeVal, test: (x: Scalar) => boolean): number[] {
    const out: number[] = [];
    R.vals.forEach((row, i) => row.forEach((x, j) => { const y = S.vals[i][j]; if (test(x) && typeof y === "number") out.push(y); }));
    return out;
  }

  const FX: Record<string, FnImpl> = {
    SUM: { min: 1, max: 255, f: (a) => sum(nums(a)) },
    AVERAGE: { min: 1, max: 255, f: (a) => { const n = nums(a); if (!n.length) throw div0(); return sum(n) / n.length; } },
    MIN: { min: 1, max: 255, f: (a) => { const n = nums(a); return n.length ? Math.min(...n) : 0; } },
    MAX: { min: 1, max: 255, f: (a) => { const n = nums(a); return n.length ? Math.max(...n) : 0; } },
    COUNT: { min: 1, max: 255, f: (a) => a.reduce<number>((k, v) => k + (isRange(v) ? v.vals.flat().filter((x) => typeof x === "number").length : typeof v === "number" || (typeof v === "string" && num(v) !== null) ? 1 : 0), 0) },
    COUNTA: { min: 1, max: 255, f: (a) => a.reduce<number>((k, v) => k + (isRange(v) ? v.vals.flat().filter((x) => x !== null && x !== "").length : 1), 0) },
    ROUND: { min: 2, max: 2, f: ([x, d]) => { const n = toNum(scalar(x)), f = 10 ** Math.trunc(toNum(scalar(d))); return Math.sign(n) * Math.round(Math.abs(n) * f + 1e-9) / f; } },
    ABS: { min: 1, max: 1, f: ([x]) => Math.abs(toNum(scalar(x))) },
    // ENT arrondit vers le bas (ENT(-2,5) = -3), TRONQUE coupe les décimales (-2).
    INT: { min: 1, max: 1, f: ([x]) => Math.floor(toNum(scalar(x)) + 1e-12) },
    TRUNC: { min: 1, max: 2, f: ([x, d]) => { const f = 10 ** Math.trunc(toNum(scalar(d ?? 0))), n = toNum(scalar(x)); return Math.trunc(n * f + Math.sign(n) * 1e-9) / f; } },
    ROUNDUP: { min: 2, max: 2, f: ([x, d]) => { const n = toNum(scalar(x)), f = 10 ** Math.trunc(toNum(scalar(d))); return Math.sign(n) * Math.ceil(Math.abs(n) * f - 1e-9) / f; } },
    ROUNDDOWN: { min: 2, max: 2, f: ([x, d]) => { const n = toNum(scalar(x)), f = 10 ** Math.trunc(toNum(scalar(d))); return Math.sign(n) * Math.floor(Math.abs(n) * f + 1e-9) / f; } },
    MOD: { min: 2, max: 2, f: ([x, d]) => {
      const n = toNum(scalar(x)), m = toNum(scalar(d));
      if (m === 0) throw new XlErr("DIV0", bi("MOD divise par zéro : le diviseur ne peut pas valoir 0.", "MOD divides by zero: the divisor can't be 0."));
      return n - m * Math.floor(n / m);
    } },
    IF: { min: 1, max: 3, lazy: true, f: (n, E) => {
      const pick = (k: number) => E(n[k]) ?? 0;
      return toBool(scalar(E(n[0]))) ? (n.length > 1 ? pick(1) : true) : (n.length > 2 ? pick(2) : false);
    } },
    AND: { min: 1, max: 255, f: (a) => bools(a).every(Boolean) },
    OR: { min: 1, max: 255, f: (a) => bools(a).some(Boolean) },
    NOT: { min: 1, max: 1, f: ([x]) => !toBool(scalar(x)) },
    IFERROR: { min: 2, max: 2, lazy: true, f: (n, E) => {
      try { return E(n[0]); }
      catch (e) { if (e instanceof XlErr && e.code !== "SOON") return E(n[1]) ?? 0; throw e; }
    } },
    IFNA: { min: 2, max: 2, lazy: true, f: (n, E) => {
      try { return E(n[0]); }
      catch (e) { if (e instanceof XlErr && e.code === "NA") return E(n[1]) ?? 0; throw e; }
    } },
    SUMIF: { min: 2, max: 3, f: (a, label) => {
      const R = needRange(a[0], label, 1);
      return sum(picked(R, optRange(a, 2, label, R), critOf(a[1])));
    } },
    AVERAGEIF: { min: 2, max: 3, f: (a, label) => {
      const R = needRange(a[0], label, 1), got = picked(R, optRange(a, 2, label, R), critOf(a[1]));
      if (!got.length) throw div0();
      return sum(got) / got.length;
    } },
    COUNTIF: { min: 2, max: 2, f: (a, label) => needRange(a[0], label, 1).vals.flat().filter(critOf(a[1])).length },
    SUMIFS: { min: 3, max: 255, f: (a, label) => {
      const S = needRange(a[0], label, 1);
      if (a.length % 2 === 0) throw new SynErr(bi(`${label} attend des paires plage + critère après la plage à additionner.`, `${label} expects range + criterion pairs after the sum range.`));
      // L'erreur classique : l'ordre de SOMME.SI (plage; critère; somme_plage).
      if (!isRange(a[1])) throw new XlErr("VALUE", bi(`Dans ${label}, la plage à additionner vient en premier, puis les paires plage + critère. C'est l'inverse de SOMME.SI : ${label}(somme_plage; plage1; critère1; …).`, `In ${label}, the range to add up comes first, then the range + criterion pairs. It's the reverse of SUMIF: ${label}(sum_range, range1, criterion1, …).`));
      const { w, h, ok } = ifsPairs(a, 1, label);
      if (S.w !== w || S.h !== h) throw new XlErr("VALUE", bi(`La plage à additionner (${areaName(S)}) et les plages testées doivent avoir la même taille.`, `The range to add up (${areaName(S)}) and the tested ranges must be the same size.`));
      let s = 0;
      S.vals.forEach((row, i) => row.forEach((y, j) => { if (typeof y === "number" && ok(i, j)) s += y; }));
      return s;
    } },
    COUNTIFS: { min: 2, max: 254, f: (a, label) => {
      if (a.length % 2 === 1) throw new SynErr(bi(`${label} attend des paires plage + critère.`, `${label} expects range + criterion pairs.`));
      const { w, h, ok } = ifsPairs(a, 0, label);
      let k = 0;
      for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) if (ok(i, j)) k++;
      return k;
    } },
    VLOOKUP: { min: 3, max: 4, f: (a, label) => {
      const key = scalar(a[0]), T = needRange(a[1], label, 2), col = Math.trunc(toNum(scalar(a[2])));
      // Comme Excel : 4e argument absent = approchée ; vide (« ;) ») ou FAUX = exacte.
      const exact = a[3] !== undefined && !toBool(scalar(a[3]));
      if (col < 1) throw new XlErr("VALUE", bi("Le numéro de colonne commence à 1 : la première colonne du tableau.", "The column number starts at 1: the table's first column."));
      if (col > T.w) throw new XlErr("REF", bi(`Le tableau ${areaName(T)} n'a que ${T.w} colonne(s) : impossible de renvoyer la colonne ${col}.`, `The table ${areaName(T)} has only ${T.w} column(s): column ${col} can't be returned.`));
      const first = T.vals.map((row) => row[0]);
      const i = exact ? findExact(first, key, true) : findSorted(first, key);
      if (i < 0) throw notFound(key, mkRange(T.c1, T.r1, T.c1, T.r2), exact);
      return T.vals[i][col - 1];
    } },
    XLOOKUP: { min: 3, max: 6, lazy: true, f: (n, Ev) => {
      const label = fnLabel("XLOOKUP", "XLOOKUP");
      const key = scalar(Ev(n[0])), L = needRange(Ev(n[1]), label, 2), R = needRange(Ev(n[2]), label, 3);
      const opt = (k: number, d: number) => (n[k] && n[k].t !== "empty" ? Math.trunc(toNum(scalar(Ev(n[k])))) : d);
      const mode = opt(4, 0), search = opt(5, 1);
      if (L.w !== 1 && L.h !== 1) throw new XlErr("VALUE", bi("Le tableau de recherche doit être une seule colonne ou une seule ligne.", "The lookup array must be a single column or a single row."));
      const vertical = L.w === 1;
      if ((vertical ? R.h : R.w) !== (vertical ? L.h : L.w)) throw new XlErr("VALUE", bi(`Le tableau renvoyé doit avoir autant de ${vertical ? "lignes" : "colonnes"} que le tableau de recherche (${areaName(L)}).`, `The return array must have as many ${vertical ? "rows" : "columns"} as the lookup array (${areaName(L)}).`));
      if (![0, -1, 1, 2].includes(mode)) throw new XlErr("VALUE", bi("Le mode de correspondance vaut 0, -1, 1 ou 2.", "The match mode is 0, -1, 1 or 2."));
      const list = L.vals.flat();
      const order = list.map((_, i) => i);
      if (search < 0) order.reverse();
      let i = -1;
      if (mode === 0 || mode === 2) i = order.find((k) => matchOne(list[k], key, mode === 2)) ?? -1;
      else {
        // -1 : la valeur exacte, sinon la plus grande en dessous ; 1 : sinon la plus petite au-dessus.
        for (const k of order) {
          const x = list[k];
          if (x === null || typeof x !== typeof key) continue;
          const c = cmpVals(x, key);
          if (c === 0) { i = k; break; }
          if ((mode === -1 && c < 0 && (i < 0 || cmpVals(x, list[i]) > 0)) || (mode === 1 && c > 0 && (i < 0 || cmpVals(x, list[i]) < 0))) i = k;
        }
      }
      if (i < 0) {
        if (n[3] && n[3].t !== "empty") return Ev(n[3]);
        throw notFound(key, L, true);
      }
      return vertical ? mkRange(R.c1, R.r1 + i, R.c2, R.r1 + i) : mkRange(R.c1 + i, R.r1, R.c1 + i, R.r2);
    } },
  };

  Object.assign(FX, {
    MATCH: { min: 2, max: 3, f: (a: Value[], label: string) => {
      const key = scalar(a[0]), L = needRange(a[1], label, 2);
      const type = a[2] === undefined ? 1 : Math.trunc(toNum(scalar(a[2])));
      if (L.w !== 1 && L.h !== 1) throw new XlErr("NA", bi("La plage de recherche doit être une seule colonne ou une seule ligne.", "The lookup range must be a single column or a single row."));
      const list = L.vals.flat();
      let i: number;
      if (type === 0) i = findExact(list, key, true);
      else if (type > 0) i = findSorted(list, key);
      else { i = -1; list.forEach((x, k) => { if (x !== null && typeof x === typeof key && cmpVals(x, key) >= 0) i = k; }); }
      if (i < 0) throw notFound(key, L, type === 0);
      return i + 1;
    } },
    INDEX: { min: 2, max: 3, f: (a: Value[], label: string) => {
      const T = needRange(a[0], label, 1);
      const n1 = Math.trunc(toNum(scalar(a[1])));
      const noCol = a[2] === undefined || a[2] === null;
      let r = n1, c = noCol ? 0 : Math.trunc(toNum(scalar(a[2])));
      if (noCol && T.w === 1) c = 1;               // une colonne : INDEX(A2:A9;3)
      else if (noCol && T.h === 1) { r = 1; c = n1; } // une ligne : INDEX(A1:E1;3)
      // sinon, sans colonne sur un tableau : toute la ligne, comme dans Excel.
      if (r < 0 || c < 0) throw new XlErr("VALUE", bi("Les numéros de ligne et de colonne ne peuvent pas être négatifs.", "Row and column numbers can't be negative."));
      if (r > T.h || c > T.w) throw new XlErr("REF", bi(
        `${areaName(T)} n'a que ${T.h} ligne(s) et ${T.w} colonne(s) : la position (${r}; ${c}) est en dehors.`,
        `${areaName(T)} has only ${T.h} row(s) and ${T.w} column(s): position (${r}, ${c}) is outside it.`));
      // 0 = toute la ligne ou toute la colonne, comme dans Excel (utile dans SOMME(INDEX(…))).
      return mkRange(c === 0 ? T.c1 : T.c1 + c - 1, r === 0 ? T.r1 : T.r1 + r - 1, c === 0 ? T.c2 : T.c1 + c - 1, r === 0 ? T.r2 : T.r1 + r - 1);
    } },
  } satisfies Record<string, FnImpl>);
  /* ESTNUM, ESTTEXTE, ESTVIDE, ESTERREUR, ESTNA : paresseuses, pour attraper l'erreur de leur argument. */
  const isFn = (test: (v: Scalar | XlErr) => boolean): FnImpl => ({ min: 1, max: 1, lazy: true, f: (n, Ev) => {
    let v: Scalar | XlErr;
    try { const x = Ev(n[0]); v = isRange(x) ? x.vals[0][0] : x; }
    catch (e) { if (e instanceof XlErr && e.code !== "SOON") v = e; else throw e; }
    return test(v);
  } });
  Object.assign(FX, {
    ISNUMBER: isFn((v) => typeof v === "number"),
    ISTEXT: isFn((v) => typeof v === "string"),
    ISBLANK: isFn((v) => v === null),
    ISERROR: isFn((v) => v instanceof XlErr),
    ISNA: isFn((v) => v instanceof XlErr && v.code === "NA"),
  });

  /* ---------- Texte (GAUCHE, STXT, SUPPRESPACE, SUBSTITUE…) ---------- */
  const str = (v: Value) => toStr(scalar(v));
  /** Argument entier facultatif (nombre de caractères, position…), avec sa valeur par défaut. */
  const intArg = (v: Value | undefined, d: number) => (v === undefined || v === null ? d : Math.trunc(toNum(scalar(v))));
  const MAX_TEXT = 32767;
  function textOut(s: string): string {
    if (s.length > MAX_TEXT) throw new XlErr("VALUE", bi("Le texte obtenu dépasse 32 767 caractères, la limite d'une cellule.", "The resulting text is over 32,767 characters, a cell's limit."));
    return s;
  }
  function needCount(n: number, label: string, what: Bi): number {
    if (n < 0) throw new XlErr("VALUE", bi(`${label} : ${what[0]} ne peut pas être négatif.`, `${label}: ${what[1]} can't be negative.`));
    return n;
  }
  type Bi = [string, string];
  const NB_CHARS: Bi = ["le nombre de caractères", "the number of characters"];
  /** Position de départ (1 = premier caractère), comme STXT ou TROUVE. */
  function needStart(n: number, label: string): number {
    if (n < 1) throw new XlErr("VALUE", bi(`${label} : la position de départ commence à 1, le premier caractère.`, `${label}: the start position begins at 1, the first character.`));
    return n;
  }
  const notInText = (what: string, where: string, label: string) => new XlErr("VALUE", bi(
    `${label} ne trouve pas « ${what} » dans « ${where} ». Entourez la formule de SIERREUR si ce cas peut arriver.`,
    `${label} can't find "${what}" in "${where}". Wrap the formula in IFERROR if that can happen.`));
  /** Tous les textes d'une liste d'arguments, plages comprises (CONCAT, JOINDRE.TEXTE). */
  const texts = (args: Value[]) => args.flatMap((v) => (isRange(v) ? v.vals.flat().map(toStr) : [toStr(v)]));
  /** Position (0-based) de la n-ième occurrence de d dans t ; n négatif = depuis la fin. -1 si absente. */
  function nthIndex(t: string, d: string, n: number, ci: boolean): number {
    const T = ci ? t.toLowerCase() : t, D = ci ? d.toLowerCase() : d;
    const all: number[] = [];
    for (let i = T.indexOf(D); i >= 0; i = T.indexOf(D, i + Math.max(D.length, 1))) all.push(i);
    const k = n > 0 ? n - 1 : all.length + n;
    return all[k] ?? -1;
  }
  function beforeAfter(after: boolean) {
    return { min: 2, max: 6, f: (a: Value[], label: string) => {
      const t = str(a[0]), d = str(a[1]), n = intArg(a[2], 1), ci = intArg(a[3], 0) === 1;
      if (n === 0) throw new XlErr("VALUE", bi(`${label} : le numéro d'occurrence ne peut pas valoir 0.`, `${label}: the instance number can't be 0.`));
      const i = nthIndex(t, d, n, ci);
      if (i < 0) {
        if (a[5] !== undefined) return scalar(a[5]);
        throw new XlErr("NA", bi(`${label} ne trouve pas « ${d} » dans « ${t} ».`, `${label} can't find "${d}" in "${t}".`));
      }
      return after ? t.slice(i + d.length) : t.slice(0, i);
    } };
  }
  Object.assign(FX, {
    LEFT: { min: 1, max: 2, f: (a: Value[], label: string) => str(a[0]).slice(0, needCount(intArg(a[1], 1), label, NB_CHARS)) },
    RIGHT: { min: 1, max: 2, f: (a: Value[], label: string) => {
      const t = str(a[0]), n = needCount(intArg(a[1], 1), label, NB_CHARS);
      return n === 0 ? "" : t.slice(-n);
    } },
    MID: { min: 3, max: 3, f: (a: Value[], label: string) => {
      const t = str(a[0]), s0 = needStart(intArg(a[1], 1), label), n = needCount(intArg(a[2], 0), label, NB_CHARS);
      return t.slice(s0 - 1, s0 - 1 + n);
    } },
    LEN: { min: 1, max: 1, f: (a: Value[]) => str(a[0]).length },
    FIND: { min: 2, max: 3, f: (a: Value[], label: string) => {
      const what = str(a[0]), t = str(a[1]), s0 = needStart(intArg(a[2], 1), label);
      if (s0 > t.length + 1) throw notInText(what, t, label);
      const i = t.indexOf(what, s0 - 1);
      if (i < 0) throw notInText(what, t, label);
      return i + 1;
    } },
    SEARCH: { min: 2, max: 3, f: (a: Value[], label: string) => {
      const what = str(a[0]), t = str(a[1]), s0 = needStart(intArg(a[2], 1), label);
      if (s0 > t.length + 1) throw notInText(what, t, label);
      if (what === "") return s0;
      // Jokers * et ? comme dans NB.SI ; la recherche ignore les majuscules.
      const re = new RegExp(wildcard(what).source.slice(1, -1), "i");
      const m = re.exec(t.slice(s0 - 1));
      if (!m) throw notInText(what, t, label);
      return s0 + m.index;
    } },
    // Comme Excel : seule l'espace ordinaire compte, pas l'espace insécable (caractère 160).
    TRIM: { min: 1, max: 1, f: (a: Value[]) => str(a[0]).replace(/^ +| +$/g, "").replace(/ {2,}/g, " ") },
    // Retire les caractères de contrôle (codes 0 à 31), dont les sauts de ligne.
    CLEAN: { min: 1, max: 1, f: (a: Value[]) => [...str(a[0])].filter((c) => c.charCodeAt(0) >= 32).join("") },
    UPPER: { min: 1, max: 1, f: (a: Value[]) => str(a[0]).toUpperCase() },
    LOWER: { min: 1, max: 1, f: (a: Value[]) => str(a[0]).toLowerCase() },
    // Majuscule après tout ce qui n'est pas une lettre (espace, tiret, apostrophe, chiffre), comme Excel.
    PROPER: { min: 1, max: 1, f: (a: Value[]) => str(a[0]).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (_, p: string, l: string) => p + l.toUpperCase()) },
    SUBSTITUTE: { min: 3, max: 4, f: (a: Value[], label: string) => {
      const t = str(a[0]), old = str(a[1]), rep = str(a[2]);
      if (old === "") return t;
      if (a[3] === undefined) return textOut(t.split(old).join(rep));
      const n = intArg(a[3], 1);
      if (n < 1) throw new XlErr("VALUE", bi(`${label} : le numéro d'occurrence commence à 1.`, `${label}: the instance number starts at 1.`));
      const i = nthIndex(t, old, n, false);
      return i < 0 ? t : textOut(t.slice(0, i) + rep + t.slice(i + old.length));
    } },
    REPLACE: { min: 4, max: 4, f: (a: Value[], label: string) => {
      const t = str(a[0]), s0 = needStart(intArg(a[1], 1), label), n = needCount(intArg(a[2], 0), label, NB_CHARS);
      return textOut(t.slice(0, s0 - 1) + str(a[3]) + t.slice(s0 - 1 + n));
    } },
    REPT: { min: 2, max: 2, f: (a: Value[], label: string) => {
      const n = needCount(intArg(a[1], 0), label, ["le nombre de répétitions", "the number of repeats"]);
      const t = str(a[0]);
      if (t.length * n > MAX_TEXT) return textOut(t.padEnd(MAX_TEXT + 1));
      return t.repeat(n);
    } },
    EXACT: { min: 2, max: 2, f: (a: Value[]) => str(a[0]) === str(a[1]) },
    CONCAT: { min: 1, max: 253, f: (a: Value[]) => textOut(texts(a).join("")) },
    CONCATENATE: { min: 1, max: 255, f: (a: Value[]) => textOut(a.map(str).join("")) },
    TEXTJOIN: { min: 3, max: 252, f: (a: Value[]) => {
      const d = str(a[0]), skip = toBool(scalar(a[1]));
      return textOut(texts(a.slice(2)).filter((x) => !skip || x !== "").join(d));
    } },
    VALUE: { min: 1, max: 1, f: (a: Value[]) => {
      const v = scalar(a[0]);
      if (typeof v === "number") return v;
      const n = num(toStr(v).trim());
      if (n === null) throw new XlErr("VALUE", bi(`« ${toStr(v)} » ne se lit pas comme un nombre.`, `"${toStr(v)}" can't be read as a number.`));
      return n;
    } },
    // CAR(160) : l'espace insécable des données copiées depuis le web.
    CHAR: { min: 1, max: 1, f: (a: Value[], label: string) => {
      const n = intArg(a[0], 0);
      if (n < 1 || n > 255) throw new XlErr("VALUE", bi(`${label} attend un code entre 1 et 255.`, `${label} expects a code between 1 and 255.`));
      return String.fromCharCode(n);
    } },
    CODE: { min: 1, max: 1, f: (a: Value[], label: string) => {
      const t = str(a[0]);
      if (t === "") throw new XlErr("VALUE", bi(`${label} : le texte est vide.`, `${label}: the text is empty.`));
      return t.charCodeAt(0);
    } },
    TEXTBEFORE: beforeAfter(false),
    TEXTAFTER: beforeAfter(true),
  } satisfies Record<string, FnImpl>);

  /* ---------- Recherche (RECHERCHEV, RECHERCHEX, EQUIV) ---------- */
  const areaName = (R: RangeVal) => (R.w === 1 && R.h === 1 ? cellKey(R.c1, R.r1) : `${cellKey(R.c1, R.r1)}:${cellKey(R.c2, R.r2)}`);
  /** Égalité de recherche : sans tenir compte des majuscules ; jokers * et ? si demandé. */
  function matchOne(x: Scalar, key: Scalar, wild: boolean): boolean {
    if (typeof key === "string" && wild) return typeof x === "string" && wildcard(key).test(x);
    if (x === null || typeof x !== typeof key) return false;
    return cmpVals(x, key) === 0;
  }
  const findExact = (list: Scalar[], key: Scalar, wild: boolean) => list.findIndex((x) => matchOne(x, key, wild));
  /** Recherche approchée (liste triée) : la dernière valeur inférieure ou égale. */
  function findSorted(list: Scalar[], key: Scalar): number {
    let best = -1;
    list.forEach((x, i) => { if (x !== null && typeof x === typeof key && cmpVals(x, key) <= 0) best = i; });
    return best;
  }
  function notFound(key: Scalar, where: RangeVal, exact: boolean) {
    const k = typeof key === "string" ? bi(`« ${key} »`, `"${key}"`) : toStr(key);
    return new XlErr("NA", exact
      ? bi(`${k} est introuvable dans ${areaName(where)}. Vérifiez l'orthographe, ou les espaces en trop.`, `${k} can't be found in ${areaName(where)}. Check the spelling, or extra spaces.`)
      : bi(`Aucune valeur de ${areaName(where)} n'est inférieure ou égale à ${k}.`, `No value in ${areaName(where)} is less than or equal to ${k}.`));
  }


  /* ---------- Dates (numéros de série, comme Excel) ---------- */
  const MAX_SERIAL = 2958465; // 31/12/9999
  /** Une date en argument : un numéro de série, ou un texte comme "19/12/2026". */
  function dateArg(v: Value | undefined, label: string): number {
    const x = scalar(v ?? null);
    let n: number | null;
    if (typeof x === "string") {
      n = num(x) ?? parseDate(x, lang);
      if (n === null) throw new XlErr("VALUE", bi(`${label} : « ${x} » n'est pas une date qu'Excel reconnaît. Écrivez-la comme 19/12/2026, ou utilisez DATE(2026;12;19).`, `${label}: "${x}" isn't a date Excel recognises. Write it like 12/19/2026, or use DATE(2026,12,19).`));
    } else if (typeof x === "boolean") throw new XlErr("VALUE", bi(`${label} attend une date, pas ${toStr(x)}.`, `${label} expects a date, not ${toStr(x)}.`));
    else n = x ?? 0;
    if (n < 0 || n > MAX_SERIAL) throw new XlErr("NUM", bi(`${label} : ${toStr(n)} ne correspond à aucune date. Excel compte les jours à partir du 01/01/1900.`, `${label}: ${toStr(n)} isn't a valid date. Excel counts days from 01/01/1900.`));
    return Math.floor(n);
  }
  const outDate = (s: number, label: string) => {
    if (s < 0 || s > MAX_SERIAL) throw new XlErr("NUM", bi(`${label} : le résultat tombe hors du calendrier d'Excel (01/01/1900 au 31/12/9999).`, `${label}: the result falls outside Excel's calendar (01/01/1900 to 12/31/9999).`));
    return s;
  };
  /** Jours fériés : dates d'une plage (ou une seule date), sans les cellules vides. */
  function holidays(v: Value | undefined, label: string): Set<number> {
    const out = new Set<number>();
    if (v === undefined || v === null) return out;
    for (const x of isRange(v) ? v.vals.flat() : [v]) if (x !== null && x !== "") out.add(dateArg(x, label));
    return out;
  }
  /** Jours de week-end, indexés comme dayOfWeek (0 = dimanche). Par défaut : samedi et dimanche. */
  type Weekend = boolean[];
  const SAT_SUN: Weekend = [true, false, false, false, false, false, true];
  /** Le week-end des fonctions .INTL : un code (1 = samedi-dimanche … 7 = vendredi-samedi, 11 = dimanche seul … 17 = samedi seul)
      ou 7 chiffres du lundi au dimanche, 1 = jour de repos ("0000011" = samedi et dimanche). */
  function weekendArg(v: Value | undefined, label: string): Weekend {
    const x = v === undefined ? null : scalar(v);
    if (x === null) return SAT_SUN;
    // Un texte est toujours un masque de 7 jours, même "0000011" qui ressemble à un nombre.
    if (typeof x === "string") {
      if (!/^[01]{7}$/.test(x) || x === "1111111") throw new XlErr("VALUE", bi(
        `${label} : « ${x} » n'est pas un week-end valable. Écrivez 7 chiffres 0 ou 1, du lundi au dimanche (1 = repos), par exemple "0000011", avec au moins un jour travaillé.`,
        `${label}: "${x}" isn't a valid weekend. Write 7 digits, 0 or 1, from Monday to Sunday (1 = day off), e.g. "0000011", with at least one working day.`));
      return [x[6] === "1", ...[...x.slice(0, 6)].map((c) => c === "1")];
    }
    const k = Math.trunc(toNum(x));
    // 0001111 tapé sans guillemets devient le nombre 1111 : on explique plutôt qu'un « code 1111 ».
    if (typeof x === "number" && x > 17 && /^[01]+$/.test(String(x))) throw new XlErr("NUM", bi(
      `${label} : ${toStr(x)} ressemble à un masque de week-end écrit sans guillemets, et Excel l'a lu comme un nombre. Mettez les 7 chiffres entre guillemets, par exemple "0001111".`,
      `${label}: ${toStr(x)} looks like a weekend mask written without quotes, and Excel read it as a number. Put the 7 digits in quotes, e.g. "0001111".`));
    const W = Array<boolean>(7).fill(false);
    if (k >= 1 && k <= 7) { W[(k + 5) % 7] = true; W[(k + 6) % 7] = true; return W; }
    if (k >= 11 && k <= 17) { W[k - 11] = true; return W; }
    throw new XlErr("NUM", bi(
      `${label} : le code de week-end ${toStr(k)} n'existe pas. Utilisez 1 à 7 pour deux jours (1 = samedi-dimanche, 7 = vendredi-samedi) ou 11 à 17 pour un seul (11 = dimanche).`,
      `${label}: weekend code ${toStr(k)} doesn't exist. Use 1 to 7 for two days (1 = Saturday-Sunday, 7 = Friday-Saturday) or 11 to 17 for one (11 = Sunday).`));
  }
  const workday = (s: number, H: Set<number>, W: Weekend = SAT_SUN) => !W[dayOfWeek(s)] && !H.has(s);
  function countWorkdays(s: number, e: number, H: Set<number>, W: Weekend) {
    const [lo, hi] = s <= e ? [s, e] : [e, s];
    let n = 0;
    for (let d = lo; d <= hi; d++) if (workday(d, H, W)) n++;
    return s <= e ? n : -n;
  }
  function addWorkdays(start: number, k: number, H: Set<number>, W: Weekend, label: string) {
    let d = start;
    const step = k < 0 ? -1 : 1;
    for (let left = Math.abs(k); left > 0;) { d += step; if (workday(d, H, W)) left--; }
    return outDate(d, label);
  }
  /** Mois entiers entre deux dates (DATEDIF "M"). */
  function fullMonths(a: number, b: number) {
    const A = ymdOf(a), B = ymdOf(b);
    return (B.y - A.y) * 12 + B.m - A.m - (B.d < A.d ? 1 : 0);
  }
  Object.assign(FX, {
    DATE: { min: 3, max: 3, f: (a: Value[], label: string) => {
      let y = Math.trunc(toNum(scalar(a[0])));
      const m = Math.trunc(toNum(scalar(a[1]))), d = Math.trunc(toNum(scalar(a[2])));
      if (y >= 0 && y < 1900) y += 1900;
      if (y < 0 || y > 9999) throw new XlErr("NUM", bi(`${label} : l'année doit être comprise entre 1900 et 9999.`, `${label}: the year must be between 1900 and 9999.`));
      return outDate(serialOf(y, m, d), label);
    } },
    YEAR: { min: 1, max: 1, f: (a: Value[], label: string) => ymdOf(dateArg(a[0], label)).y },
    MONTH: { min: 1, max: 1, f: (a: Value[], label: string) => ymdOf(dateArg(a[0], label)).m },
    DAY: { min: 1, max: 1, f: (a: Value[], label: string) => ymdOf(dateArg(a[0], label)).d },
    TODAY: { min: 0, max: 0, f: () => Math.floor(nowSerial()) },
    NOW: { min: 0, max: 0, f: () => nowSerial() },
    DATEVALUE: { min: 1, max: 1, f: (a: Value[], label: string) => {
      const x = scalar(a[0]);
      const n = typeof x === "string" ? parseDate(x, lang) : null;
      if (n === null) throw new XlErr("VALUE", bi(`${label} attend une date écrite en texte, par exemple "19/12/2026".`, `${label} expects a date written as text, e.g. "12/19/2026".`));
      return Math.floor(n);
    } },
    DAYS: { min: 2, max: 2, f: (a: Value[], label: string) => dateArg(a[0], label) - dateArg(a[1], label) },
    DATEDIF: { min: 3, max: 3, f: (a: Value[], label: string) => {
      const s = dateArg(a[0], label), e = dateArg(a[1], label), unit = str(a[2]).toUpperCase();
      if (s > e) throw new XlErr("NUM", bi(`${label} : la date de début doit venir avant la date de fin. Inversez les deux dates.`, `${label}: the start date must come before the end date. Swap the two dates.`));
      const S = ymdOf(s), F = ymdOf(e);
      switch (unit) {
        case "D": return e - s;
        case "M": return fullMonths(s, e);
        case "Y": return Math.floor(fullMonths(s, e) / 12);
        case "YM": return fullMonths(s, e) % 12;
        case "MD": {
          if (F.d >= S.d) return F.d - S.d;
          const pm = F.m === 1 ? { y: F.y - 1, m: 12 } : { y: F.y, m: F.m - 1 };
          return daysInMonth(pm.y, pm.m) - S.d + F.d;
        }
        case "YD": {
          let start = serialOf(F.y, S.m, Math.min(S.d, daysInMonth(F.y, S.m)));
          if (start > e) start = serialOf(F.y - 1, S.m, Math.min(S.d, daysInMonth(F.y - 1, S.m)));
          return e - start;
        }
      }
      throw new XlErr("NUM", bi(`${label} : l'unité doit être "Y" (années), "M" (mois), "D" (jours), "YM", "MD" ou "YD".`, `${label}: the unit must be "Y" (years), "M" (months), "D" (days), "YM", "MD" or "YD".`));
    } },
    EDATE: { min: 2, max: 2, f: (a: Value[], label: string) => {
      const { y, m, d } = ymdOf(dateArg(a[0], label)), k = Math.trunc(toNum(scalar(a[1])));
      const t = serialOf(y, m + k, 1), T = ymdOf(t);
      return outDate(serialOf(T.y, T.m, Math.min(d, daysInMonth(T.y, T.m))), label);
    } },
    EOMONTH: { min: 2, max: 2, f: (a: Value[], label: string) => {
      const { y, m } = ymdOf(dateArg(a[0], label)), k = Math.trunc(toNum(scalar(a[1])));
      return outDate(serialOf(y, m + k + 1, 0), label);
    } },
    WEEKDAY: { min: 1, max: 2, f: (a: Value[], label: string) => {
      const w = dayOfWeek(dateArg(a[0], label)), type = intArg(a[1], 1);
      if (type === 1 || type === 17) return w + 1;
      if (type === 2 || type === 11) return ((w + 6) % 7) + 1;
      if (type === 3) return (w + 6) % 7;
      if (type >= 12 && type <= 16) return ((w - (type - 10) + 7) % 7) + 1;
      throw new XlErr("NUM", bi(`${label} : le type doit valoir 1 (dimanche = 1), 2 (lundi = 1) ou 3 (lundi = 0).`, `${label}: the type must be 1 (Sunday = 1), 2 (Monday = 1) or 3 (Monday = 0).`));
    } },
    NETWORKDAYS: { min: 2, max: 3, f: (a: Value[], label: string) =>
      countWorkdays(dateArg(a[0], label), dateArg(a[1], label), holidays(a[2], label), SAT_SUN) },
    "NETWORKDAYS.INTL": { min: 2, max: 4, f: (a: Value[], label: string) =>
      countWorkdays(dateArg(a[0], label), dateArg(a[1], label), holidays(a[3], label), weekendArg(a[2], label)) },
    WORKDAY: { min: 2, max: 3, f: (a: Value[], label: string) =>
      addWorkdays(dateArg(a[0], label), Math.trunc(toNum(scalar(a[1]))), holidays(a[2], label), SAT_SUN, label) },
    "WORKDAY.INTL": { min: 2, max: 4, f: (a: Value[], label: string) =>
      addWorkdays(dateArg(a[0], label), Math.trunc(toNum(scalar(a[1]))), holidays(a[3], label), weekendArg(a[2], label), label) },
  } satisfies Record<string, FnImpl>);

  function argCountMsg(label: string, spec: FnImpl, k: number) {
    if (spec.min === spec.max) return bi(`${label} attend ${spec.min} argument(s), et la formule en donne ${k}.`, `${label} expects ${spec.min} argument(s), and the formula gives ${k}.`);
    if (k < spec.min) return bi(`${label} attend au moins ${spec.min} arguments, et la formule en donne ${k}.`, `${label} expects at least ${spec.min} arguments, and the formula gives ${k}.`);
    return bi(`${label} accepte au plus ${spec.max} arguments, et la formule en donne ${k}.`, `${label} takes at most ${spec.max} arguments, and the formula gives ${k}.`);
  }

  /* ---------- Évaluation ---------- */
  const circ = () => new XlErr("REF", bi("Référence circulaire : la formule utilise sa propre cellule.", "Circular reference: the formula uses its own cell."));
  function E(n: Ast): Value {
    switch (n.t) {
      case "num": case "str": case "bool": return n.v;
      case "empty": return null;
      case "name": throw new XlErr("NAME", bi(`Excel ne connaît pas le nom « ${n.v} ». Si c'est du texte, mettez-le entre guillemets : "${n.v}".`, `Excel doesn't know the name "${n.v}". If it's text, put it in quotes: "${n.v}".`));
      // Une référence simple est une plage 1×1, comme dans Excel : SOMME.SI(A2:A9;"x";C2) agrandit C2.
      case "ref": if (ctx.isSelf(n.c, n.r, n.c, n.r)) throw circ(); return mkRange(n.c, n.r, n.c, n.r);
      case "range": if (ctx.isSelf(n.c1, n.r1, n.c2, n.r2)) throw circ(); return mkRange(n.c1, n.r1, n.c2, n.r2);
      case "neg": return -toNum(scalar(E(n.a)));
      case "bin": return binop(n.op, scalar(E(n.a)), scalar(E(n.b)));
      case "call": {
        if (!n.en) throw new XlErr("NAME", unknownFnMsg(n.raw));
        const label = fnLabel(n.en, n.raw), spec = FX[n.en];
        if (!spec) throw new XlErr("SOON", bi(`${label} existe bien dans Excel, mais le bac à sable ne sait pas encore la calculer.`, `${label} does exist in Excel, but the sandbox can't compute it yet.`));
        if (n.args.length < spec.min || n.args.length > spec.max) throw new SynErr(argCountMsg(label, spec, n.args.length));
        return spec.lazy ? spec.f(n.args, E) : spec.f(n.args.map(E), label);
      }
    }
  }

  /** Analyse et calcule une formule sur une feuille. */
  function run(src: string, sheet: SheetCtx): RunResult {
    let ast: Ast | null;
    try { ast = parse(src); }
    catch (e) { if (e instanceof SynErr) return { kind: "syntax", msg: e.msg, incomplete: e.incomplete }; throw e; }
    if (!ast) return { kind: "blank" };
    ctx = sheet;
    try {
      let v = E(ast);
      if (isRange(v)) {
        if (v.w === 1 && v.h === 1) v = v.vals[0][0];
        else throw new XlErr("VALUE", bi("La formule renvoie toute une plage. Entourez-la d'une fonction, par exemple SOMME(…).", "The formula returns a whole range. Wrap it in a function, e.g. SUM(…)."));
      }
      return { kind: "value", v: v ?? 0, ast };
    } catch (e) {
      if (e instanceof XlErr) return { kind: "error", err: e, ast };
      if (e instanceof SynErr) return { kind: "syntax", msg: e.msg, incomplete: false };
      throw e;
    }
  }

  /* ---------- Affichage et saisie ---------- */
  const nf = new Intl.NumberFormat(fr ? "fr-FR" : "en-US", { maximumFractionDigits: 10 });
  /** Valeur telle qu'affichée dans une cellule (nombres groupés : 1 250). */
  const fmt = (v: Scalar) => (v === null ? "" : typeof v === "number" ? nf.format(v) : typeof v === "boolean" ? toStr(v) : v);
  /** Texte saisi dans une cellule → valeur. */
  function parseCell(s: string): Scalar {
    const n = num(s) ?? parseDate(s, lang);
    if (n !== null) return n;
    const t = s.trim();
    if (!t) return null;
    if (/^(VRAI|TRUE)$/i.test(t)) return true;
    if (/^(FAUX|FALSE)$/i.test(t)) return false;
    return s;
  }

  return {
    lang, run, parse, fnLookup, fnLabel, fmt, parseCell,
    /** Numéro de série affiché comme une date : 19/12/2026 (fr), 12/19/2026 (en). */
    fmtDate: (v: Scalar) => (typeof v === "number" && v >= 1 && v < 2958466 ? formatDate(v, lang) : fmt(v)),
    /** Texte à mettre dans une cellule en cours d'édition (sans séparateur de milliers). */
    toInputText: (v: Scalar) => (typeof v === "number" ? toStr(v) : fmt(v)),
    errLabel: (code: ErrCode) => ERR_LABEL[code][fr ? 0 : 1],
    errMsg: (e: XlErr) => e.msg || (ERR_DEFAULT[e.code]?.[fr ? 0 : 1] ?? ""),
    /** Égalité de deux résultats, à l'arrondi près. */
    same: (a: Scalar, b: Scalar) => a === b || (typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 1e-9),
  };
}
