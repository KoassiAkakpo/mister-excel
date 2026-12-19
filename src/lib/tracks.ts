import { useMemo } from "react";
import type { Lang, Track, TrackStep } from "../data/types";
import { challengeProgress, isPracticed } from "../playground/progress";
import { useApp } from "../store";
import { currentTrack, trackStatuses } from "./dashboard";
import { BY_EN, nameIn } from "./functions";
import { paths } from "./routes";

/* Progression et navigation des parcours pratiques. */

export type StepStatus = "done" | "now" | "todo";
export interface StepState extends TrackStep { status: StepStatus; done: number; total: number }

/** État de chaque étape : réussie, en cours (la première non réussie) ou à faire. */
export function useTrackState(track: Track) {
  const solved = useApp((s) => s.solved);
  return useMemo(() => {
    const practiced = track.steps.map((st) => isPracticed(st.fn, solved));
    const current = practiced.indexOf(false);
    const steps: StepState[] = track.steps.map((st, i) => ({
      ...st, ...challengeProgress(st.fn, solved),
      status: practiced[i] ? "done" : i === current ? "now" : "todo",
    }));
    return { steps, done: practiced.filter(Boolean).length, current, finished: current === -1 };
  }, [track, solved]);
}

/** Lien vers la suite : l'étape suivante, ou le bilan après la dernière. */
export function nextInTrack(track: Track, index: number, lang: Lang) {
  const next = track.steps[index + 1];
  return next
    ? { to: paths.trackStep(next.fn, track.id), name: nameIn(BY_EN[next.fn], lang) }
    : { to: `${paths.track(track.id)}#bilan`, name: null };
}


/** Tous les parcours, dans l'ordre du chemin conseillé, avec celui à reprendre. */
export function useTrackStatuses() {
  const solved = useApp((s) => s.solved);
  return useMemo(() => {
    const all = trackStatuses(solved);
    return { all, current: currentTrack(all)?.track.id ?? null };
  }, [solved]);
}
