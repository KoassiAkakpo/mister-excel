import type { Lang, Level } from "../data/types";

const LEVELS: Record<Level, readonly [string, string]> = {
  1: ["Débutant", "Beginner"],
  2: ["Intermédiaire", "Intermediate"],
  3: ["Avancé", "Advanced"],
};
export const LEVEL_KEYS: Level[] = [1, 2, 3];
export const levelName = (l: Level, lang: Lang) => LEVELS[l][lang === "fr" ? 0 : 1];
