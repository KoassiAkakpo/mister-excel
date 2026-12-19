import type { Track } from "./types";

/* Parcours pratiques : une suite de bacs à sable, dans un ordre pensé pour que
   chaque étape réponde à une limite de la précédente. */
export const TRACKS: Track[] = [
  {
    id: "recherches",
    icon: "🧭",
    color: "#2563EB",
    bg: "#E4EDFD",
    title: ["Les recherches, pas à pas", "Lookups, step by step"],
    desc: [
      "Retrouver une information dans un tableau, de RECHERCHEV à RECHERCHEX. Quatre bacs à sable, chacun règle une limite du précédent.",
      "Find information in a table, from VLOOKUP to XLOOKUP. Four sandboxes, each one fixing a limit of the one before.",
    ],
    steps: [
      {
        fn: "VLOOKUP",
        why: [
          "Le grand classique : retrouver une info à partir d'un code. Vous la croiserez dans presque tous les fichiers, alors on commence par elle.",
          "The classic: find information from a code. You'll meet it in almost every workbook, so we start with it.",
        ],
        learn: [
          ["Chercher une valeur exacte, avec FAUX à la fin", "Look up an exact value, with FALSE at the end"],
          ["Compter les colonnes du tableau", "Count the table's columns"],
          ["Remplacer #N/A par un message, avec SIERREUR", "Replace #N/A with a message, using IFERROR"],
        ],
      },
      {
        fn: "MATCH",
        why: [
          "RECHERCHEV a deux limites : elle ne cherche que dans la première colonne, et on lui donne un numéro de colonne écrit en dur. EQUIV fait la moitié du travail autrement : il donne la position d'une valeur dans une liste.",
          "VLOOKUP has two limits: it only searches the first column, and its column number is typed in by hand. MATCH does half the job another way: it gives the position of a value in a list.",
        ],
        learn: [
          ["Trouver une position, pas une valeur", "Find a position, not a value"],
          ["Ne pas oublier le 0 final pour une recherche exacte", "Don't forget the final 0 for an exact match"],
          ["Vérifier qu'une valeur existe dans une liste", "Check whether a value is in a list"],
        ],
      },
      {
        fn: "INDEX",
        why: [
          "INDEX fait l'autre moitié : il renvoie la valeur qui se trouve à une position donnée. Avec EQUIV, il cherche dans n'importe quelle colonne, même à gauche, et dans les deux sens à la fois.",
          "INDEX does the other half: it returns the value at a given position. Paired with MATCH, it searches any column, even to the left, and in both directions at once.",
        ],
        learn: [
          ["Lire une cellule par sa ligne et sa colonne", "Read a cell by its row and column"],
          ["Combiner INDEX et EQUIV", "Combine INDEX and MATCH"],
          ["Faire une recherche à double entrée", "Do a two-way lookup"],
        ],
      },
      {
        fn: "XLOOKUP",
        why: [
          "La version moderne, qui réunit tout en une seule fonction : recherche à gauche, message si introuvable, recherche depuis le bas. Elle existe dans Excel 2021 et Microsoft 365.",
          "The modern version, with everything in one function: lookups to the left, a message when not found, searching from the bottom. It's in Excel 2021 and Microsoft 365.",
        ],
        learn: [
          ["Renvoyer une colonne située à gauche", "Return a column on the left"],
          ["Prévoir un message si la valeur est introuvable", "Plan a message for values that aren't found"],
          ["Chercher depuis le bas de la liste", "Search from the bottom of the list"],
        ],
      },
    ],
    compare: {
      title: ["Le bilan : laquelle choisir ?", "The takeaway: which one to use?"],
      cols: [["RECHERCHEV", "VLOOKUP"], ["INDEX + EQUIV", "INDEX + MATCH"], ["RECHERCHEX", "XLOOKUP"]],
      rows: [
        {
          label: ["Chercher vers la gauche", "Look to the left"],
          cells: [["no", ["Non", "No"]], ["yes", ["Oui", "Yes"]], ["yes", ["Oui", "Yes"]]],
        },
        {
          label: ["Résiste à l'ajout d'une colonne", "Survives an inserted column"],
          cells: [
            ["no", ["Non, le numéro de colonne est écrit en dur", "No, the column number is hard-coded"]],
            ["yes", ["Oui", "Yes"]],
            ["yes", ["Oui", "Yes"]],
          ],
        },
        {
          label: ["Message si introuvable", "Message when not found"],
          cells: [
            ["mid", ["Avec SIERREUR", "With IFERROR"]],
            ["mid", ["Avec SIERREUR", "With IFERROR"]],
            ["yes", ["Intégré", "Built in"]],
          ],
        },
        {
          label: ["Recherche à double entrée", "Two-way lookup"],
          cells: [
            ["no", ["Non", "No"]],
            ["yes", ["Oui, avec deux EQUIV", "Yes, with two MATCHes"]],
            ["mid", ["Oui, en imbriquant deux RECHERCHEX", "Yes, by nesting two XLOOKUPs"]],
          ],
        },
        {
          label: ["Versions d'Excel", "Excel versions"],
          cells: [
            ["yes", ["Toutes", "All"]],
            ["yes", ["Toutes", "All"]],
            ["mid", ["Excel 2021 et Microsoft 365", "Excel 2021 and Microsoft 365"]],
          ],
        },
      ],
      advice: [
        "Si tout le monde a Excel 2021 ou Microsoft 365, prenez RECHERCHEX. Si le fichier doit marcher partout, INDEX + EQUIV est le choix sûr. Gardez RECHERCHEV pour lire les fichiers des autres.",
        "If everyone has Excel 2021 or Microsoft 365, use XLOOKUP. If the workbook must work everywhere, INDEX + MATCH is the safe choice. Keep VLOOKUP for reading other people's files.",
      ],
    },
  },
];

export const TRACK_BY_ID: Record<string, Track> = Object.fromEntries(TRACKS.map((tr) => [tr.id, tr]));

/** Le parcours et la position d'une fonction, si elle en fait partie. */
export function trackStep(trackId: string | null, fn: string): { track: Track; index: number } | null {
  const track = trackId ? TRACK_BY_ID[trackId] : undefined;
  const index = track ? track.steps.findIndex((s) => s.fn === fn) : -1;
  return track && index >= 0 ? { track, index } : null;
}
