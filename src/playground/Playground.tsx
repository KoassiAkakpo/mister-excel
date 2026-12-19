import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type Ref } from "react";
import { CURATED } from "../data/curated";
import type { CellInit, PlaygroundDef } from "../data/types";
import { astUses, createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { isoSerial } from "../engine/dates";
import { canInsertRef, fnContext, tokenize } from "../engine/highlight";
import { cellKey, colName, parseArea, parseRef, type Cell } from "../engine/refs";
import { useT } from "../i18n";
import { Link } from "react-router";
import { ENGINE_ERROR } from "../lib/decode";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp, useToast } from "../store";
import FormulaBar, { type Caret } from "./FormulaBar";
import { isPracticed } from "./progress";
import { useSessions, type Feedback, type Session } from "./session";
import Sheet, { type ResultView } from "./Sheet";

const NO_SOLVED: number[] = [];

export default function Playground({ id, name, def, ref, practicedLink, final = false }: {
  /** Clé de progression : le nom anglais de la fonction, ou "final:<parcours>" pour un défi final. */
  id: string;
  /** Nom affiché (la fonction dans la langue choisie, ou le titre du défi final). */
  name: string;
  def: PlaygroundDef; ref?: Ref<HTMLElement>;
  /** Défi final d'un parcours : titres et messages adaptés. */
  final?: boolean;
  /** Lien affiché quand tous les défis principaux viennent d'être réussis (suite d'un parcours). */
  practicedLink?: { to: string; label: string };
}) {
  const { t, lang, pick } = useT();
  const eng = createEngine(lang);
  const fnName = name;
  const solved = useApp((s) => s.solved[id] ?? NO_SOLVED);
  const markSolved = useApp((s) => s.markSolved);
  const toast = useToast((s) => s.show);

  /* ---------- Session (défi en cours, formule, cellules modifiées) ---------- */
  const stored = useSessions((s) => s.sessions[id]);
  const patchStore = useSessions((s) => s.patch);
  const s: Session = stored && stored.lang === lang ? stored : {
    challenge: stored?.challenge ?? Math.max(0, def.challenges.findIndex((_, i) => !solved.includes(i))),
    formula: "", edits: stored?.edits ?? {}, hint: false, feedback: null, lang,
  };
  const patch = (p: Partial<Session>) => patchStore(id, { ...s, ...p });
  const ch = def.challenges[s.challenge];

  /* ---------- Feuille ---------- */
  const res = parseRef(def.result)!;
  const cols = Math.max(res.c, ...def.rows.map((r) => r.length));
  const rows = Math.max(res.r, def.rows.length);
  // Les dates des données ("2026-12-19") deviennent des numéros de série, comme dans Excel.
  const init = useCallback((v: CellInit | undefined): Scalar =>
    v === undefined || v === null ? null : Array.isArray(v) ? pick(v as readonly [string, string])
    : typeof v === "string" ? (isoSerial(v) ?? v) : (v as Scalar), [pick]);
  const isDate = useCallback((c: number) => !!def.dates?.includes(colName(c)), [def.dates]);
  const valueAt = useCallback((c: number, r: number): Scalar => {
    const key = cellKey(c, r);
    if (key in s.edits) return s.edits[key];
    if (c === res.c && r === res.r - 1) return pick(def.resultLabel);
    return init(def.rows[r - 1]?.[c - 1]);
  }, [s.edits, res.c, res.r, def, pick, init]);
  /** La feuille vue par le moteur, éventuellement avec quelques cellules remplacées (contrôles d'un défi). */
  const sheetWith = useCallback((over: Record<string, Scalar> = {}): SheetCtx => ({
    get: (c, r) => {
      if (c === res.c && r === res.r) return null;
      const key = cellKey(c, r);
      return key in over ? over[key] : valueAt(c, r);
    },
    isSelf: (c1, r1, c2, r2) => res.c >= c1 && res.c <= c2 && res.r >= r1 && res.r <= r2,
  }), [valueAt, res.c, res.r]);
  const sheet = useMemo(() => sheetWith(), [sheetWith]);

  /* ---------- Formule : calcul en direct, coloration, infobulle ---------- */
  const out = useMemo(() => eng.run(s.formula, sheet), [eng, s.formula, sheet]);
  const { tokens, refs } = useMemo(() => tokenize(s.formula), [s.formula]);
  const highlights = useMemo(() => {
    const map: Record<string, CSSProperties> = {};
    for (const { key, color } of refs) {
      const A = parseArea(key);
      if (!A) continue;
      for (let r = A.r1; r <= Math.min(A.r2, rows); r++) for (let c = A.c1; c <= Math.min(A.c2, cols); c++) {
        const edges = [
          r === A.r1 && `inset 0 2px 0 ${color}`, r === A.r2 && `inset 0 -2px 0 ${color}`,
          c === A.c1 && `inset 2px 0 0 ${color}`, c === A.c2 && `inset -2px 0 0 ${color}`,
        ].filter(Boolean);
        map[cellKey(c, r)] = { boxShadow: edges.join(","), background: color + "14" };
      }
    }
    return map;
  }, [refs, rows, cols]);

  const display: ResultView =
    out.kind === "blank" ? { text: "", state: "ok" }
    : out.kind === "value" ? { text: ch.date ? eng.fmtDate(out.v) : eng.fmt(out.v), state: "ok" }
    : out.kind === "error" ? { text: eng.errLabel(out.err.code), state: "err", title: eng.errMsg(out.err) }
    : out.incomplete ? { text: "…", state: "typing" }
    : { text: "⚠", state: "err", title: out.msg };

  const [caret, setCaret] = useState<Caret>({ pos: 0, focused: false });
  const picking = caret.focused && canInsertRef(s.formula, caret.pos);
  const ctx = caret.focused ? fnContext(s.formula, caret.pos, lang) : null;
  const tipFn = ctx ? eng.fnLookup(ctx.name) : null;

  /* ---------- Clic ou glisser sur la feuille : insère A2 ou A2:A9 dans la formule ---------- */
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const drag = useRef<{ a: Cell; at: number; tail: string } | null>(null);
  const setFormula = (formula: string) => patch({ formula, feedback: null });
  const insertRange = (b: Cell) => {
    if (!drag.current) return;
    const { a, at, tail } = drag.current;
    const tl = cellKey(Math.min(a.c, b.c), Math.min(a.r, b.r)), br = cellKey(Math.max(a.c, b.c), Math.max(a.r, b.r));
    const ref = tl === br ? tl : `${tl}:${br}`;
    pendingCaret.current = at + ref.length;
    setFormula(s.formula.slice(0, at) + ref + tail);
  };
  const onPickStart = (cell: Cell) => {
    const input = inputRef.current!;
    drag.current = { a: cell, at: input.selectionStart ?? s.formula.length, tail: s.formula.slice(input.selectionEnd ?? s.formula.length) };
    insertRange(cell);
  };
  useEffect(() => {
    const stop = () => { drag.current = null; };
    window.addEventListener("mouseup", stop);
    return () => window.removeEventListener("mouseup", stop);
  }, []);
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (input && pendingCaret.current !== null) {
      input.setSelectionRange(pendingCaret.current, pendingCaret.current);
      setCaret({ pos: pendingCaret.current, focused: document.activeElement === input });
      pendingCaret.current = null;
    }
  }, [s.formula]);

  /* ---------- Défis ---------- */
  const [win, setWin] = useState(0);
  const say = (feedback: Feedback) => patch({ feedback });
  const goChallenge = (i: number) => {
    patch({ challenge: i, formula: "", feedback: null, hint: false });
    inputRef.current?.focus();
  };
  const nextChallenge = () => {
    const n = def.challenges.length;
    for (let k = 1; k <= n; k++) { const i = (s.challenge + k) % n; if (!solved.includes(i)) return i; }
    return (s.challenge + 1) % n;
  };
  const withUnit = (v: Scalar) => {
    if (ch.date && typeof v === "number") return eng.fmtDate(v);
    const txt = eng.fmt(v);
    if (typeof v === "string") return lang === "fr" ? `« ${txt} »` : `"${txt}"`;
    return !def.unit || typeof v !== "number" ? txt : lang === "fr" ? `${txt} ${def.unit}` : `${def.unit}${txt}`;
  };
  const loose = (v: Scalar) => (typeof v === "string" ? v.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase() : v);

  /** Premier contrôle du défi où la formule ne donne pas le même résultat que la solution. */
  function firstFailingProbe() {
    for (const probe of ch.probes ?? []) {
      const over = Object.fromEntries(Object.entries(probe).map(([k, v]) => [k, init(v)]));
      const ps = sheetWith(over);
      const want = eng.run(pick(ch.solution), ps), got = eng.run(s.formula, ps);
      // Un contrôle peut attendre une erreur : RECHERCHEV(…;FAUX) doit renvoyer #N/A pour un code absent.
      if (want.kind !== "value" && want.kind !== "error") continue;
      if (want.kind === "value" && got.kind === "value" && eng.same(got.v, want.v)) continue;
      if (want.kind === "error" && got.kind === "error" && got.err.code === want.err.code) continue;
      const cells = Object.entries(over).map(([k, v]) => v === null ? `${k} ${t("pg_isEmpty")}` : `${k} = ${isDate(parseRef(k)!.c) ? eng.fmtDate(v) : eng.fmt(v)}`).join(lang === "fr" ? " et " : " and ");
      const show = (r: typeof got) => (r.kind === "value" ? withUnit(r.v) : r.kind === "error" ? eng.errLabel(r.err.code) : "⚠");
      return { cells, got: show(got), want: show(want) };
    }
    return null;
  }

  function verify() {
    if (out.kind === "blank") return say({ type: "info", body: t("pg_empty") });
    if (out.kind === "syntax") return say({ type: "err", title: t("pg_synTitle"), body: out.msg });
    if (out.kind === "error") {
      const e = eng.errLabel(out.err.code), id = ENGINE_ERROR[out.err.code];
      return say({ type: "err", title: t("pg_errTitle", { e }), body: eng.errMsg(out.err), link: id && { to: paths.errors(id), label: t("pg_errLink", { e }) } });
    }
    const expected = eng.run(pick(ch.solution), sheet);
    if (expected.kind !== "value" || !eng.same(out.v, expected.v)) {
      // Un nombre resté en texte (« 0142 » au lieu de 142) : GAUCHE, STXT… renvoient du texte.
      if (expected.kind === "value" && typeof expected.v === "number" && typeof out.v === "string") {
        const n = eng.parseCell(out.v);
        if (typeof n === "number" && eng.same(n, expected.v)) return say({ type: "warn", title: t("pg_textNumTitle"), body: t("pg_textNum", { got: withUnit(out.v) }) });
      }
      // Des espaces insécables invisibles : le texte a l'air juste à l'écran.
      if (expected.kind === "value" && typeof expected.v === "string" && typeof out.v === "string" && out.v.includes("\u00A0")
        && out.v.replace(/\u00A0/g, " ").replace(/ +/g, " ").trim() === expected.v) {
        return say({ type: "warn", title: t("pg_nbspTitle"), body: t("pg_nbsp", { want: withUnit(expected.v) }) });
      }
      if (expected.kind === "value" && typeof out.v === "string" && loose(out.v) === loose(expected.v)) {
        return say({ type: "warn", title: t("pg_closeTitle"), body: t("pg_close", { want: withUnit(expected.v), got: withUnit(out.v) }) });
      }
      // Le piège classique des critères : ">=F2" compare au texte « F2 », pas à la cellule.
      const qr = /"(<=|>=|<>|<|>|=)(\$?[A-Za-z]{1,3}\$?\d+)"/.exec(s.formula);
      if (qr) {
        const ref = qr[2].toUpperCase();
        return say({ type: "warn", title: t("pg_quotedRefTitle", { q: qr[1] + ref }), body: t("pg_quotedRef", { op: qr[1], ref }) });
      }
      return say({ type: "warn", title: t("pg_wrongTitle"), body: t("pg_wrong", { v: withUnit(out.v) }) });
    }
    // Le contre-exemple d'abord : une formule fausse dans certains cas (SIERREUR qui cache un #VALEUR!,
    // TROUVE qui rate « URGENT »…) apprend plus qu'un simple « utilisez telle fonction ».
    const fail = firstFailingProbe();
    if (fail) return say({ type: "warn", title: t("pg_fragileTitle"), body: t("pg_fragile", fail) });
    const missing = [ch.mustUse ?? []].flat().find((m) => !astUses(out.ast, m));
    if (missing) {
      const n = nameIn(BY_EN[missing], lang);
      return say({ type: "warn", title: t("pg_noFnTitle", { n }), body: t("pg_noFn", { n }) });
    }
    const wasPracticed = isPracticed(id, useApp.getState().solved);
    markSolved(id, s.challenge);
    const nowSolved = useApp.getState().solved;
    setWin((w) => w + 1);
    let body = t("pg_ok", { v: withUnit(out.v) });
    const allDone = def.challenges.every((_, i) => (nowSolved[id] ?? []).includes(i));
    if (!wasPracticed && isPracticed(id, nowSolved)) {
      body += " " + (final ? t("final_allDone") : t("pg_allDone", { n: fnName }));
      if (!allDone) body += " " + t("pg_bonusLeft");
      toast(final ? t("final_toast") : t("pg_toastDone", { n: fnName }));
    }
    const justPracticed = !wasPracticed && isPracticed(id, nowSolved);
    say({ type: "ok", title: t("pg_okTitle"), body, next: !allDone, link: justPracticed ? practicedLink : undefined });
  }
  const showSolution = () => {
    const sol = pick(ch.solution);
    pendingCaret.current = sol.length;
    patch({ formula: sol, feedback: { type: "info", title: t("pg_solTitle"), body: t("pg_solShown") } });
    inputRef.current?.focus();
  };

  const nonBonus = def.challenges.filter((c) => !c.bonus).length;
  const fbStyle = { ok: "border-[#BFE0CD] bg-mint text-forest", warn: "border-[#F0D9A8] bg-[#FBF0DC] text-[#7A3E06]", err: "border-[#F5C2C0] bg-[#FDECEC] text-[#8A1C14]", info: "border-line bg-hover text-soft" };
  const btn = "inline-flex items-center gap-2 rounded-[10px] border px-4 py-2.5 text-[13.5px] font-bold transition";
  const btnMain = `${btn} border-brand bg-brand text-white hover:bg-brand-deep`;
  const btnAlt = `${btn} border-line bg-white hover:border-[#BFD3C4] hover:text-brand`;

  return (
    <section id="playground" ref={ref} className="mb-[18px] scroll-mt-6 rounded-card border border-[#CBE3CE] bg-linear-to-b from-[#FBFDF9] to-white px-7 py-[26px] shadow-card">
      <div className="mb-1.5 text-[11px] font-extrabold tracking-[.12em] text-brand">{final ? t("final_eyebrow") : t("pg_eyebrow")}</div>
      <h3 className="mb-1.5 text-[19px] font-extrabold tracking-[-.01em]">{final ? fnName : t("pg_title", { n: fnName })}</h3>
      <p className="mb-[18px] max-w-[680px] text-sm leading-relaxed text-muted">{t("pg_sub")}</p>

      <div className="mb-4 rounded-xl bg-forest-gradient px-5 py-4 text-white">
        <div className="mb-3 flex gap-[7px]">
          {def.challenges.map((c, i) => {
            const done = solved.includes(i);
            return (
              <button key={i} onClick={() => goChallenge(i)} aria-current={i === s.challenge ? "step" : undefined}
                title={c.bonus ? t("pg_bonus") : t("pg_step", { i: i + 1, n: nonBonus })}
                className={`flex size-7 items-center justify-center rounded-full text-xs font-extrabold transition ${
                  done ? "bg-brand-ok text-white" : "bg-white/12 text-[#BFD8CC] hover:bg-white/25"} ${
                  i === s.challenge ? "text-white shadow-[0_0_0_2px_var(--color-sun)]" : ""}`}>
                {done ? "✓" : c.bonus ? "★" : i + 1}
              </button>
            );
          })}
        </div>
        <div className="mb-[5px] flex items-center gap-2.5">
          <span className="text-[11px] font-extrabold tracking-[.12em] text-sun uppercase">
            {ch.bonus ? t("pg_bonus") : t("pg_step", { i: s.challenge + 1, n: nonBonus })}
          </span>
          {solved.includes(s.challenge) && <span className="rounded-full bg-brand-ok px-[9px] py-0.5 text-[11px] font-extrabold">✓ {t("pg_done")}</span>}
        </div>
        <p className="text-[16.5px] leading-[1.45] font-bold">{pick(ch.task)}</p>
      </div>

      <FormulaBar
        value={s.formula} tokens={tokens} cellName={def.result} inputRef={inputRef}
        label={t("pg_barLabel")} placeholder={final ? t("final_placeholder") : t("pg_placeholder", { n: fnName })}
        onChange={setFormula} onEnter={verify} onCaret={setCaret}
      />

      <div className="min-h-[52px] px-1 pt-[9px] pb-1.5 text-[13px] leading-normal text-muted">
        {tipFn ? <ArgTip en={tipFn} label={eng.fnLabel(tipFn, ctx!.name)} arg={ctx!.arg} /> : <span className="block pt-1.5">{t("pg_tipIdle")}</span>}
      </div>

      <Sheet cols={cols} rows={rows} result={res} eng={eng} valueAt={valueAt} isDate={isDate}
        onEdit={(key, text) => patch({ edits: { ...s.edits, [key]: eng.parseCell(text) } })}
        display={display} highlights={highlights} picking={picking} win={win}
        onPickStart={onPickStart} onPickMove={(cell) => insertRange(cell)} />

      {s.hint && <div className="mb-3 rounded-[10px] bg-[#E4EDFD] px-4 py-3 text-sm leading-[1.55] text-[#1E3A8A]"><b>💡</b> {pick(ch.hint)}</div>}

      {s.feedback && (
        <div role="status" className={`mb-3 rounded-[10px] border px-4 py-3.5 text-sm leading-[1.55] ${fbStyle[s.feedback.type]}`}>
          {s.feedback.title && <b className="mb-[3px] block text-[14.5px]">{s.feedback.title}</b>}
          {s.feedback.body}
          {s.feedback.link && <div className="mt-1.5"><Link to={s.feedback.link.to} className="font-bold underline underline-offset-2 hover:no-underline">{s.feedback.link.label} →</Link></div>}
          {s.feedback.next && <div><button onClick={() => goChallenge(nextChallenge())} className={`${btnMain} mt-3`}>{t("pg_next")} →</button></div>}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button onClick={verify} className={btnMain}>
          {t("pg_check")} <span className="rounded-md bg-white/20 px-[7px] py-0.5 text-[11px]">↵ {t("pg_enter")}</span>
        </button>
        <button onClick={() => patch({ hint: !s.hint })} className={btnAlt}>💡 {s.hint ? t("pg_hideHint") : t("pg_hint")}</button>
        <button onClick={showSolution} className={btnAlt}>{t("pg_solution")}</button>
        <button onClick={() => { patch({ edits: {} }); toast(t("pg_dataReset")); }}
          className={`${btn} ml-auto border-transparent text-muted hover:text-brand`}>↺ {t("pg_resetData")}</button>
      </div>
    </section>
  );
}

/** Infobulle de syntaxe : SOMME.SI(plage; **critère**; [somme_plage]) + rôle de l'argument en cours. */
function ArgTip({ en, label, arg }: { en: string; label: string; arg: number }) {
  const { lang, pick } = useT();
  const args = CURATED[en]?.args;
  if (!args) {
    return (<>
      <div className="font-mono text-[13.5px] text-ink">{label}(…)</div>
      <div>{pick(BY_EN[en].desc)}</div>
    </>);
  }
  const cur = Math.min(arg, args.length - 1), sep = lang === "fr" ? "; " : ", ";
  return (<>
    <div className="font-mono text-[13.5px] text-ink">
      {label}(
      {args.map((a, i) => {
        const n = a.required ? pick(a.name) : `[${pick(a.name)}]`;
        return <span key={i}>{i > 0 && sep}{i === cur ? <b className="text-brand underline underline-offset-[3px]">{n}</b> : n}</span>;
      })}
      )
    </div>
    <div><b className="text-ink">{pick(args[cur].name)}</b> · {pick(args[cur].role)}</div>
  </>);
}
