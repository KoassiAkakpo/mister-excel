import { FINAL_DEFS } from "../data/finals";
import { PLAYGROUNDS } from "../data/playgrounds";
import type { PlaygroundDef } from "../data/types";

/** Défis d'une fonction (bac à sable) ou d'un défi final de parcours ("final:conditions"). */
export const defOf = (key: string): PlaygroundDef | undefined => PLAYGROUNDS[key] ?? FINAL_DEFS[key];

/** Une fonction est « pratiquée » quand tous ses défis non bonus sont réussis. */
export function isPracticed(en: string, solved: Record<string, number[]>): boolean {
  const def = defOf(en);
  if (!def) return false;
  const done = solved[en] ?? [];
  return def.challenges.every((c, i) => c.bonus || done.includes(i));
}

/** Défis non bonus réussis, sur le total des défis non bonus. */
export function challengeProgress(en: string, solved: Record<string, number[]>): { done: number; total: number } {
  const def = defOf(en);
  if (!def) return { done: 0, total: 0 };
  const done = solved[en] ?? [];
  const main = def.challenges.map((c, i) => [c, i] as const).filter(([c]) => !c.bonus);
  return { done: main.filter(([, i]) => done.includes(i)).length, total: main.length };
}
