import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import FormulaText from "../components/FormulaText";
import { PageHeader } from "../components/ui";
import { DEMO_ROWS, ERROR_BY_ID, ERRORS, type ErrorId, type ExcelError } from "../data/errors";
import type { CellInit, Lang } from "../data/types";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { useT } from "../i18n";
import { diagnose, type Finding } from "../lib/decode";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";

const EXAMPLES: Record<Lang, string[]> = {
  fr: ["#N/A", "=RECHERCHEV(A2;Produits!A:C;3)", "=SUM(B2:B10)", "=NB.SI(A2:A9;Paris)", "#VALEUR!"],
  en: ["#N/A", "=VLOOKUP(A2,Products!A:C,3)", "=SOMME(B2:B10)", "=COUNTIF(A2:A9,Paris)", "#VALUE!"],
};

/** Deux-points : précédés d'une espace en français, pas en anglais. */
const colon = (lang: Lang) => (lang === "fr" ? "\u00a0:" : ":");
const cellOf = (v: CellInit | undefined, lang: Lang): Scalar =>
  v === undefined || v === null ? null : Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v as Scalar);
const demoSheet = (lang: Lang): SheetCtx => ({ get: (c, r) => cellOf(DEMO_ROWS[r - 1]?.[c - 1], lang), isSelf: () => false });

export default function ErrorsPage() {
  const { t, lang, pick } = useT();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const asked = params.get("e") as ErrorId | null;
  const diag = useMemo(() => (q.trim() ? diagnose(q, lang) : null), [q, lang]);
  const selected: ErrorId = asked && asked in ERROR_BY_ID ? asked : (diag?.errors[0] ?? "na");

  /** La saisie et l'erreur choisie vivent dans l'URL (lien partageable). flushSync : cf. CLAUDE.md. */
  const update = (changes: Record<string, string | null>) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [k, v] of Object.entries(changes)) { if (v) next.set(k, v); else next.delete(k); }
      return next;
    }, { replace: true, flushSync: true });

  const isFormula = q.trim().includes("=");

  return (
    <>
      <PageHeader title={t("er_title")} sub={t("er_sub")} />

      <label className="mb-3 flex items-center gap-3 rounded-card border border-line bg-white px-5 py-4 shadow-card focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(14,122,77,.15)]">
        <span className="text-lg" aria-hidden>🩺</span>
        <span className="sr-only">{t("er_label")}</span>
        <input value={q} onChange={(ev) => update({ q: ev.target.value || null, e: null })}
          placeholder={t("er_placeholder")} spellCheck={false} autoFocus
          className="min-w-0 flex-1 bg-transparent font-mono text-[15px] text-ink outline-none placeholder:font-sans placeholder:text-[#A4AEA6]" />
      </label>

      {!q && (
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="text-[13px] text-muted">{t("er_examples")}{colon(lang)}</span>
          {EXAMPLES[lang].map((ex) => (
            <button key={ex} onClick={() => update({ q: ex, e: null })}
              className="rounded-lg bg-subtle px-3 py-1.5 font-mono text-[13px] text-[#33513F] transition hover:bg-mint hover:text-brand">{ex}</button>
          ))}
        </div>
      )}

      {diag && (
        <section aria-live="polite" className="mb-7 rounded-card border border-line bg-white px-5 py-4 shadow-card">
          <h2 className="mb-2.5 text-[11px] font-extrabold tracking-[.12em] text-brand uppercase">{t("er_found")}</h2>
          {diag.findings.length > 0 ? (
            <ul className="mb-1 flex flex-col gap-2 text-sm leading-relaxed">
              {diag.findings.map((f, i) => <li key={i} className="flex gap-2.5"><span aria-hidden>⚠️</span><span>{findingText(f, t)}</span></li>)}
            </ul>
          ) : diag.errors.length > 0 ? (
            <p className="text-sm leading-relaxed">
              {diag.errors.map((id) => (
                <button key={id} onClick={() => update({ e: id })}
                  className="mr-2 rounded-md bg-[#FDECEC] px-2 py-0.5 font-mono font-bold text-[#8A1C14] hover:underline">{pick(ERROR_BY_ID[id].code)}</button>
              ))}
              {pick(ERROR_BY_ID[diag.errors[0]].name)}.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-soft">{isFormula ? t("er_clean") : t("er_unknown")}</p>
          )}
          {diag.functions.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[12.5px] text-muted">{t("er_fns")}{colon(lang)}</span>
              {diag.functions.map((en) => <FnChip key={en} en={en} />)}
            </div>
          )}
        </section>
      )}

      <h2 className="mb-3 text-[11px] font-extrabold tracking-[.12em] text-muted uppercase">{t("er_all")}</h2>
      <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {ERRORS.map((err) => {
          const on = err.id === selected, hit = diag?.errors.includes(err.id);
          return (
            <button key={err.id} onClick={() => update({ e: err.id })} aria-pressed={on}
              className={`relative rounded-xl border px-3.5 py-3 text-left transition ${on ? "border-brand bg-mint shadow-card" : "border-line bg-white hover:border-[#BFD3C4]"}`}>
              {hit && <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-[#D93025]" aria-hidden />}
              <div className={`font-mono text-[14.5px] font-bold ${on ? "text-forest" : "text-[#8A1C14]"}`}>{pick(err.code)}</div>
              <div className="mt-0.5 text-[12.5px] leading-snug text-soft">{pick(err.name)}</div>
            </button>
          );
        })}
      </div>

      <ErrorCard err={ERROR_BY_ID[selected]} />
    </>
  );
}

function findingText(f: Finding, t: ReturnType<typeof useT>["t"]): string {
  switch (f.kind) {
    case "syntax": case "name": return f.msg;
    case "vlookupExact": return t("er_f_vlookupExact", { fn: f.fn });
    case "matchExact": return t("er_f_matchExact", { fn: f.fn });
    case "otherLang": return t("er_f_otherLang", { raw: f.raw, right: f.right });
  }
}

function FnChip({ en }: { en: string }) {
  const { lang } = useT();
  const e = BY_EN[en];
  if (!e) return null;
  return (
    <Link to={paths.fn(en)} className="rounded-full border border-line bg-white px-3 py-1 font-mono text-[12.5px] font-semibold transition hover:border-brand hover:text-brand">
      {nameIn(e, lang)}
    </Link>
  );
}

function ErrorCard({ err }: { err: ExcelError }) {
  const { t, lang, pick } = useT();
  const eng = createEngine(lang);
  const sheet = demoSheet(lang);
  const result = (f: string) => {
    const out = eng.run(f, sheet);
    return out.kind === "value" ? { text: typeof out.v === "string" ? `"${out.v}"` : eng.fmt(out.v), err: false }
      : out.kind === "error" ? { text: eng.errLabel(out.err.code), err: true } : { text: "⚠", err: true };
  };
  const hasDemo = err.cases.some((c) => c.formula);

  return (
    <article id={err.id} className="rounded-card border border-line bg-white px-6 py-6 shadow-card md:px-8">
      <header className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="rounded-lg bg-[#FDECEC] px-3 py-1 font-mono text-[22px] font-bold text-[#8A1C14]">{pick(err.code)}</span>
        <h2 className="text-[22px] font-extrabold tracking-[-.01em]">{pick(err.name)}</h2>
        <p className="mt-2 w-full max-w-[760px] text-[15px] leading-relaxed text-soft">{pick(err.meaning)}</p>
      </header>

      <div className={hasDemo ? "grid gap-7 lg:grid-cols-[1fr_260px]" : ""}>
        <section>
          <h3 className="mb-3 text-[11px] font-extrabold tracking-[.12em] text-brand uppercase">{t("er_causes")}</h3>
          <ol className="flex flex-col gap-5">
            {err.cases.map((c, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-6 flex-none items-center justify-center rounded-full bg-mint text-xs font-extrabold text-brand">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 font-bold">{pick(c.cause)}</div>
                  <p className="text-sm leading-relaxed text-soft">{pick(c.explain)}</p>
                  {c.formula && c.fix && (
                    <div className="mt-2.5 flex flex-col gap-1.5 text-[13.5px]">
                      {[{ f: pick(c.formula), ok: false }, { f: pick(c.fix), ok: true }].map(({ f, ok }) => {
                        const r = result(f);
                        return (
                          <div key={f} className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-2 ${ok ? "bg-[#EEF7F1]" : "bg-[#FDF3F2]"}`}>
                            <span className={`w-full flex-none text-[11px] font-extrabold tracking-[.06em] uppercase sm:w-[104px] ${ok ? "text-brand" : "text-[#A3271C]"}`}>
                              {ok ? "✓" : "✗"} {t(ok ? "er_good" : "er_bad")}
                            </span>
                            <code className="min-w-0 flex-1 font-mono [overflow-wrap:anywhere]"><FormulaText formula={f} wrap /></code>
                            <span className={`font-mono font-bold ${r.err ? "text-[#A3271C]" : "text-forest"}`}>→ {r.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {hasDemo && (
          <aside className="order-first self-start lg:order-none">
            <h3 className="mb-2 text-[11px] font-extrabold tracking-[.12em] text-muted uppercase">{t("er_demo")}</h3>
            <table className="w-full border-collapse overflow-hidden rounded-lg text-[13px] shadow-[0_0_0_1px_var(--color-line)]">
              <thead>
                <tr className="bg-subtle text-[11px] text-muted">
                  <th className="w-7 border-r border-line" />
                  {["A", "B", "C"].map((c) => <th key={c} className="border-r border-line py-1 font-semibold last:border-r-0">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {DEMO_ROWS.map((row, r) => (
                  <tr key={r} className="border-t border-line">
                    <td className="border-r border-line bg-subtle text-center text-[11px] text-muted">{r + 1}</td>
                    {row.map((v, c) => {
                      const x = cellOf(v, lang);
                      return <td key={c} className={`border-r border-line px-2 py-1 last:border-r-0 ${r === 0 ? "font-bold" : ""} ${typeof x === "number" ? "text-right" : ""}`}>{eng.fmt(x)}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs leading-snug text-muted">{t("er_demoNote")}</p>
          </aside>
        )}
      </div>

      <div className="mt-6 rounded-xl bg-mint px-5 py-4 text-sm leading-relaxed text-forest">
        <b className="mb-1 block text-[11px] tracking-[.12em] text-brand uppercase">🛡 {t("er_protect")}</b>
        {pick(err.protect)}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[12.5px] text-muted">{t("er_related")}{colon(lang)}</span>
        {err.fns.map((en) => <FnChip key={en} en={en} />)}
        {err.id === "name" && (
          <Link to={paths.translator} className="ml-1 text-[13px] font-bold text-brand hover:underline">🔁 {t("er_translator")}</Link>
        )}
      </div>
    </article>
  );
}
