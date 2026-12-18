/* Généré depuis l'ancien site statique, puis maintenu à la main. */
import type { LearningPath } from "./types";

/* Parcours d'apprentissage (fonctions par nom anglais). */
export const PATHS: LearningPath[] = [
  {
    id: "demarrer",
    icon: "🌱",
    color: "#0E7A4D",
    bg: "#E2F1E8",
    title: ["Bien commencer", "Getting started"],
    desc: ["Les fondations : une formule par jour, sans prise de tête.", "The foundations: one formula a day, no headaches."],
    functions: ["SUM", "AVERAGE", "IF", "MAX", "MIN", "COUNTIF", "ROUND", "TODAY", "CONCAT", "ABS"]
  },
  {
    id: "recherche",
    icon: "🔦",
    color: "#2563EB",
    bg: "#E4EDFD",
    title: ["Recherche et données", "Lookup & data"],
    desc: ["Trouvez, filtrez, triez : le cœur du travail sur tableaux.", "Find, filter, sort: the heart of table work."],
    functions: [
      "XLOOKUP",
      "VLOOKUP",
      "INDEX",
      "MATCH",
      "XMATCH",
      "FILTER",
      "UNIQUE",
      "SORT",
      "TEXTSPLIT",
      "OFFSET"
    ]
  },
  {
    id: "conditions",
    icon: "⚖️",
    color: "#7C3AED",
    bg: "#EFE9FB",
    title: ["Conditions et synthèse", "Conditions & summaries"],
    desc: ["SI, NB.SI, SOMME.SI : découper le réel par critères.", "IF, COUNTIF, SUMIF: slice reality by criteria."],
    functions: ["IF", "IFS", "SWITCH", "AND", "OR", "IFERROR", "SUMIF", "SUMIFS", "COUNTIF", "COUNTIFS"]
  },
  {
    id: "texte",
    icon: "✂️",
    color: "#B45309",
    bg: "#FBF0DC",
    title: ["Texte et dates", "Text & dates"],
    desc: ["Nettoyez, découpez, assemblez — et maîtrisez le calendrier.", "Clean, split, join — and master the calendar."],
    functions: [
      "LEFT",
      "RIGHT",
      "MID",
      "TEXTJOIN",
      "CONCAT",
      "TRIM",
      "SUBSTITUTE",
      "DATE",
      "EOMONTH",
      "NETWORKDAYS",
      "WORKDAY"
    ]
  },
  {
    id: "finance",
    icon: "💶",
    color: "#0369A1",
    bg: "#E0F0F9",
    title: ["Finance pratique", "Practical finance"],
    desc: ["Prêts, VAN, TRI : les formules qui parlent d'argent.", "Loans, NPV, IRR: formulas that talk money."],
    functions: ["PMT", "FV", "PV", "NPV", "IRR", "XNPV", "XIRR", "RATE", "NPER", "EFFECT"]
  },
  {
    id: "stats",
    icon: "📊",
    color: "#8B5CF6",
    bg: "#F0E9FD",
    title: ["Statistiques sans peur", "Fearless statistics"],
    desc: ["Moyenne, médiane, dispersion, corrélation : décrire vos données.", "Mean, median, spread, correlation: describe your data."],
    functions: [
      "AVERAGE",
      "MEDIAN",
      "MODE.SNGL",
      "STDEV.S",
      "CORREL",
      "SLOPE",
      "FORECAST.LINEAR",
      "PERCENTILE.INC",
      "LARGE",
      "SMALL"
    ]
  }
];
