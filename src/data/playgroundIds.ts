/* Fonctions qui ont un bac à sable, pour le badge « Interactif » des cartes.
   Séparé de playgrounds.ts pour que l'accueil n'ait pas à charger tous les défis ;
   playgrounds.test.ts vérifie que cette liste suit PLAYGROUNDS. */
export const PLAYGROUND_IDS = new Set(["SUMIF", "COUNTIF", "IF", "SUMIFS", "VLOOKUP", "XLOOKUP", "MATCH", "INDEX", "COUNTIFS", "AVERAGEIF", "IFERROR", "TRIM", "PROPER", "LEFT", "MID", "SUBSTITUTE", "IFNA", "ISNUMBER", "DATE", "DATEDIF", "EOMONTH", "NETWORKDAYS", "NETWORKDAYS.INTL"]);
