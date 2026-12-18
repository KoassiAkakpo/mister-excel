import { useMemo } from "react";
import type { Bi, Lang } from "../data/types";
import { useApp } from "../store";
import { UI, type UIKey } from "./strings";

export type Vars = Record<string, string | number>;

export function translate(lang: Lang, key: UIKey, vars?: Vars): string {
  const s = UI[lang][key] ?? UI.fr[key] ?? key;
  return vars ? s.replace(/\{(\w+)\}/g, (_, x: string) => String(vars[x] ?? "")) : s;
}

/** Langue courante, t(clé, variables) pour l'interface et pick([fr, en]) pour le contenu bilingue. */
export function useT() {
  const lang = useApp((s) => s.lang);
  return useMemo(() => ({
    lang,
    t: (key: UIKey, vars?: Vars) => translate(lang, key, vars),
    pick: (b: Bi) => b[lang === "fr" ? 0 : 1],
  }), [lang]);
}
