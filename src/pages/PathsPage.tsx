import { Link } from "react-router";
import { FINALS, finalKey } from "../data/finals";
import { PATHS } from "../data/paths";
import { isPracticed } from "../playground/progress";
import { TRACKS } from "../data/tracks";
import type { Track } from "../data/types";
import { StepPills } from "../components/TrackParts";
import { RoutePos, RouteStrip } from "../components/TrackRoute";
import { useTrackState } from "../lib/tracks";
import { btnPrimary, PageHeader } from "../components/ui";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp } from "../store";

export default function PathsPage() {
  const { t, lang, pick } = useT();
  const seen = useApp((s) => s.seen);
  return (
    <>
      <PageHeader title={t("pathsTitle")} sub={t("pathsSub")} />
      <h2 className="mb-1 text-[21px] font-extrabold tracking-[-.01em]">{t("practiceTracks")}</h2>
      <p className="mb-4 text-sm text-muted">{t("practiceTracksSub")}</p>
      <RouteStrip />
      {TRACKS.map((tr) => <TrackCard key={tr.id} track={tr} />)}
      <h2 className="mt-9 mb-1 text-[21px] font-extrabold tracking-[-.01em]">{t("discoverPaths")}</h2>
      <p className="mb-4 text-sm text-muted">{t("discoverPathsSub")}</p>
      {PATHS.map((p) => {
        const done = p.functions.filter((k) => seen.includes(k)).length;
        const pct = Math.round((done / p.functions.length) * 100);
        const nextFn = p.functions.find((k) => !seen.includes(k));
        return (
          <section key={p.id} className="mb-5 rounded-2xl border border-line bg-white p-7 shadow-card">
            <div className="mb-[18px] flex flex-wrap items-start gap-[18px]">
              <div className="flex size-[50px] flex-none items-center justify-center rounded-[13px] text-[23px]" style={{ background: p.bg }}>{p.icon}</div>
              <div>
                <h3 className="mb-1 text-[21px] font-extrabold">{pick(p.title)}</h3>
                <p className="max-w-[520px] text-sm leading-[1.55] text-muted">{pick(p.desc)}</p>
              </div>
              <div className="ml-auto min-w-[150px] text-right">
                <div className="text-2xl font-extrabold" style={{ color: p.color }}>{pct}%</div>
                <div className="text-xs text-muted">{done} {t("on")} {p.functions.length} {t("discovered")}</div>
              </div>
            </div>
            <div className="mb-[18px] h-1.5 overflow-hidden rounded-full bg-[#EEF1E9]">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: p.color }} />
            </div>
            <div className="flex flex-wrap gap-[9px]">
              {p.functions.map((k) => {
                const ok = seen.includes(k);
                return (
                  <Link key={k} to={paths.fn(k)}
                    className={`inline-flex items-center gap-[7px] rounded-full border px-[15px] py-2 text-[13px] font-bold transition ${
                      ok ? "border-[#BFE0CD] bg-mint text-brand" : "border-line bg-[#FBFCF8] hover:border-brand hover:text-brand"}`}>
                    {ok && <span className="text-[11px]">✓</span>}{nameIn(BY_EN[k], lang)}
                  </Link>
                );
              })}
            </div>
            {nextFn ? (
              <Link to={paths.fn(nextFn)} className={`${btnPrimary} mt-5`}>{done ? t("continuePath") : t("startPath")} →</Link>
            ) : (
              <button disabled className={`${btnPrimary} mt-5`}>✓ {t("pathDone")}</button>
            )}
          </section>
        );
      })}
    </>
  );
}

function TrackCard({ track }: { track: Track }) {
  const { t, lang, pick } = useT();
  const { steps, done, current } = useTrackState(track);
  const finalDone = useApp((s) => isPracticed(finalKey(track.id), s.solved));
  const pct = Math.round((done / steps.length) * 100);
  const next = steps[current];
  return (
    <section className="mb-5 rounded-2xl border-2 bg-white p-7 shadow-card" style={{ borderColor: track.bg }}>
      <div className="mb-[18px] flex flex-wrap items-start gap-[18px]">
        <div className="flex size-[50px] flex-none items-center justify-center rounded-[13px] text-[23px]" style={{ background: track.bg }}>{track.icon}</div>
        <div className="min-w-[200px] flex-1">
          <RoutePos track={track} />
          <h3 className="mb-1 text-[21px] font-extrabold">
            <Link to={paths.track(track.id)} className="hover:text-brand">{pick(track.title)}</Link>
          </h3>
          <p className="max-w-[560px] text-sm leading-[1.55] text-muted">{pick(track.desc)}</p>
        </div>
        <div className="ml-auto min-w-[150px] text-right">
          <div className="text-2xl font-extrabold" style={{ color: track.color }}>{pct}%</div>
          <div className="text-xs text-muted">{t("tr_progress", { done, n: steps.length })}</div>
        </div>
      </div>
      <div className="mb-[18px] h-1.5 overflow-hidden rounded-full bg-[#EEF1E9]">
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: track.color }} />
      </div>
      <StepPills track={track} steps={steps} />
      {FINALS[track.id] && (
        <Link to={`${paths.track(track.id)}#defi-final`}
          className={`mt-[9px] inline-flex items-center gap-[7px] rounded-full border px-[15px] py-2 text-[13px] font-bold transition ${
            finalDone ? "border-[#BFE0CD] bg-mint text-brand" : "border-dashed border-line bg-[#FBFCF8] hover:border-brand hover:text-brand"}`}>
          🏁 {t(finalDone ? "final_done" : "final_todo")}
        </Link>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        {next ? (
          <Link to={paths.trackStep(next.fn, track.id)} className={btnPrimary}>
            {t(done || next.done ? "tr_continue" : "tr_start", { n: nameIn(BY_EN[next.fn], lang) })} →
          </Link>
        ) : (
          <Link to={`${paths.track(track.id)}#bilan`} className={btnPrimary}>✓ {t("tr_toTakeaway")}</Link>
        )}
        <Link to={paths.track(track.id)} className="text-sm font-bold text-brand hover:underline">{t("tr_open")} →</Link>
      </div>
    </section>
  );
}
