export type Lang = "fr" | "en";

/** Un texte dans les deux langues : [français, anglais]. */
export type Bi = readonly [fr: string, en: string];

export type CatKey =
  | "maths" | "logique" | "recherche" | "texte" | "dates" | "stats"
  | "finance" | "info" | "ingenierie" | "cube" | "web" | "heritage";

export interface Category { name: Bi; color: string; bg: string }

export interface FnArg { name: Bi; role: Bi; required?: boolean }

export interface Example {
  title: Bi;
  formula: Bi;
  explanation: Bi;
}

/** Format d'affichage d'une cellule de la mini-feuille. Les dates s'écrivent "2026-12-18"
    (ou "2026-12-18T14:35"), les durées en jours comme dans Excel (0,25 = 6 h). */
export type CellFmt = "eur" | "eur2" | "dec1" | "dec2" | "pct" | "pct1" | "date" | "datetime" | "duration";

/** Une capture d'Excel reconstruite : la formule de l'exemple doit pointer vers ces cellules.
    Rangées dans grids.ts (pas dans curated.ts) pour que l'accueil ne les charge pas. */
export interface ExampleGrid {
  /** Cellules à partir de A1, ligne par ligne. La ligne 1 sert d'en-têtes. */
  rows: CellInit[][];
  /** Cellule qui contient la formule (ex. "E2"). */
  at: string;
  /** Résultat affiché à partir de `at` ; plusieurs lignes ou colonnes pour un tableau dynamique.
      Une formule « recopiée vers le bas » se montre en mettant ses autres résultats dans `rows`. */
  result: CellInit[][];
  /** Format d'affichage, par lettre de colonne ("B") ou par cellule ("B3", prioritaire). */
  fmt?: Partial<Record<string, CellFmt>>;
  /** Zone remplie en recopiant la formule (ex. "F2:G4") : ses colonnes ont l'en-tête vert du résultat. */
  copied?: string;
  /** false : le moteur ne sait pas lire cette formule (ex. appel direct d'un LAMBDA), le test ne la vérifie pas. */
  check?: false;
  /** Annotation manuscrite, placée dans la cellule `noteAt`. */
  note?: Bi;
  noteAt?: string;
}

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
  /** Le résultat est une date : on l'affiche 19/12/2026 et non 46375. */
  date?: boolean;
}

export interface PlaygroundDef {
  /** Cellule qui reçoit la formule, par exemple "D2". */
  result: string;
  /** Étiquette affichée juste au-dessus de la cellule résultat. */
  resultLabel: Bi;
  unit?: string;
  /** Lettres des colonnes affichées en dates. Les dates s'écrivent "2026-12-19" dans rows et probes. */
  dates?: string;
  rows: CellInit[][];
  challenges: Challenge[];
}

/** Défi final d'un parcours : un petit cas réel qui mélange ses fonctions, joué dans un bac à sable. */
export interface FinalChallenge extends PlaygroundDef {
  title: Bi;
  /** La mise en situation, affichée au-dessus du bac à sable. */
  story: Bi;
}

/** Une étape d'un parcours pratique : une fonction et son bac à sable. */
export interface TrackStep {
  /** Nom anglais ; la fonction doit avoir un bac à sable (PLAYGROUNDS). */
  fn: string;
  /** Pourquoi cette étape vient ici, en lien avec la précédente. */
  why: Bi;
  /** Ce qu'on sait faire à la fin de l'étape (reprend les défis). */
  learn: Bi[];
}

/** Case du tableau-bilan : oui, non, « à moitié », ou une simple information (ni bien ni mal). */
export type CompareMark = "yes" | "no" | "mid" | "info";

/** Parcours pratique : chaque étape est validée par les défis de son bac à sable. */
export interface Track {
  id: string;
  icon: string;
  color: string;
  bg: string;
  title: Bi;
  desc: Bi;
  steps: TrackStep[];
  /** Tableau-bilan de fin de parcours : une colonne par solution, une ligne par critère. */
  compare?: {
    title: Bi;
    cols: Bi[];
    rows: { label: Bi; cells: [CompareMark, Bi][] }[];
    advice: Bi;
  };
}
