import type { FinalChallenge } from "./types";

/* Défis finaux des parcours pratiques : un petit cas réel qui mélange les fonctions du parcours.
   Même format qu'un bac à sable (PlaygroundDef). La progression est rangée sous "final:<parcours>". */

export const finalKey = (trackId: string) => `final:${trackId}`;

const OUI = ["Oui", "Yes"] as const, NON = ["Non", "No"] as const;

export const FINALS: Record<string, FinalChallenge> = {
  conditions: {
    title: ["Le bilan des ventes de la coopérative", "The co-op's sales report"],
    story: [
      "Une coopérative de transformation de fruits a noté ses ventes de la semaine. La présidente veut quatre chiffres pour la réunion de demain : à vous de les sortir avec les fonctions du parcours.",
      "A fruit-processing co-op has logged its sales for the week. The chair wants four figures for tomorrow's meeting: it's up to you to get them with the path's functions.",
    ],
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Vendeuse", "Seller"], ["Région", "Region"], ["Produit", "Product"], ["Montant", "Amount"], ["Payé", "Paid"]],
      ["Awa Diop", "Dakar", "Bissap", 45000, OUI],
      ["Fatou Sall", "Thiès", ["Mangue", "Mango"], 30000, NON],
      ["Awa Diop", "Dakar", ["Mangue", "Mango"], 52000, OUI],
      ["Mariama Ba", "Saint-Louis", "Bissap", 18000, OUI],
      ["Fatou Sall", "Thiès", "Bissap", 27000, OUI],
      ["Mariama Ba", "Saint-Louis", ["Mangue", "Mango"], 61000, NON],
      ["Awa Diop", "Dakar", "Bissap", 39000, NON],
      ["Khady Ndiaye", "Dakar", ["Mangue", "Mango"], 24000, OUI],
    ],
    unit: "FCFA",
    challenges: [
      {
        task: ["Quel est le total des ventes payées dans la région de Dakar ?", "What's the total of paid sales in the Dakar region?"],
        hint: ["Deux conditions à la fois (la région, et payé) : c'est un travail pour SOMME.SI.ENS. La plage à additionner vient en premier.", "Two conditions at once (the region, and paid): that's a job for SUMIFS. The range to add up comes first."],
        solution: ["=SOMME.SI.ENS(D2:D9;B2:B9;\"Dakar\";E2:E9;\"Oui\")", "=SUMIFS(D2:D9,B2:B9,\"Dakar\",E2:E9,\"Yes\")"],
        mustUse: "SUMIFS",
        probes: [{ E8: OUI }, { B4: "Thiès" }],
      },
      {
        task: ["Combien de ventes de mangue restent impayées ?", "How many mango sales are still unpaid?"],
        hint: ["On compte des lignes qui remplissent deux conditions : NB.SI.ENS, avec une paire plage + critère par condition.", "You're counting rows that meet two conditions: COUNTIFS, with one range + criterion pair per condition."],
        solution: ["=NB.SI.ENS(C2:C9;\"Mangue\";E2:E9;\"Non\")", "=COUNTIFS(C2:C9,\"Mango\",E2:E9,\"No\")"],
        mustUse: "COUNTIFS",
        probes: [{ E4: NON }, { C3: "Bissap" }],
      },
      {
        task: ["Awa Diop visait 120 000 FCFA de ventes. Affichez « Objectif atteint » si son total (payé ou non) y arrive, sinon « À encourager ».", "Awa Diop was aiming for 120,000 CFA in sales. Show \"Target met\" if her total (paid or not) gets there, otherwise \"Keep going\"."],
        hint: ["D'abord son total avec SOMME.SI(A2:A9;\"Awa Diop\";D2:D9), puis comparez-le à 120000 dans un SI. « Y arrive » veut dire « au moins » : >=.", "First her total with SUMIF(A2:A9,\"Awa Diop\",D2:D9), then compare it to 120000 inside an IF. \"Gets there\" means \"at least\": >=."],
        solution: ["=SI(SOMME.SI(A2:A9;\"Awa Diop\";D2:D9)>=120000;\"Objectif atteint\";\"À encourager\")", "=IF(SUMIF(A2:A9,\"Awa Diop\",D2:D9)>=120000,\"Target met\",\"Keep going\")"],
        mustUse: ["IF", "SUMIF"],
        probes: [{ D2: 20000 }, { D2: 29000 }],
      },
      {
        task: ["Quel est le montant moyen d'une vente payée ?", "What's the average amount of a paid sale?"],
        hint: ["MOYENNE.SI fait la moyenne des montants dont la colonne « Payé » vaut « Oui ».", "AVERAGEIF averages the amounts whose \"Paid\" column is \"Yes\"."],
        solution: ["=MOYENNE.SI(E2:E9;\"Oui\";D2:D9)", "=AVERAGEIF(E2:E9,\"Yes\",D2:D9)"],
        mustUse: "AVERAGEIF",
        bonus: true,
        probes: [{ E3: OUI }],
      },
    ],
  },

  texte: {
    title: ["Les inscriptions copiées d'un formulaire", "Sign-ups copied from a form"],
    story: [
      "Les inscriptions à une formation arrivent d'un formulaire en ligne : noms mal tapés, codes à découper, numéros pleins d'espaces. Avant de s'en servir, il faut tout remettre d'aplomb.",
      "Sign-ups for a training course come from an online form: badly typed names, codes to split, numbers full of spaces. Before using them, everything has to be put straight.",
    ],
    result: "E2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Nom saisi", "Name as typed"], ["Code d'inscription", "Sign-up code"], ["Téléphone", "Phone"]],
      ["  aminata   DIOP", "DKR-2026-0142", "77 123 45 67"],
      ["moussa ndiaye ", "SL-2025-0007", "76 555 12 34"],
      ["IBRAHIMA  sow", "ZIG-2026-0031", "70 908 76 54"],
    ],
    challenges: [
      {
        task: ["Remettez au propre le nom en A2 : sans espaces en trop, avec une majuscule au début de chaque mot.", "Tidy up the name in A2: no extra spaces, with a capital at the start of each word."],
        hint: ["Deux outils l'un dans l'autre : SUPPRESPACE retire les espaces, NOMPROPRE remet les majuscules. NOMPROPRE(SUPPRESPACE(A2)).", "Two tools, one inside the other: TRIM removes the spaces, PROPER fixes the capitals. PROPER(TRIM(A2))."],
        solution: ["=NOMPROPRE(SUPPRESPACE(A2))", "=PROPER(TRIM(A2))"],
        mustUse: ["PROPER", "TRIM"],
        probes: [{ A2: "  moussa   NDIAYE " }],
      },
      {
        task: ["Sortez l'année du code d'inscription B2 (les 4 chiffres après le premier tiret), comme un vrai nombre.", "Pull the year out of the sign-up code in B2 (the 4 digits after the first dash), as a real number."],
        hint: ["Le préfixe n'a pas toujours 3 lettres : trouvez le tiret avec TROUVE, prenez 4 caractères juste après avec STXT, puis CNUM en fait un nombre.", "The prefix doesn't always have 3 letters: find the dash with FIND, take 4 characters right after it with MID, then VALUE turns it into a number."],
        solution: ["=CNUM(STXT(B2;TROUVE(\"-\";B2)+1;4))", "=VALUE(MID(B2,FIND(\"-\",B2)+1,4))"],
        mustUse: "MID",
        probes: [{ B2: "SL-2025-0007" }],
      },
      {
        task: ["Écrivez le numéro de téléphone C2 sans aucun espace, pour l'envoi des SMS.", "Write the phone number in C2 without any spaces, for sending text messages."],
        hint: ["SUBSTITUE remplace chaque espace par rien : SUBSTITUE(C2;\" \";\"\").", "SUBSTITUTE replaces every space with nothing: SUBSTITUTE(C2,\" \",\"\")."],
        solution: ["=SUBSTITUE(C2;\" \";\"\")", "=SUBSTITUTE(C2,\" \",\"\")"],
        mustUse: "SUBSTITUTE",
        probes: [{ C2: "76 555 12 34" }],
      },
      {
        task: ["Pour le badge, il ne faut que le prénom de A2, propre.", "The badge only needs the first name from A2, tidied up."],
        hint: ["Nettoyez d'abord avec SUPPRESPACE, puis prenez avec GAUCHE ce qui précède le premier espace (TROUVE), et passez le tout dans NOMPROPRE.", "Clean first with TRIM, then use LEFT to take what comes before the first space (FIND), and run the lot through PROPER."],
        solution: ["=NOMPROPRE(GAUCHE(SUPPRESPACE(A2);TROUVE(\" \";SUPPRESPACE(A2))-1))", "=PROPER(LEFT(TRIM(A2),FIND(\" \",TRIM(A2))-1))"],
        mustUse: ["LEFT", "TRIM"],
        bonus: true,
        probes: [{ A2: "IBRAHIMA  sow" }],
      },
    ],
  },

  recherches: {
    title: ["Le comptoir de la papeterie", "The stationery shop counter"],
    story: [
      "Au comptoir d'une papeterie, on cherche sans arrêt des articles dans le catalogue : par leur code, par leur nom, ou le mieux fourni en stock. Préparez les formules du vendeur.",
      "At a stationery shop counter, people look up items in the catalogue all day: by code, by name, or the best-stocked one. Set up the shop assistant's formulas.",
    ],
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Code", "Code"], ["Article", "Item"], ["Prix", "Price"], ["Stock", "Stock"], null, ["Recherche", "Search"]],
      ["P-101", ["Cahier", "Notebook"], 350, 120, ["Code :", "Code:"], "P-104"],
      ["P-102", ["Stylo bleu", "Blue pen"], 100, 300, ["Article :", "Item:"], ["Règle", "Ruler"]],
      ["P-103", ["Classeur", "Binder"], 1500, 45],
      ["P-104", ["Calculatrice", "Calculator"], 6500, 12],
      ["P-105", ["Règle", "Ruler"], 250, 80],
      ["P-106", ["Agrafeuse", "Stapler"], 2800, 20],
    ],
    unit: "FCFA",
    challenges: [
      {
        task: ["Quel est le prix de l'article dont le code est en F2 ?", "What's the price of the item whose code is in F2?"],
        hint: ["RECHERCHEX(F2;A2:A7;C2:C7) cherche le code et renvoie le prix. RECHERCHEV(F2;A2:D7;3;FAUX) marche aussi.", "XLOOKUP(F2,A2:A7,C2:C7) finds the code and returns the price. VLOOKUP(F2,A2:D7,3,FALSE) works too."],
        solution: ["=RECHERCHEX(F2;A2:A7;C2:C7)", "=XLOOKUP(F2,A2:A7,C2:C7)"],
        probes: [{ F2: "P-102" }, { F2: "P-106" }],
      },
      {
        task: ["Quel est le code de l'article dont le nom est en F3 ?", "What's the code of the item whose name is in F3?"],
        hint: ["Le code est à gauche du nom : RECHERCHEV ne sait pas faire. RECHERCHEX(F3;B2:B7;A2:A7), ou INDEX(A2:A7;EQUIV(F3;B2:B7;0)).", "The code is to the left of the name: VLOOKUP can't do it. XLOOKUP(F3,B2:B7,A2:A7), or INDEX(A2:A7,MATCH(F3,B2:B7,0))."],
        solution: ["=INDEX(A2:A7;EQUIV(F3;B2:B7;0))", "=INDEX(A2:A7,MATCH(F3,B2:B7,0))"],
        probes: [{ F3: ["Classeur", "Binder"] }],
      },
      {
        task: ["Quel article a le plus gros stock ? Affichez son nom.", "Which item has the biggest stock? Show its name."],
        hint: ["MAX(D2:D7) donne le plus gros stock, EQUIV trouve sa ligne, INDEX renvoie le nom de cette ligne.", "MAX(D2:D7) gives the biggest stock, MATCH finds its row, INDEX returns the name on that row."],
        solution: ["=INDEX(B2:B7;EQUIV(MAX(D2:D7);D2:D7;0))", "=INDEX(B2:B7,MATCH(MAX(D2:D7),D2:D7,0))"],
        mustUse: ["INDEX", "MATCH"],
        probes: [{ D4: 999 }],
      },
      {
        task: ["Quelle est la valeur du stock de l'article F2 (prix × stock) ?", "What's the stock value of item F2 (price × stock)?"],
        hint: ["Deux recherches sur le même code, multipliées : l'une renvoie le prix, l'autre le stock.", "Two lookups on the same code, multiplied: one returns the price, the other the stock."],
        solution: ["=RECHERCHEX(F2;A2:A7;C2:C7)*RECHERCHEX(F2;A2:A7;D2:D7)", "=XLOOKUP(F2,A2:A7,C2:C7)*XLOOKUP(F2,A2:A7,D2:D7)"],
        bonus: true,
        probes: [{ F2: "P-101" }],
      },
    ],
  },

  erreurs: {
    title: ["Le tableau de bord qui fait des erreurs", "The dashboard that throws errors"],
    story: [
      "Le tableau de suivi des agents de terrain est plein de trous : un objectif pas encore fixé, un résultat « en attente », des noms cherchés qui n'existent pas. Rendez-le propre sans cacher les vrais problèmes.",
      "The field agents' tracking sheet is full of gaps: a target not set yet, a result \"pending\", names searched for that don't exist. Make it clean without hiding the real problems.",
    ],
    result: "G2",
    resultLabel: ["Résultat", "Result"],
    rows: [
      [["Agent", "Agent"], ["Objectif", "Target"], ["Réalisé", "Achieved"], null, ["Agent cherché", "Agent searched"]],
      ["Awa", 100, 120, null, "Cheikh"],
      ["Moussa", null, 80],
      ["Fatou", 90, ["en attente", "pending"]],
      ["Cheikh", 110, 95],
    ],
    challenges: [
      {
        task: ["Calculez le taux de réalisation de Moussa (C3/B3). Son objectif n'est pas encore fixé : affichez alors « Pas d'objectif ».", "Work out Moussa's achievement rate (C3/B3). His target isn't set yet: show \"No target\" instead."],
        hint: ["C3/B3 divise par une cellule vide : #DIV/0!. SIERREUR(C3/B3;\"Pas d'objectif\") remplace l'erreur.", "C3/B3 divides by an empty cell: #DIV/0!. IFERROR(C3/B3,\"No target\") replaces the error."],
        solution: ["=SIERREUR(C3/B3;\"Pas d'objectif\")", "=IFERROR(C3/B3,\"No target\")"],
        mustUse: "IFERROR",
        probes: [{ B3: 100 }],
      },
      {
        task: ["Affichez le réalisé de l'agent cherché en E2, ou « Inconnu » s'il n'est pas dans la liste.", "Show the achieved figure of the agent searched in E2, or \"Unknown\" if they're not in the list."],
        hint: ["Une recherche qui peut renvoyer #N/A : entourez-la de SI.NON.DISP, qui ne remplace que cette erreur-là.", "A lookup that may return #N/A: wrap it in IFNA, which only replaces that one error."],
        solution: ["=SI.NON.DISP(RECHERCHEV(E2;A2:C5;3;FAUX);\"Inconnu\")", "=IFNA(VLOOKUP(E2,A2:C5,3,FALSE),\"Unknown\")"],
        mustUse: "IFNA",
        probes: [{ E2: "Binta" }, { E2: "Awa" }],
      },
      {
        task: ["Calculez le taux de Fatou (C4/B4), mais seulement si son réalisé est un nombre. Sinon, affichez « À saisir ».", "Work out Fatou's rate (C4/B4), but only if her achieved figure is a number. Otherwise, show \"To enter\"."],
        hint: ["Vérifiez avant de calculer : SI(ESTNUM(C4);C4/B4;\"À saisir\"). SIERREUR cacherait aussi une autre erreur, comme un objectif effacé.", "Check before calculating: IF(ISNUMBER(C4),C4/B4,\"To enter\"). IFERROR would also hide another error, such as a deleted target."],
        solution: ["=SI(ESTNUM(C4);C4/B4;\"À saisir\")", "=IF(ISNUMBER(C4),C4/B4,\"To enter\")"],
        mustUse: "ISNUMBER",
        probes: [{ C4: 81 }, { C4: 81, B4: null }],
      },
    ],
  },

  dates: {
    title: ["Le suivi du personnel", "The staff records"],
    story: [
      "Le service du personnel tient un petit tableau des embauches. Il lui faut l'ancienneté de chacun, la date de la première paie d'un nouveau venu, et ses jours travaillés d'ici là.",
      "The HR office keeps a small sheet of new hires. It needs everyone's length of service, a newcomer's first payday, and the days they'll have worked by then.",
    ],
    result: "D2",
    resultLabel: ["Résultat", "Result"],
    dates: "BCF",
    rows: [
      [["Employé", "Employee"], ["Né(e) le", "Born on"], ["Embauché(e) le", "Hired on"], null, null, ["Jours fériés", "Holidays"]],
      ["Aminata Diop", "1990-05-14", "2019-03-15", null, null, "2026-12-25"],
      ["Moussa Ndiaye", "1995-08-02", "2026-12-14", null, null, "2027-01-01"],
      ["Awa Fall", "1998-01-08", "2023-06-01"],
    ],
    challenges: [
      {
        task: ["Combien d'années complètes d'ancienneté Aminata aura-t-elle au 31/12/2026 ?", "How many full years of service will Aminata have on 12/31/2026?"],
        hint: ["DATEDIF de l'embauche (C2) jusqu'au 31/12/2026, que DATE fabrique : DATEDIF(C2;DATE(2026;12;31);\"Y\").", "DATEDIF from hiring (C2) to 12/31/2026, which DATE builds: DATEDIF(C2,DATE(2026,12,31),\"Y\")."],
        solution: ["=DATEDIF(C2;DATE(2026;12;31);\"Y\")", "=DATEDIF(C2,DATE(2026,12,31),\"Y\")"],
        mustUse: ["DATEDIF", "DATE"],
        probes: [{ C2: "2020-01-01" }, { C2: "2020-12-31" }],
      },
      {
        task: ["La paie tombe le dernier jour du mois. Quand Moussa (ligne 3) touchera-t-il sa première paie ?", "Pay day is the last day of the month. When will Moussa (row 3) get his first pay?"],
        hint: ["Le dernier jour du mois de son embauche : FIN.MOIS(C3;0).", "The last day of the month he was hired in: EOMONTH(C3,0)."],
        solution: ["=FIN.MOIS(C3;0)", "=EOMONTH(C3,0)"],
        mustUse: "EOMONTH",
        date: true,
        probes: [{ C3: "2027-02-03" }],
      },
      {
        task: ["Combien de jours ouvrés Moussa aura-t-il travaillés de son embauche jusqu'à cette première paie, jours fériés de F2:F3 exclus ?", "How many working days will Moussa have worked from being hired up to that first pay day, leaving out the holidays in F2:F3?"],
        hint: ["Les deux fonctions s'emboîtent : NB.JOURS.OUVRES(C3;FIN.MOIS(C3;0);F2:F3).", "The two functions fit together: NETWORKDAYS(C3,EOMONTH(C3,0),F2:F3)."],
        solution: ["=NB.JOURS.OUVRES(C3;FIN.MOIS(C3;0);F2:F3)", "=NETWORKDAYS(C3,EOMONTH(C3,0),F2:F3)"],
        mustUse: ["NETWORKDAYS", "EOMONTH"],
        probes: [{ C3: "2026-12-21" }],
      },
      {
        task: ["Quel âge avait Aminata le jour de son embauche ?", "How old was Aminata on the day she was hired?"],
        hint: ["DATEDIF entre sa naissance (B2) et son embauche (C2), en années.", "DATEDIF between her birth (B2) and her hiring (C2), in years."],
        solution: ["=DATEDIF(B2;C2;\"Y\")", "=DATEDIF(B2,C2,\"Y\")"],
        mustUse: "DATEDIF",
        bonus: true,
        probes: [{ B2: "1990-03-16" }],
      },
    ],
  },
};

/** Les défis finaux par clé de progression ("final:conditions"). */
export const FINAL_DEFS: Record<string, FinalChallenge> = Object.fromEntries(
  Object.entries(FINALS).map(([id, f]) => [finalKey(id), f]));
