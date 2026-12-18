import { CURATED } from "../data/curated";
import { FUNCTIONS_RAW } from "../data/functions";
import { GENERIC_ARGS, GENERIC_PITFALL, GENERIC_TIPS, NO_ARG, POPULAR, SPEC } from "../data/generic";
import type { CatKey, FnEntry, FnSheet, Lang, Level } from "../data/types";

export const ENTRIES: FnEntry[] = FUNCTIONS_RAW.trim().split("\n").filter(Boolean).map((line, idx) => {
  const [cat, fr, en, level, dFr, dEn] = line.split("|");
  return { cat: cat as CatKey, fr, en, level: +level as Level, desc: [dFr, dEn], idx, curated: CURATED[en] ?? null };
});

export const BY_EN: Record<string, FnEntry> = Object.fromEntries(ENTRIES.map((e) => [e.en, e]));

const POP_RANK: Record<string, number> = Object.fromEntries(POPULAR.map((k, i) => [k, i]));
export const popRank = (e: FnEntry) => POP_RANK[e.en] ?? 1000 + e.idx;

export const nameIn = (e: FnEntry, lang: Lang) => (lang === "fr" ? e.fr : e.en);

const DEFAULT_ARG: Partial<Record<CatKey, string>> = {
  texte: "A2", dates: "A2", logique: "A2>0", recherche: "A2:B10", info: "A2",
  ingenierie: "A2", cube: "A2", web: "A2", heritage: "A2",
};

/** Exemple d'appel pour une fonction sans fiche rédigée. */
export function specFormula(e: FnEntry, lang: Lang): string {
  const name = nameIn(e, lang);
  const spec = SPEC[e.en];
  let f: string;
  if (spec) f = "=" + name + spec.slice(spec.indexOf("("));
  else if (NO_ARG.has(e.en)) f = "=" + name + "()";
  else f = "=" + name + "(" + (DEFAULT_ARG[e.cat] ?? "A2:A10") + ")";
  // SPEC sépare les arguments par « ; » et écrit les décimales avec « . » :
  // virgule entre arguments en anglais, virgule décimale en français.
  if (lang === "en") return f.replace(/;/g, ",");
  return f.replace(/(\d)\.(\d)/g, "$1,$2");
}

/** Formule principale (premier exemple de la fiche, sinon l'exemple généré). */
export function formulaOf(e: FnEntry, lang: Lang): string {
  const ex = e.curated?.examples[0];
  return ex ? ex.formula[lang === "fr" ? 0 : 1] : specFormula(e, lang);
}

/** Fiche à afficher : la fiche rédigée, ou une fiche générée depuis la catégorie. */
export function sheetOf(e: FnEntry): FnSheet {
  if (e.curated) return e.curated;
  const fr = specFormula(e, "fr"), en = specFormula(e, "en");
  return {
    desc: e.desc,
    args: GENERIC_ARGS[e.cat],
    examples: [{
      title: ["Exemple d'appel", "Call example"],
      formula: [fr, en],
      explanation: [
        "Appliquez la fonction à vos données : remplacez A2 et les plages par vos propres cellules, puis ajustez les paramètres.",
        "Apply the function to your data: replace A2 and the ranges with your own cells, then adjust the parameters.",
      ],
    }],
    advanced: {
      title: ["Aller plus loin", "Going further"],
      formula: [`=SI.ERREUR(${fr.slice(1)};"—")`, `=IFERROR(${en.slice(1)},"—")`],
      explanation: [
        "Protégez l'appel avec SI.ERREUR pour obtenir une valeur propre même si les données sont incomplètes.",
        "Wrap the call with IFERROR to get a clean value even when data is incomplete.",
      ],
    },
    tips: GENERIC_TIPS[e.cat],
    pitfalls: [GENERIC_PITFALL[e.cat]],
  };
}
