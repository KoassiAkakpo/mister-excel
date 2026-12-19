import type { Ref } from "react";
import { Link } from "react-router";
import type { Track } from "../data/types";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { nextInTrack, useTrackState, type StepState } from "../lib/tracks";
import { btnPrimary } from "./ui";

/* Morceaux partagés des parcours pratiques : progression, bandeau d'étape, suite du parcours. */

/** Pastilles cliquables des étapes, dans l'ordre. */
export function StepPills({ track, steps, active }: { track: Track; steps: StepState[]; active?: number }) {
  const { lang } = useT();
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {steps.map((st, i) => (
        <li key={st.fn} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-xs text-faint">→</span>}
          <Link to={paths.trackStep(st.fn, track.id)} aria-current={i === active ? "step" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-bold transition ${
              st.status === "done" ? "border-[#BFE0CD] bg-mint text-brand" : "border-line bg-white text-soft hover:border-brand hover:text-brand"
            } ${i === active ? "ring-2 ring-offset-1" : ""}`}
            style={i === active ? { ["--tw-ring-color" as string]: track.color } : undefined}>
            {st.status === "done" ? "✓" : <span className="text-[11px] text-faint">{i + 1}</span>}
            {nameIn(BY_EN[st.fn], lang)}
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Bandeau au-dessus du bac à sable quand la fiche est ouverte depuis un parcours. */
export function TrackBanner({ track, index, ref }: { track: Track; index: number; ref?: Ref<HTMLElement> }) {
  const { t, pick } = useT();
  const { steps } = useTrackState(track);
  return (
    <section ref={ref} className="mb-[18px] scroll-mt-4 rounded-card border border-line px-6 py-5 shadow-card" style={{ background: track.bg }}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <Link to={paths.track(track.id)} className="text-[12px] font-extrabold tracking-[.1em] uppercase hover:underline" style={{ color: track.color }}>
          {track.icon} {pick(track.title)}
        </Link>
        <span className="text-xs font-bold text-muted">{t("tr_step", { i: index + 1, n: track.steps.length })}</span>
      </div>
      <div className="mb-3"><StepPills track={track} steps={steps} active={index} /></div>
      <p className="max-w-[720px] text-sm leading-relaxed text-soft">{pick(track.steps[index].why)}</p>
    </section>
  );
}

/** Sous le bac à sable : la suite du parcours, mise en avant quand l'étape est réussie. */
export function TrackNext({ track, index }: { track: Track; index: number }) {
  const { t, lang, pick } = useT();
  const { steps } = useTrackState(track);
  const next = nextInTrack(track, index, lang);
  const label = next.name ? t("tr_nextStep", { n: next.name }) : t("tr_toTakeaway");
  if (steps[index].status === "done") {
    return (
      <div className="mb-[18px] flex flex-wrap items-center gap-4 rounded-card border border-[#BFE0CD] bg-mint px-6 py-4">
        <b className="text-[15px] text-brand">✓ {t("tr_stepDone")}</b>
        <Link to={next.to} className={`${btnPrimary} ml-auto`}>{label} →</Link>
      </div>
    );
  }
  return (
    <p className="mb-[18px] flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-sm text-muted">
      {next.name ? t("tr_after", { n: next.name }) : t("tr_lastAfter")}
      <Link to={paths.track(track.id)} className="font-bold text-brand hover:underline">{pick(track.title)} →</Link>
    </p>
  );
}
