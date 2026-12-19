import { useEffect, useLayoutEffect } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router";
import { FINALS, finalKey } from "../data/finals";
import { TRACK_BY_ID } from "../data/tracks";
import Playground from "../playground/Playground";
import { isPracticed } from "../playground/progress";
import type { CompareMark, Track } from "../data/types";
import { NextTrack, RoutePos } from "../components/TrackRoute";
import { btnPrimary } from "../components/ui";
import { useTrackState, type StepStatus } from "../lib/tracks";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp, useUi } from "../store";

export default function TrackPage() {
  const { id = "" } = useParams();
  const track = TRACK_BY_ID[id];
  if (!track) return <Navigate to={paths.learning} replace />;
  return <TrackView track={track} />;
}

const STATUS_STYLE: Record<StepStatus, string> = {
  done: "bg-mint text-brand",
  now: "bg-sun text-sun-ink",
  todo: "bg-[#F0EDE9] text-[#78716C]",
};
const STATUS_KEY = { done: "tr_statusDone", now: "tr_statusNow", todo: "tr_statusTodo" } as const;

function TrackView({ track }: { track: Track }) {
  const { t, lang, pick } = useT();
  const { hash } = useLocation();
  const { steps, done, current, finished } = useTrackState(track);
  const pct = Math.round((done / steps.length) * 100);
  const next = steps[current];
  const final = FINALS[track.id];
  const finalDone = useApp((s) => isPracticed(finalKey(track.id), s.solved));

  // Titre du parcours dans le fil d'Ariane (avant l'affichage, pour éviter un saut).
  const setCrumb = useUi((s) => s.setCrumb);
  const title = pick(track.title);
  useLayoutEffect(() => { setCrumb(title); return () => setCrumb(null); }, [title, setCrumb]);

  // Le Layout remonte en haut à chaque page : on descend vers le bilan juste après.
  useEffect(() => {
    if (hash !== "#bilan" && hash !== "#defi-final") return;
    const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <>
      <Link to={paths.learning} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-brand transition-[gap] hover:gap-3">← {t("crumbPaths")}</Link>

      <section className="mb-[26px] rounded-[18px] border border-line bg-white px-[22px] py-[26px] shadow-card md:px-[34px] md:py-[30px]">
        <div className="mb-5 flex flex-wrap items-start gap-[18px]">
          <div className="flex size-[56px] flex-none items-center justify-center rounded-[14px] text-[26px]" style={{ background: track.bg }}>{track.icon}</div>
          <div className="min-w-[200px] flex-1">
            <RoutePos track={track} />
            <h1 className="mb-1.5 text-[27px] font-extrabold tracking-[-.02em] md:text-[34px]">{pick(track.title)}</h1>
            <p className="max-w-[600px] text-[15px] leading-relaxed text-muted">{pick(track.desc)}</p>
          </div>
          <div className="ml-auto min-w-[140px] text-right">
            <div className="text-[26px] font-extrabold" style={{ color: track.color }}>{pct}%</div>
            <div className="text-xs text-muted">{t("tr_progress", { done, n: steps.length })}</div>
          </div>
        </div>
        <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-[#EEF1E9]">
          <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: track.color }} />
        </div>
        {next ? (
          <Link to={paths.trackStep(next.fn, track.id)} className={btnPrimary}>
            {t(done || next.done ? "tr_continue" : "tr_start", { n: nameIn(BY_EN[next.fn], lang) })} →
          </Link>
        ) : final && !finalDone ? (
          <a href="#defi-final" className={btnPrimary}>{t("final_todo")} ↓</a>
        ) : (
          <a href="#bilan" className={btnPrimary}>{t("tr_toTakeaway")} ↓</a>
        )}
      </section>

      {finished && (
        <div role="status" className="mb-[26px] rounded-card border border-[#BFE0CD] bg-mint px-6 py-5">
          <b className="mb-1 block text-[17px] text-brand">{t("tr_doneTitle")}</b>
          <p className="text-sm leading-relaxed text-soft">{t("tr_doneBody")}</p>
        </div>
      )}

      <ol className="mb-[26px] flex flex-col">
        {steps.map((st, i) => {
          const fn = BY_EN[st.fn];
          const last = i === steps.length - 1;
          return (
            <li key={st.fn} className="relative flex gap-4 pb-[18px] last:pb-0">
              {!last && <span aria-hidden className="absolute top-10 bottom-0 left-[17px] w-0.5 bg-line" />}
              <span className={`relative flex size-9 flex-none items-center justify-center rounded-full text-sm font-extrabold ${
                st.status === "done" ? "bg-brand text-white" : st.status === "now" ? "text-white" : "border-2 border-line bg-white text-faint"}`}
                style={st.status === "now" ? { background: track.color } : undefined}>
                {st.status === "done" ? "✓" : i + 1}
              </span>
              <article className="min-w-0 flex-1 rounded-card border border-line bg-white px-6 py-5 shadow-card"
                style={st.status === "now" ? { borderColor: `${track.color}66` } : undefined}>
                <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-[19px] font-extrabold">{nameIn(fn, lang)}</h2>
                  <span className="text-[13px] font-bold text-faint">{nameIn(fn, lang === "fr" ? "en" : "fr")}</span>
                  <span className={`ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${STATUS_STYLE[st.status]}`}>{t(STATUS_KEY[st.status])}</span>
                </div>
                <p className="mb-3.5 text-sm leading-relaxed text-soft">{pick(st.why)}</p>
                <div className="mb-1.5 text-[11px] font-extrabold tracking-[.1em] text-faint uppercase">{t("tr_learn")}</div>
                <ul className="mb-4 flex flex-col gap-1.5">
                  {st.learn.map((l, k) => (
                    <li key={k} className="relative pl-5 text-sm leading-normal text-soft">
                      <span className="absolute left-0 font-extrabold text-brand">✓</span>{pick(l)}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-3">
                  <Link to={paths.trackStep(st.fn, track.id)}
                    className={st.status === "now" ? btnPrimary : "inline-flex items-center gap-2 rounded-[11px] border border-line px-[18px] py-2.5 text-sm font-bold hover:border-brand hover:text-brand"}>
                    {st.status === "done" ? t("tr_review") : t("tr_go")} →
                  </Link>
                  <span className="text-xs font-bold text-muted">{t("tr_challenges", { done: st.done, n: st.total })}</span>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      {final && (
        <section id="defi-final" className="mb-[26px] scroll-mt-4">
          <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-[21px] font-extrabold tracking-[-.01em]">{t("final_heading")}</h2>
            {finalDone && <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-extrabold text-brand">✓ {t("final_done")}</span>}
          </div>
          <p className="mb-3 max-w-[680px] text-sm leading-relaxed text-muted">{t("final_intro")}</p>
          <p className="mb-4 rounded-card border-l-4 bg-white px-5 py-4 text-[15px] leading-relaxed text-soft shadow-card" style={{ borderColor: track.color }}>{pick(final.story)}</p>
          <Playground id={finalKey(track.id)} name={pick(final.title)} def={final} final />
        </section>
      )}

      {track.compare && <Compare track={track} />}
      <NextTrack track={track} />
    </>
  );
}

const MARK: Record<CompareMark, { icon: string; cls: string }> = {
  yes: { icon: "✓", cls: "bg-mint text-brand" },
  mid: { icon: "◐", cls: "bg-[#FBF0DC] text-[#B45309]" },
  no: { icon: "✕", cls: "bg-[#FDECEC] text-[#B42318]" },
  info: { icon: "•", cls: "bg-[#EEF1E9] text-muted" },
};

function Compare({ track }: { track: Track }) {
  const { pick } = useT();
  const c = track.compare!;
  return (
    <section id="bilan" className="mb-[18px] scroll-mt-4 rounded-card border border-line bg-white px-6 py-[26px] shadow-card md:px-7">
      <h2 className="mb-4 text-[19px] font-extrabold tracking-[-.01em]">{pick(c.title)}</h2>
      <div className="-mx-2 mb-4 overflow-x-auto px-2">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-line text-left">
              <th className="px-3 py-2" />
              {c.cols.map((col, i) => <th key={i} className="px-3 py-2 font-mono text-[13px] font-extrabold text-brand">{pick(col)}</th>)}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, i) => (
              <tr key={i} className="border-b border-[#EEF1E9] last:border-0">
                <th scope="row" className="px-3 py-[11px] text-left align-top font-bold">{pick(r.label)}</th>
                {r.cells.map(([mark, text], k) => (
                  <td key={k} className="px-3 py-[11px] align-top leading-normal">
                    <span className="flex items-start gap-2">
                      <span aria-hidden className={`mt-px flex size-5 flex-none items-center justify-center rounded-full text-[11px] font-extrabold ${MARK[mark].cls}`}>{MARK[mark].icon}</span>
                      {pick(text)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rounded-[10px] bg-[#E4EDFD] px-4 py-3 text-sm leading-[1.55] text-[#1E3A8A]"><b>💡</b> {pick(c.advice)}</p>
    </section>
  );
}
