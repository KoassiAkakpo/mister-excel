export type Lang = "fr" | "en";

/** Un texte dans les deux langues : [français, anglais]. */
export type Bi = readonly [fr: string, en: string];

export type CatKey =
  | "maths" | "logique" | "recherche" | "texte" | "dates" | "stats"
  | "finance" | "info" | "ingenierie" | "cube" | "web" | "heritage";

export interface Category { name: Bi; color: string; bg: string }

export interface FnArg { name: Bi; role: Bi; required?: boolean }

export interface Example { title: Bi; formula: Bi; explanation: Bi }

/** Fiche complète d'une fonction (rédigée, ou générée pour les fonctions sans fiche). */
export interface FnSheet {
  desc: Bi;
  args: FnArg[];
  examples: Example[];
  advanced?: Example;
  tips: Bi[];
  pitfalls: Bi[];
}

export type Level = 1 | 2 | 3;

export interface FnEntry {
  cat: CatKey;
  fr: string;
  /** Nom anglais : identifiant unique. */
  en: string;
  level: Level;
  desc: Bi;
  /** Position dans FUNCTIONS_RAW. */
  idx: number;
  /** Fiche rédigée, ou null. */
  curated: FnSheet | null;
}

export interface LearningPath {
  id: string;
  icon: string;
  color: string;
  bg: string;
  title: Bi;
  desc: Bi;
  /** Noms anglais, dans l'ordre du parcours. */
  functions: string[];
}

export type CellInit = string | number | boolean | Bi | null;

export interface Challenge {
  task: Bi;
  hint: Bi;
  solution: Bi;
  /** Nom anglais de la ou des fonctions que la réponse doit utiliser (toutes). */
  mustUse?: string | string[];
  bonus?: boolean;
  /** Autres valeurs de cellules (par exemple { B2: 10 }) avec lesquelles la formule doit aussi donner le bon résultat.
      Évite qu'une condition fausse passe par hasard, et fournit un contre-exemple à l'apprenant. */
  probes?: Record<string, CellInit>[];
}

export interface PlaygroundDef {
  /** Cellule qui reçoit la formule, par exemple "D2". */
  result: string;
  /** Étiquette affichée juste au-dessus de la cellule résultat. */
  resultLabel: Bi;
  unit?: string;
  rows: CellInit[][];
  challenges: Challenge[];
}
