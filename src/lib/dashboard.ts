import { PLAYGROUNDS } from "../data/playgrounds";
import { TRACKS } from "../data/tracks";
import type { Track } from "../data/types";
import { challengeProgress, isPracticed } from "../playground/progress";

/* Le tableau de bord de l'accueil : quel parcours reprendre, quel défi finir. */

export interface TrackStatus {
  track: Track;
  /** Étapes pratiquées, sur le total. */
  done: number;
  total: number;
  /** Index de la prochaine étape à faire, -1 si le parcours est fini. */
  next: number;
  /** Au moins un défi réussi dans l'une de ses étapes. */
  started: boolean;
}

type Solved = Record<string, number[]>;

export function trackStatuses(solved: Solved): TrackStatus[] {
  return TRACKS.map((track) => {
    const practiced = track.steps.map((st) => isPracticed(st.fn, solved));
    return {
      track,
      done: practiced.filter(Boolean).length,
      total: track.steps.length,
      next: practiced.indexOf(false),
      started: track.steps.some((st) => (solved[st.fn]?.length ?? 0) > 0),
    };
  });
}

/** Le parcours à reprendre : le plus avancé parmi ceux commencés, sinon le premier pas fini (l'ordre conseillé). */
export function currentTrack(statuses: TrackStatus[]): TrackStatus | null {
  const open = statuses.filter((s) => s.next >= 0);
  const started = open.filter((s) => s.started).sort((a, b) => b.done / b.total - a.done / a.total);
  return started[0] ?? open[0] ?? null;
}

/** Le parcours à proposer après `id` : le prochain pas fini dans l'ordre conseillé,
    sinon un parcours pas fini plus haut dans la liste ; null quand tout est fini. */
export function nextTrack(statuses: TrackStatus[], id: string): TrackStatus | null {
  const i = statuses.findIndex((s) => s.track.id === id);
  const open = (s: TrackStatus) => s.next >= 0 && s.track.id !== id;
  return statuses.slice(i + 1).find(open) ?? statuses.slice(0, Math.max(i, 0)).find(open) ?? null;
}

/** Un bac à sable commencé mais pas fini, autre que `except` (la prochaine étape du parcours affiché). */
export function openChallenge(solved: Solved, except?: string): { en: string; done: number; total: number } | null {
  for (const en of Object.keys(solved)) {
    if (en === except || !PLAYGROUNDS[en] || isPracticed(en, solved)) continue;
    const p = challengeProgress(en, solved);
    if (p.done > 0) return { en, ...p };
  }
  return null;
}

export const practicedCount = (solved: Solved) => Object.keys(PLAYGROUNDS).filter((en) => isPracticed(en, solved)).length;
