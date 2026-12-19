import { Suspense, useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { CATS } from "../data/categories";
import type { CatKey } from "../data/types";
import FunctionCard from "../components/FunctionCard";
import Pager from "../components/Pager";
import { btnPrimary, EmptyState, PageHeader } from "../components/ui";
import { useT } from "../i18n";
import { ENTRIES, nameIn, popRank } from "../lib/functions";
import { lazyPage } from "../lib/lazyPage";
import { LEVEL_KEYS, levelName } from "../lib/levels";
import { paths } from "../lib/routes";
import { useApp, useUi } from "../store";

const PAGE_SIZE = 6;
/* Le tableau de bord a besoin des parcours et des défis : chargé à part pour garder l'accueil léger. */
const Dashboard = lazyPage(() => import("../components/HomeDashboard")).Page;
const CAT_KEYS = (Object.keys(CATS) as CatKey[]).filter((c) => ENTRIES.some((e) => e.cat === c));

export default function LibraryPage() {
  const { t, lang, pick } = useT();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") ?? "all";
  const level = params.get("level") ?? "all";
  const query = params.get("q") ?? "";
  const sort = params.get("sort") === "alpha" ? "alpha" : "pop";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const started = useApp((s) => s.seen.length > 0 || Object.keys(s.solved).length > 0);

  /** Change des filtres (une valeur vide ou par défaut retire le paramètre) et revient à la page 1.
      flushSync : l'URL est mise à jour tout de suite, sinon une frappe rapide dans la recherche perd des lettres. */
  const update = (changes: Record<string, string>, replace = false) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [k, v] of Object.entries(changes)) {
        if (!v || v === "all" || (k === "sort" && v === "pop") || (k === "page" && v === "1")) next.delete(k);
        else next.set(k, v);
      }
      if (!("page" in changes)) next.delete("page");
      return next;
    }, { replace, flushSync: true });
  };

  const searchRef = useRef<HTMLInputElement>(null);
  const focusSearch = useUi((s) => s.focusSearch);
  useEffect(() => {
    if (focusSearch) { searchRef.current?.focus(); searchRef.current?.select(); }
  }, [focusSearch]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = ENTRIES.filter((e) => {
      if (cat !== "all" && e.cat !== cat) return false;
      if (level !== "all" && e.level !== +level) return false;
      if (q) {
        const hay = `${e.fr} ${e.en} ${e.desc.join(" ")} ${CATS[e.cat].name.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return sort === "alpha"
      ? out.sort((a, b) => nameIn(a, lang).localeCompare(nameIn(b, lang)))
      : out.sort((a, b) => popRank(a) - popRank(b));
  }, [cat, level, query, sort, lang]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const slice = list.slice(start, start + PAGE_SIZE);

  const pill = (active: boolean) =>
    `rounded-[10px] border px-[17px] py-[9px] text-sm font-semibold transition ${
      active ? "border-brand bg-brand text-white" : "border-line bg-white text-soft hover:border-[#BFD3C4]"}`;

  return (
    <>
      <PageHeader title={t("title")} sub={t("sub", { n: ENTRIES.length })} />
      {/* La place est réservée pendant le chargement, pour que la page ne saute pas. */}
      {started && <Suspense fallback={<div className="mb-7 min-h-[230px]" />}><Dashboard mode="resume" /></Suspense>}

      <section className="mb-9 flex flex-col items-stretch gap-10 rounded-[18px] bg-forest-gradient px-[22px] py-[26px] text-white shadow-card md:px-[38px] md:py-[34px] xl:flex-row xl:items-center">
        <div className="min-w-0 flex-1">
          <div className="mb-3.5 text-[11px] font-extrabold tracking-[.14em] text-sun">{t("declicTag")}</div>
          <h2 className="mb-3 text-2xl leading-tight font-extrabold tracking-[-.02em] md:text-[30px]">{t("declicTitle")}</h2>
          <p className="mb-[18px] max-w-[420px] text-[15px] leading-relaxed text-[#BFD8CC]">{t("declicText")}</p>
          <Link to={paths.fn("SUMIF")} className="inline-flex items-center gap-[9px] text-[15px] font-extrabold text-sun transition-[gap] hover:gap-3.5">
            {t("declicCta")} <span>→</span>
          </Link>
        </div>
        <div className="w-full flex-none rounded-xl bg-[#F2F6EC] px-5 py-[18px] text-ink xl:w-[340px]">
          <div className="mb-3.5 font-mono text-[13.5px] break-all text-[#33513F]">
            <span className="mr-2 font-bold text-brand italic">ƒx</span>
            {lang === "fr" ? '=SOMME.SI(A2:A5;"Paris";B2:B5)' : '=SUMIF(A2:A5,"Paris",B2:B5)'}
          </div>
          <div className="flex items-center justify-between gap-3.5">
            <div className="flex flex-1 flex-col gap-[7px] text-sm">
              {([["Paris", "1 250 €", true], ["Lyon", "840 €", false], ["Paris", "1 530 €", true]] as const).map(([city, amt, hit], i) => (
                <div key={i} className="flex w-full max-w-[190px] justify-between">
                  <span className={hit ? "" : "text-faint"}>{city}</span><span className={hit ? "font-bold" : ""}>{amt}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[9px] bg-mint px-3.5 py-2 text-right">
              <div className="text-[9.5px] font-extrabold tracking-[.1em] text-brand">{t("totalParis")}</div>
              <div className="text-[23px] font-extrabold text-forest">2 780 €</div>
            </div>
          </div>
        </div>
      </section>

      {!started && <Suspense fallback={<div className="mb-9 min-h-[190px]" />}><Dashboard mode="start" /></Suspense>}

      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-2.5">
        <h2 className="flex items-center gap-3 text-[25px] font-extrabold tracking-[-.02em]">
          {t("allFns")} <span className="rounded-full bg-mint px-3 py-1 text-[12.5px] font-bold text-brand">{ENTRIES.length} {t("fiches")}</span>
        </h2>
        <div className="flex items-center gap-[7px] text-[13.5px] text-muted">
          <b className="text-brand">FR</b> {t("langNoteFr")} <span>↔</span> <b className="text-brand">EN</b> {t("langNoteEn")}
        </div>
      </div>

      <div className="mb-[18px] flex flex-col gap-3 sm:flex-row">
        <label className="flex h-[52px] min-w-0 flex-1 items-center gap-3 rounded-xl border border-line bg-white px-4 shadow-card">
          <span className="text-faint" aria-hidden>🔎</span>
          <input id="search" ref={searchRef} type="search" value={query} placeholder={t("searchPh")}
            onChange={(ev) => update({ q: ev.target.value }, true)}
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-faint" />
          <kbd className="rounded-[7px] border border-line bg-hover px-[9px] py-1 font-sans text-[11.5px] font-bold text-muted">Ctrl K</kbd>
        </label>
        <select value={level} onChange={(ev) => update({ level: ev.target.value })}
          className="h-[52px] cursor-pointer rounded-xl border border-line bg-white px-3.5 text-[14.5px] font-semibold text-ink shadow-card">
          <option value="all">{t("allLevels")}</option>
          {LEVEL_KEYS.map((l) => <option key={l} value={l}>{levelName(l, lang)}</option>)}
        </select>
      </div>

      <div className="mb-4 flex flex-wrap gap-[9px]">
        <button className={pill(cat === "all")} onClick={() => update({ cat: "all" })}>{t("all")}</button>
        {CAT_KEYS.map((c) => <button key={c} className={pill(cat === c)} onClick={() => update({ cat: c })}>{pick(CATS[c].name)}</button>)}
      </div>

      <div className="mb-4 flex items-center justify-between text-[13px] text-muted">
        <span><b>{list.length}</b> {t("toExplore")}</span>
        <label className="flex items-center gap-2">
          {t("sortBy")} :
          <select value={sort} onChange={(ev) => update({ sort: ev.target.value })} className="cursor-pointer bg-transparent font-semibold text-ink outline-none">
            <option value="pop">{t("pop")}</option>
            <option value="alpha">{t("alpha")}</option>
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <EmptyState icon="🔍" title={t("noResT")}>
          <p>{t("noResP", { n: ENTRIES.length })}</p>
          <button className={`${btnPrimary} mt-5`} onClick={() => { setParams({}); searchRef.current?.focus(); }}>{t("reset")}</button>
        </EmptyState>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-3">
            {slice.map((e) => <FunctionCard key={e.en} e={e} />)}
          </div>
          <Pager page={current} pages={pages} start={start} shown={slice.length} total={ENTRIES.length}
            onPage={(n) => { update({ page: String(n) }); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </>
      )}
    </>
  );
}
