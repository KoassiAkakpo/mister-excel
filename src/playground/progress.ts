import { PLAYGROUNDS } from "../data/playgrounds";

/** Une fonction est « pratiquée » quand tous ses défis non bonus sont réussis. */
export function isPracticed(en: string, solved: Record<string, number[]>): boolean {
  const def = PLAYGROUNDS[en];
  if (!def) return false;
  const done = solved[en] ?? [];
  return def.challenges.every((c, i) => c.bonus || done.includes(i));
}
