import { PLAYGROUNDS } from "../data/playgrounds";

/** Une fonction est « pratiquée » quand tous ses défis non bonus sont réussis. */
export function isPracticed(en: string, solved: Record<string, number[]>): boolean {
  const def = PLAYGROUNDS[en];
  if (!def) return false;
  const done = solved[en] ?? [];
  return def.challenges.every((c, i) => c.bonus || done.includes(i));
}

/** Défis non bonus réussis, sur le total des défis non bonus. */
export function challengeProgress(en: string, solved: Record<string, number[]>): { done: number; total: number } {
  const def = PLAYGROUNDS[en];
  if (!def) return { done: 0, total: 0 };
  const done = solved[en] ?? [];
  const main = def.challenges.map((c, i) => [c, i] as const).filter(([c]) => !c.bonus);
  return { done: main.filter(([, i]) => done.includes(i)).length, total: main.length };
}
