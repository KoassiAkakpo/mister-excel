import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import type { Lang } from "../data/types";
import { PageHeader } from "../components/ui";
import { tokenize } from "../engine/highlight";
import { detectLang, translateFormula, type TranslationNote } from "../engine/translate";
import { useT } from "../i18n";
import { paths } from "../lib/routes";
import { useToast } from "../store";

const EXAMPLES: string[] = [
  '=IFERROR(VLOOKUP(A2,Products!A:C,3,FALSE),"Not found")',
  '=SI(ET(A2>=10;B2="oui");"Admis";"Refusé")',
  '=SUMIFS(C2:C100,A2:A100,"Paris",B2:B100,">1000")',
  "=ARRONDI(MOYENNE(B2:B10)*1,2;2)",
  '=TEXT(TODAY(),"dd/mm/yyyy")',
];

export default function TranslatorPage() {
  const { t, lang } = useT();
  const toast = useToast((s) => s.show);
  const [params, setParams] = useSearchParams();
  const src = params.get("f") ?? "";
  const forced = params.get("from");
  const detected = detectLang(src);
  // Sans indice dans la formule, on suppose qu'elle vient de l'autre langue que celle de l'interface.
  const from: Lang = forced === "fr" || forced === "en" ? forced : (detected ?? (lang === "fr" ? "en" : "fr"));
  const tr = useMemo(() => (src ? translateFormula(src, from) : null), [src, from]);
  const out = tr ? tokenize(tr.text).tokens : [];

  /** La formule et la langue source vivent dans l'URL : une traduction se partage par un lien.
      flushSync : sinon une frappe rapide dans le champ perd des lettres (cf. CLAUDE.md). */
  const update = (changes: Record<string, string | null>) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [k, v] of Object.entries(changes)) { if (v) next.set(k, v); else next.delete(k); }
      return next;
    }, { replace: true, flushSync: true });

  const langName = (l: Lang) => t(l === "fr" ? "tr_fr" : "tr_en");
  const copy = () => {
    if (!tr) return;
    navigator.clipboard?.writeText(tr.text).catch(() => undefined);
    toast(t("tr_copied"));
  };
  const seg = (active: boolean) =>
    `rounded-lg px-3.5 py-1.5 text-[13px] font-bold transition ${active ? "bg-white text-ink shadow-card" : "text-muted hover:text-ink"}`;
  const panel = "flex min-h-[176px] flex-col rounded-card border bg-white shadow-card";
  const panelHead = "flex items-center justify-between gap-3 border-b border-line px-5 py-3 text-[11px] font-extrabold tracking-[.12em] uppercase";

  return (
    <>
      <PageHeader title={t("tr_title")} sub={t("tr_sub")} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-[10px] bg-[#E9EEE4] p-1" role="group" aria-label={t("tr_source")}>
          <button className={seg(!forced)} onClick={() => update({ from: null })}>{t("tr_auto")}</button>
          <button className={seg(forced === "fr")} onClick={() => update({ from: "fr" })}>{t("tr_fr")}</button>
          <button className={seg(forced === "en")} onClick={() => update({ from: "en" })}>{t("tr_en")}</button>
        </div>
        <span className="text-sm font-bold text-soft">
          {langName(from)} → {langName(from === "fr" ? "en" : "fr")}
          {!forced && detected && <span className="ml-2 rounded-full bg-mint px-2.5 py-0.5 text-[11px] text-brand">{t("tr_detected")}</span>}
        </span>
      </div>

      <div className="mb-3 grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
        <label className={`${panel} border-line focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(14,122,77,.15)]`}>
          <span className={`${panelHead} text-brand`}>{langName(from)}</span>
          <textarea
            value={src}
            onChange={(ev) => update({ f: ev.target.value || null })}
            placeholder={t("tr_placeholder")}
            spellCheck={false}
            autoFocus
            rows={4}
            className="w-full flex-1 resize-y bg-transparent px-5 py-4 font-mono text-[15px] leading-relaxed text-ink outline-none placeholder:text-[#A4AEA6]"
          />
        </label>

        <button onClick={() => tr && update({ f: tr.text, from: tr.to })} disabled={!tr} title={t("tr_swap")} aria-label={t("tr_swap")}
          className="flex size-11 items-center justify-center self-center justify-self-center rounded-full border border-line bg-white text-lg text-brand shadow-card transition hover:border-brand disabled:opacity-40 md:rotate-0">
          ⇄
        </button>

        <div className={`${panel} border-[#CBE3CE] bg-linear-to-b from-[#FBFDF9] to-white`}>
          <div className={`${panelHead} text-brand`}>
            {langName(from === "fr" ? "en" : "fr")}
            <button onClick={copy} disabled={!tr} className="text-xs font-bold tracking-normal text-faint normal-case hover:text-brand disabled:opacity-0">⧉ {t("tr_copy")}</button>
          </div>
          <output aria-live="polite" className="flex-1 px-5 py-4 font-mono text-[15px] leading-relaxed break-all whitespace-pre-wrap text-ink">
            {tr ? out.map((tk, i) =>
              tk.k === "ref" ? <span key={i} style={{ color: tk.color }}>{tk.s}</span>
              : tk.k === "str" ? <span key={i} className="text-[#B45309]">{tk.s}</span>
              : tk.k === "fn" ? <span key={i} className="font-semibold text-brand">{tk.s}</span>
              : tk.s)
            : <span className="font-sans text-faint">{t("tr_empty")}</span>}
          </output>
        </div>
      </div>
      <p className="mb-7 text-[13px] text-muted">{t("tr_hint")}</p>

      {tr && tr.notes.length > 0 && (
        <section className="mb-6 rounded-card border border-[#F0D9A8] bg-[#FBF0DC] px-5 py-4 text-[#7A3E06]">
          <h2 className="mb-2 text-sm font-extrabold">⚠ {t("tr_notes")}</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed">
            {tr.notes.map((n, i) => <li key={i}>{noteText(n, t)}</li>)}
          </ul>
        </section>
      )}

      {tr && tr.functions.length > 0 && (
        <section className="mb-7">
          <h2 className="mb-3 text-[11px] font-extrabold tracking-[.12em] text-brand uppercase">{t("tr_functions")}</h2>
          <div className="flex flex-wrap gap-[9px]">
            {tr.functions.map((f) => (
              <Link key={f.en} to={paths.fn(f.en)}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-[15px] py-2 font-mono text-[13px] font-semibold shadow-card transition hover:border-brand hover:text-brand">
                {f.from} <span className="text-faint">→</span> {f.to}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-[11px] font-extrabold tracking-[.12em] text-muted uppercase">{t("tr_examples")}</h2>
        <div className="flex flex-col items-start gap-2">
          {EXAMPLES.map((ex) => (
            <button key={ex} onClick={() => update({ f: ex, from: null })}
              className="max-w-full truncate rounded-lg bg-subtle px-3.5 py-2 text-left font-mono text-[13px] text-[#33513F] transition hover:bg-mint hover:text-brand">
              {ex}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

function noteText(n: TranslationNote, t: ReturnType<typeof useT>["t"]): string {
  switch (n.kind) {
    case "unknown": return t("tr_note_unknown", { names: n.names.join(", ") });
    case "ambiguous": return t("tr_note_ambiguous", { name: n.name, chosen: n.chosen, others: n.others.join(", ") });
    case "array": return t("tr_note_array");
    case "textFormat": return t("tr_note_textFormat");
    case "mixedSep": return t("tr_note_mixedSep");
  }
}
