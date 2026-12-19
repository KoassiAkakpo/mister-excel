import { useMemo } from "react";
import { Link } from "react-router";
import { TRACKS } from "../data/tracks";
import { useT } from "../i18n";
import { currentTrack, openChallenge, practicedCount, trackStatuses } from "../lib/dashboard";
import { BY_EN, ENTRIES, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { challengeProgress } from "../playground/progress";
import { useApp } from "../store";
import { btnPrimary } from "./ui";

/* Le tableau de bord de l'accueil, chargé à part pour garder l'accueil léger.
   « resume » : pour qui a déjà commencé ; « start » : par où commencer. */
export default function HomeDashboard({ mode }: { mode: "resume" | "start" }) {
  return mode === "resume" ? <Resume /> : <Start />;
}

function Resume() {
  const { t, lang, pick } = useT();
  const seen = useApp((s) => s.seen);
  const solved = useApp((s) => s.solved);
  const statuses = useMemo(() => trackStatuses(solved), [solved]);
  const cur = currentTrack(statuses);
  const nextFn = cur ? cur.track.steps[cur.next].fn : undefined;
  const other = openChallenge(solved, nextFn);
  const stepProgress = nextFn ? challengeProgress(nextFn, solved) : null;
  const tracksDone = statuses.filter((s) => s.next < 0).length;
  const fn = (en: string) => nameIn(BY_EN[en], lang);

  const stat = (n: number, label: string, of?: number) => (
    <div className="flex items-baseline justify-between gap-3 border-b border-[#EEF1E9] py-2 last:border-0">
      <span className="text-[13.5px] text-muted">{label}</span>
      <span className="text-[17px] font-extrabold text-brand">{n}{of !== undefined && <span className="text-[12.5px] font-bold text-faint"> / {of}</span>}</span>
    </div>
  );

  return (
    <section aria-labelledby="dash-title" className="mb-7 grid gap-4 lg:grid-cols-[1fr_280px]">
      <div className="rounded-[18px] border border-line bg-white p-6 shadow-card md:p-7">
        <div className="mb-1.5 text-[11px] font-extrabold tracking-[.14em] text-brand">{t("db_eyebrow")}</div>
        <h2 id="dash-title" className="mb-4 text-[22px] font-extrabold tracking-[-.01em]">{cur ? t("db_title") : t("db_allDoneTitle")}</h2>

        {cur && nextFn ? (
          <div className="rounded-xl border p-5" style={{ borderColor: cur.track.color + "55", background: cur.track.bg }}>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-[11px] bg-white text-[20px]">{cur.track.icon}</span>
              <div className="min-w-0">
                <Link to={paths.track(cur.track.id)} className="font-extrabold hover:underline">{pick(cur.track.title)}</Link>
                <div className="text-[13px] font-semibold" style={{ color: cur.track.color }}>
                  {t("db_step", { i: cur.next + 1, n: cur.total, f: fn(nextFn) })}
                </div>
              </div>
            </div>
            <div className="mb-4 h-[6px] overflow-hidden rounded-full bg-white/80">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${(cur.done / cur.total) * 100}%`, background: cur.track.color }} />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link to={paths.trackStep(nextFn, cur.track.id)} className={btnPrimary}>
                {cur.started ? t("db_continue", { f: fn(nextFn) }) : t("db_begin", { f: fn(nextFn) })} →
              </Link>
              {stepProgress && stepProgress.done > 0 && (
                <span className="text-[13px] text-soft">{t("db_challenges", { d: stepProgress.done, n: stepProgress.total })}</span>
              )}
            </div>
          </div>
        ) : (
          <p className="text-[15px] text-soft">{t("db_allDone", { n: TRACKS.length })}</p>
        )}

        {other && (
          <p className="mt-4 text-sm text-soft">
            {t("db_other", { f: fn(other.en), d: other.done, n: other.total })}{" "}
            <Link to={paths.fn(other.en)} className="font-extrabold text-brand hover:underline">{t("db_finish")} →</Link>
          </p>
        )}
      </div>

      <div className="rounded-[18px] border border-line bg-white px-6 py-5 shadow-card">
        {stat(seen.length, t("pr_seen"), ENTRIES.length)}
        {stat(practicedCount(solved), t("pr_practiced"))}
        {stat(tracksDone, t("pr_tracks"), TRACKS.length)}
        <Link to={paths.progress} className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-brand transition-[gap] hover:gap-3">
          {t("db_myProgress")} →
        </Link>
      </div>
    </section>
  );
}

function Start() {
  const { t, pick } = useT();
  return (
    <section aria-labelledby="start-title" className="mb-9">
      <h2 id="start-title" className="mb-1 text-[21px] font-extrabold tracking-[-.01em]">{t("db_startTitle")}</h2>
      <p className="mb-4 text-sm text-muted">{t("db_startSub", { n: TRACKS.length })}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {TRACKS.map((tr, i) => (
          <Link key={tr.id} to={paths.track(tr.id)}
            className="group relative flex flex-col rounded-xl border border-line bg-white p-4 shadow-card transition hover:border-[#BFD3C4]">
            {i === 0 && <span className="absolute -top-2.5 right-3 rounded-full bg-sun px-2 py-0.5 text-[10.5px] font-extrabold text-sun-ink">{t("db_recommended")}</span>}
            <span className="mb-2.5 flex size-10 items-center justify-center rounded-[11px] text-[20px]" style={{ background: tr.bg }}>{tr.icon}</span>
            <span className="mb-1 font-extrabold">{pick(tr.title)}</span>
            <span className="mt-auto text-[13px] font-semibold" style={{ color: tr.color }}>
              {t("db_steps", { n: tr.steps.length })} <span className="inline-block transition group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
