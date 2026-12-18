/* Généré depuis l'ancien site statique, puis maintenu à la main. */
import type { Bi, CatKey, FnArg } from "./types";

/* Ordre de popularité (le reste suit l'ordre de FUNCTIONS_RAW). */
export const POPULAR: string[] = [
  "SUM",
  "IF",
  "XLOOKUP",
  "COUNTIF",
  "CONCAT",
  "TODAY",
  "SUMIF",
  "VLOOKUP",
  "INDEX",
  "MATCH",
  "AVERAGE",
  "IFERROR",
  "TEXTJOIN",
  "SUMIFS",
  "COUNTIFS",
  "MAX",
  "MIN",
  "ROUND",
  "LEFT",
  "MID",
  "DATE",
  "NOW",
  "EOMONTH",
  "NETWORKDAYS",
  "UNIQUE",
  "FILTER",
  "SORT",
  "XMATCH",
  "AND",
  "OR",
  "LEN",
  "TRIM",
  "SUBSTITUTE",
  "UPPER",
  "PMT",
  "NPV",
  "PV",
  "FV",
  "IRR",
  "OFFSET",
  "INDIRECT",
  "LET",
  "LAMBDA",
  "SEQUENCE",
  "TEXTSPLIT",
  "MEDIAN",
  "CORREL",
  "STDEV.S",
  "WORKDAY",
  "TEXT",
  "DATEVALUE"
];

/* Fonctions sans argument. */
export const NO_ARG = new Set<string>(["PI", "RAND", "TODAY", "NOW", "TRUE", "FALSE", "NA"]);

/* Exemples d'appel pour les fonctions sans fiche rédigée (syntaxe FR, noms EN). */
export const SPEC: Record<string, string> = {
  RIGHT: "=RIGHT(A2;3)",
  LEN: "=LEN(A2)",
  UPPER: "=UPPER(A2)",
  LOWER: "=LOWER(A2)",
  TRIM: "=TRIM(A2)",
  SUBSTITUTE: "=SUBSTITUTE(A2;\"Paris\";\"Lyon\")",
  FIND: "=FIND(\" \";A2)",
  SEARCH: "=SEARCH(\"paris\";A2)",
  EXACT: "=EXACT(A2;B2)",
  REPLACE: "=REPLACE(A2;1;3;\"Mme\")",
  TEXT: "=TEXT(A2;\"0.00\")",
  CHAR: "=CHAR(65)",
  CODE: "=CODE(A2)",
  REPT: "=REPT(\"x\";5)",
  VALUE: "=VALUE(A2)",
  CONCATENATE: "=CONCATENATE(A2;\" \";B2)",
  DAY: "=DAY(A2)",
  MONTH: "=MONTH(A2)",
  YEAR: "=YEAR(A2)",
  HOUR: "=HOUR(A2)",
  MINUTE: "=MINUTE(A2)",
  SECOND: "=SECOND(A2)",
  WEEKDAY: "=WEEKDAY(A2)",
  WEEKNUM: "=WEEKNUM(A2)",
  EDATE: "=EDATE(A2;1)",
  WORKDAY: "=WORKDAY(A2;5)",
  DAYS: "=DAYS(B2;A2)",
  DATEVALUE: "=DATEVALUE(A2)",
  TIME: "=TIME(14;30;0)",
  ABS: "=ABS(A2)",
  INT: "=INT(A2)",
  MOD: "=MOD(A2;3)",
  POWER: "=POWER(A2;2)",
  SQRT: "=SQRT(A2)",
  EXP: "=EXP(A2)",
  LN: "=LN(A2)",
  LOG10: "=LOG10(A2)",
  LOG: "=LOG(A2;10)",
  PRODUCT: "=PRODUCT(A2:A10)",
  QUOTIENT: "=QUOTIENT(A2;3)",
  ROUNDUP: "=ROUNDUP(A2;2)",
  ROUNDDOWN: "=ROUNDDOWN(A2;2)",
  RANDBETWEEN: "=RANDBETWEEN(1;100)",
  EVEN: "=EVEN(A2)",
  ODD: "=ODD(A2)",
  TRUNC: "=TRUNC(A2;1)",
  FACT: "=FACT(A2)",
  LARGE: "=LARGE(A2:A10;2)",
  SMALL: "=SMALL(A2:A10;2)",
  "RANK.EQ": "=RANK.EQ(A2;A2:A10)",
  "MODE.SNGL": "=MODE.SNGL(A2:A10)",
  COUNT: "=COUNT(A2:A10)",
  COUNTA: "=COUNTA(A2:A10)",
  COUNTBLANK: "=COUNTBLANK(A2:A10)",
  AVERAGEIF: "=AVERAGEIF(A2:A10;\">50\")",
  FV: "=FV(0.05/12;60;0;-10000)",
  PV: "=PV(0.05/12;60;-200)",
  RATE: "=RATE(60;-200;10000)",
  NPER: "=NPER(0.05/12;-200;10000)",
  IRR: "=IRR(B2:B6)",
  XIRR: "=XIRR(B2:B6;A2:A6)",
  AND: "=AND(A2>0;B2>0)",
  OR: "=OR(A2>10;B2>10)",
  NOT: "=NOT(A2>10)",
  ISBLANK: "=ISBLANK(A2)",
  ISNUMBER: "=ISNUMBER(A2)",
  ISTEXT: "=ISTEXT(A2)",
  ISERROR: "=ISERROR(A2)",
  ROW: "=ROW(A1)",
  COLUMN: "=COLUMN(B1)",
  HYPERLINK: "=HYPERLINK(\"https://www.example.com\";\"Example\")",
  CHOOSE: "=CHOOSE(A2;\"janv.\";\"févr.\";\"mars\")",
  TRANSPOSE: "=TRANSPOSE(A2:A5)",
  CONVERT: "=CONVERT(100;\"km\";\"mi\")",
  HEX2DEC: "=HEX2DEC(\"FF\")",
  LOOKUP: "=LOOKUP(A2;A2:A10;B2:B10)",
  AREAS: "=AREAS(A1:B10)",
  ADDRESS: "=ADDRESS(2;3)",
  ROWS: "=ROWS(A2:B10)",
  COLUMNS: "=COLUMNS(A2:B10)"
};

/* Contenu générique par catégorie, pour les fonctions sans fiche rédigée. */
export const GENERIC_ARGS: Record<CatKey, FnArg[]> = {
  maths: [
    {
      name: ["nombre / plage", "number / range"],
      role: ["Valeur ou plage de départ du calcul.", "Starting value or range for the calculation."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Arguments propres à la fonction (puissance, base, multiple…).", "Function-specific arguments (power, base, multiple…)."]
    }
  ],
  logique: [
    {
      name: ["condition1", "condition1"],
      role: ["Première condition à tester.", "First condition to test."],
      required: true
    },
    {
      name: ["condition2…", "condition2…"],
      role: ["Conditions supplémentaires selon la fonction.", "Additional conditions depending on the function."]
    }
  ],
  recherche: [
    {
      name: ["valeur_cherchée", "lookup_value"],
      role: ["Valeur à rechercher.", "Value to look up."],
      required: true
    },
    {
      name: ["plage / tableau", "range / array"],
      role: ["Plage de recherche ou tableau complet.", "Search range or full table."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Options propres à la fonction.", "Function-specific options."]
    }
  ],
  texte: [
    {
      name: ["texte", "text"],
      role: ["Chaîne de caractères à traiter.", "Text string to process."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Position, longueur ou séparateur selon la fonction.", "Position, length or separator depending on the function."]
    }
  ],
  dates: [
    {
      name: ["date", "date"],
      role: ["Date de départ (numéro de série Excel).", "Start date (Excel serial number)."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Décalage, format ou borne selon la fonction.", "Offset, format or bound depending on the function."]
    }
  ],
  stats: [
    {
      name: ["nombre1 / plage1", "number1 / range1"],
      role: ["Première série statistique.", "First statistical series."],
      required: true
    },
    {
      name: ["nombre2 / plage2…", "number2 / range2…"],
      role: ["Séries ou paramètres supplémentaires.", "Additional series or parameters."]
    }
  ],
  finance: [
    {
      name: ["taux", "rate"],
      role: ["Taux périodique (ex. annuel/12 en mensuel).", "Periodic rate (e.g. annual/12 monthly)."],
      required: true
    },
    {
      name: ["npm / va…", "nper / pv…"],
      role: ["Durée, valeur actuelle, valeur future selon la fonction.", "Term, present value, future value depending on the function."]
    }
  ],
  info: [
    {
      name: ["valeur", "value"],
      role: ["Valeur ou référence à examiner.", "Value or reference to examine."],
      required: true
    }
  ],
  ingenierie: [
    {
      name: ["valeur", "value"],
      role: ["Nombre (ou complexe binaire) à convertir / calculer.", "Number (or binary complex) to convert / compute."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Précision ou format selon la fonction.", "Precision or format depending on the function."]
    }
  ],
  cube: [
    {
      name: ["connexion", "connection"],
      role: ["Nom de la connexion au cube OLAP.", "OLAP cube connection name."],
      required: true
    },
    {
      name: ["membre / ensemble", "member / set"],
      role: ["Dimension, membre ou ensemble MDX.", "MDX dimension, member or set."],
      required: true
    }
  ],
  web: [
    {
      name: ["source", "source"],
      role: ["URL, texte ou tableau source.", "URL, text or source table."],
      required: true
    },
    {
      name: ["paramètres…", "parameters…"],
      role: ["Arguments propres à la fonction.", "Function-specific arguments."]
    }
  ],
  heritage: [
    {
      name: ["paramètres…", "parameters…"],
      role: ["Arguments de la fonction héritée.", "Legacy function arguments."],
      required: true
    }
  ]
};

export const GENERIC_TIPS: Record<CatKey, Bi[]> = {
  maths: [
    ["Vérifiez les unités : degrés vs radians changent tout en trigonométrie.", "Check units: degrees vs radians changes everything in trigonometry."],
    ["Enchaînez ARRONDI seulement au moment de présenter, jamais avant un calcul intermédiaire.", "Only ROUND for display, never before intermediate calculations."]
  ],
  logique: [
    ["Préférez SI.ERREUR en parachute plutôt qu'une forêt de SI.", "Wrap with IFERROR instead of a forest of IFs."],
    ["Testez les cas limites (vide, zéro) dès la conception.", "Test edge cases (empty, zero) from the start."]
  ],
  recherche: [
    ["Ajoutez un texte de repli plutôt que de laisser #N/A s'afficher.", "Provide a fallback text instead of showing #N/A."],
    ["RECHERCHEX (exact) remplace RECHERCHEV + EQUIV dans les classeurs récents.", "XLOOKUP (exact) replaces VLOOKUP + MATCH in recent workbooks."]
  ],
  texte: [
    ["Les textes importés cachent souvent des espaces : SUPPRESPACE + EPURAGE nettoient.", "Imported texts often hide spaces: TRIM + CLEAN clean them."],
    ["NBCAR(A2) est votre meilleur allié pour découper proprement.", "LEN(A2) is your best ally for clean splitting."]
  ],
  dates: [
    ["Les dates Excel sont des nombres déguisés : formatez-les, ne les tapez pas en texte.", "Excel dates are disguised numbers: format them, don't type them as text."],
    ["AUJOURDHUI() bouge à chaque recalcul — utile en tableau de bord, piège en historique.", "TODAY() moves at each recalculation — great on dashboards, a trap in history."]
  ],
  stats: [
    ["Ouvrez un œil critique : moyenne et écart-type mentent sur les séries asymétriques.", "Keep a critical eye: mean and stdev lie on skewed series."],
    ["Vérifiez le nombre de points avant d'interpréter une corrélation.", "Check the sample size before interpreting a correlation."]
  ],
  finance: [
    ["Le signe compte : emprunt en positif, remboursements en négatif.", "Signs matter: loan positive, repayments negative."],
    ["Taux annuel ÷ 12 pour du mensuel : l'erreur classique.", "Annual rate ÷ 12 for monthly: the classic mistake."]
  ],
  info: [
    ["Ces tests sont parfaits dans FILTRE pour nettoyer en amont.", "These tests are perfect inside FILTER for upstream cleaning."],
    ["Combinez ESTNUM + VALEUR pour sécuriser les imports texte.", "Combine ISNUMBER + VALUE to secure text imports."]
  ],
  ingenierie: [
    ["Ces fonctions servent surtout en calcul scientifique et conversion.", "These functions mostly serve scientific computing and conversion."],
    ["Vérifiez les bornes (2^48) avant de convertir de grands nombres.", "Check the bounds (2^48) before converting large numbers."]
  ],
  cube: [
    ["Ces fonctions lisent des cubes OLAP (anciens classeurs d'entreprise).", "These functions read OLAP cubes (legacy enterprise workbooks)."],
    ["Sans connexion au cube, elles renvoient #GET.DATA.", "Without a cube connection, they return #GET.DATA."]
  ],
  web: [
    ["Vérifiez votre connexion : ces fonctions appellent le réseau.", "Check your connection: these functions call the network."],
    ["Microsoft 365 récent requis pour la plupart.", "A recent Microsoft 365 is required for most of these."]
  ],
  heritage: [
    ["Conservées pour compatibilité : préférez leurs équivalents modernes.", "Kept for compatibility: prefer their modern equivalents."],
    ["Elles ouvrent d'anciens classeurs sans les casser.", "They open old workbooks without breaking them."]
  ]
};

export const GENERIC_PITFALL: Record<CatKey, Bi> = {
  maths: ["Confondre degrés et radians.", "Mixing up degrees and radians."],
  logique: ["Des conditions trop imbriquées deviennent illisibles : LET ou SI.CONDITIONS aident.", "Over-nested conditions become unreadable: LET or IFS help."],
  recherche: ["Des plages de tailles différentes renvoient #VALEUR!.", "Mismatched range sizes return #VALUE!."],
  texte: ["Les espaces invisibles cassent les comparaisons exactes.", "Invisible spaces break exact comparisons."],
  dates: ["Des dates tapées en texte ne calculent pas : convertissez-les.", "Dates typed as text don't compute: convert them."],
  stats: ["Un échantillon contre une population change le résultat.", "Sample vs population changes the result."],
  finance: ["Oublier /12 sur le taux mensuel fausse tout.", "Forgetting /12 on the monthly rate ruins everything."],
  info: ["ESTVIDE est vrai sur une cellule contenant \"\" issue d'une formule ? Non : elle n'est pas vide pour ESTVIDE.", "ISBLANK on a \"\" from a formula? No: ISBLANK says not blank."],
  ingenierie: ["Les bases binaire/octal/hexadécimal ont des bornes strictes.", "Binary/octal/hex bases have strict bounds."],
  cube: ["Sans cube OLAP accessible, la fiche ne sert qu'à comprendre l'ancien.", "Without an accessible OLAP cube, this sheet only explains the legacy."],
  web: ["Sans Microsoft 365 ou connexion, la fonction échoue silencieusement ou en #CALC!.", "Without Microsoft 365 or a connection, the function fails quietly or with #CALC!."],
  heritage: ["Ne créez pas de nouveaux classeurs avec : préférez l'équivalent moderne.", "Don't build new workbooks with it: prefer the modern equivalent."]
};
