/* Les 540 fonctions, une par ligne : catégorie|NOM_FR|EN_NAME|niveau(1-3)|description FR|description EN.
   Le nom anglais est l'identifiant unique (URL, favoris, fiches, parcours, bacs à sable). */
export const FUNCTIONS_RAW = `maths|ABS|ABS|1|Valeur absolue d'un nombre.|Absolute value of a number.
maths|ACOS|ACOS|3|Arc cosinus d'un nombre (radians).|Arc cosine of a number (radians).
maths|ACOSH|ACOSH|3|Cosinus hyperbolique inverse.|Inverse hyperbolic cosine.
maths|CHIFFRE.ARABE|ARABIC|3|Convertit un nombre romain en chiffre arabe.|Converts a Roman numeral to Arabic.
maths|ASIN|ASIN|3|Arc sinus d'un nombre (radians).|Arc sine of a number (radians).
maths|ASINH|ASINH|3|Sinus hyperbolique inverse.|Inverse hyperbolic sine.
maths|ATAN|ATAN|3|Arc tangente d'un nombre.|Arc tangent of a number.
maths|ATAN2|ATAN2|2|Arc tangente des coordonnées x et y.|Arc tangent from x and y coordinates.
maths|ATANH|ATANH|3|Tangente hyperbolique inverse.|Inverse hyperbolic tangent.
maths|BASE|BASE|2|Convertit un nombre dans une autre base.|Converts a number to another base.
maths|PLAFOND.MATH|CEILING.MATH|2|Arrondit au multiple supérieur le plus proche.|Rounds up to the nearest multiple.
maths|PLAFOND|CEILING|2|Arrondit au plafond (variante héritée).|Rounds up (legacy variant).
maths|COMBIN|COMBIN|2|Combinaisons : façons de choisir k éléments.|Combinations: ways to pick k items.
maths|COMBINA|COMBINA|2|Combinaisons avec répétition.|Combinations with repetition.
maths|COS|COS|2|Cosinus d'un angle (radians).|Cosine of an angle (radians).
maths|COSH|COSH|3|Cosinus hyperbolique.|Hyperbolic cosine.
maths|DEGRES|DEGREES|2|Convertit des radians en degrés.|Converts radians to degrees.
maths|PAIR|EVEN|1|Arrondit au nombre pair le plus proche.|Rounds to the nearest even number.
maths|EXP|EXP|2|Exponentielle de e^x.|Exponential e^x.
maths|FACT|FACT|2|Factorielle d'un nombre.|Factorial of a number.
maths|FACTDOUBLE|FACTDOUBLE|3|Double factorielle.|Double factorial.
maths|PLANCHER.MATH|FLOOR.MATH|2|Arrondit au multiple inférieur le plus proche.|Rounds down to the nearest multiple.
maths|PLANCHER|FLOOR|2|Arrondit au plancher (variante héritée).|Rounds down (legacy variant).
maths|PGCD|GCD|2|Plus grand commun diviseur.|Greatest common divisor.
maths|ENT|INT|1|Partie entière d'un nombre.|Integer part of a number.
maths|PPCM|LCM|2|Plus petit commun multiple.|Least common multiple.
maths|LN|LN|2|Logarithme népérien.|Natural logarithm.
maths|LOG|LOG|2|Logarithme en base donnée.|Logarithm in a given base.
maths|LOG10|LOG10|2|Logarithme décimal.|Base-10 logarithm.
maths|DETERMAT|MDETERM|3|Déterminant d'une matrice.|Determinant of a matrix.
maths|INVERSEMAT|MINVERSE|3|Matrice inverse.|Inverse matrix.
maths|PRODUITMAT|MMULT|3|Produit de deux matrices.|Product of two matrices.
maths|MOD|MOD|1|Reste de la division euclidienne.|Remainder of Euclidean division.
maths|ARRONDI.AU.MULTIPLE|MROUND|2|Arrondit au multiple précisé.|Rounds to a specified multiple.
maths|MULTINOMIALE|MULTINOMIAL|3|Factorielle multinomiale.|Multinomial factorial.
maths|MATRICE.UNITAIRE|MUNIT|3|Matrice identité de taille n.|Identity matrix of size n.
maths|IMPAIR|ODD|1|Arrondit au nombre impair le plus proche.|Rounds to the nearest odd number.
maths|PI|PI|1|Constante pi (3,14159…).|The constant pi (3.14159…).
maths|PUISSANCE|POWER|1|Élève un nombre à une puissance.|Raises a number to a power.
maths|PRODUIT|PRODUCT|1|Multiplie toutes les valeurs d'une plage.|Multiplies all values in a range.
maths|QUOTIENT|QUOTIENT|2|Partie entière d'une division.|Integer part of a division.
maths|RADIANS|RADIANS|2|Convertit des degrés en radians.|Converts degrees to radians.
maths|ALEA|RAND|1|Nombre aléatoire entre 0 et 1.|Random number between 0 and 1.
maths|TABLEAU.ALEAT|RANDARRAY|2|Tableau de nombres aléatoires.|Array of random numbers.
maths|ALEA.ENTRE.BORNES|RANDBETWEEN|1|Entier aléatoire entre deux bornes.|Random integer between bounds.
maths|ROMAIN|ROMAN|3|Convertit un chiffre arabe en romain.|Converts Arabic to Roman numerals.
maths|ARRONDI|ROUND|1|Arrondit au nombre de décimales voulu.|Rounds to the wanted decimals.
maths|ARRONDI.INF|ROUNDDOWN|1|Tronque vers zéro au nombre de décimales.|Truncates toward zero at the decimals.
maths|ARRONDI.SUP|ROUNDUP|1|Arrondit en s'éloignant de zéro.|Rounds away from zero.
maths|SEC|SEC|3|Sécante d'un angle.|Secant of an angle.
maths|SECH|SECH|3|Sécante hyperbolique.|Hyperbolic secant.
maths|SOMME.SERIES|SERIESSUM|3|Sommes de séries puissance.|Power series sums.
maths|SEQUENCE|SEQUENCE|2|Suite de nombres générée.|Generated number sequence.
maths|SIGNE|SIGN|2|Signe : 1, 0 ou −1.|Sign: 1, 0 or −1.
maths|SIN|SIN|2|Sinus d'un angle (radians).|Sine of an angle (radians).
maths|SINH|SINH|3|Sinus hyperbolique.|Hyperbolic sine.
maths|RACINE|SQRT|1|Racine carrée.|Square root.
maths|RACINE.PI|SQRTPI|3|Racine carrée de pi × nombre.|Square root of pi × number.
maths|SOUS.TOTAL|SUBTOTAL|2|Total partiel en ignorant les sous-totaux imbriqués.|Subtotal ignoring nested subtotals.
maths|SOMME|SUM|1|Additionne une plage.|Adds up a range.
maths|SOMME.SI|SUMIF|1|Sommer avec un critère.|Sum with one criterion.
maths|SOMME.SI.ENS|SUMIFS|2|Sommer avec plusieurs critères.|Sum with several criteria.
maths|SOMMEPROD|SUMPRODUCT|2|Sommes de produits terme à terme.|Sums of term-by-term products.
maths|SOMME.CARRES|SUMSQ|2|Somme des carrés.|Sum of squares.
maths|SOMME.X2MY2|SUMX2MY2|3|Somme de (x²−y²).|Sum of (x²−y²).
maths|SOMME.X2PY2|SUMX2PY2|3|Somme de (x²+y²).|Sum of (x²+y²).
maths|SOMME.XMY2|SUMXMY2|3|Somme de (x−y)².|Sum of (x−y)².
maths|TAN|TAN|2|Tangente d'un angle.|Tangent of an angle.
maths|TANH|TANH|3|Tangente hyperbolique.|Hyperbolic tangent.
maths|TRONQUE|TRUNC|2|Tronque les décimales.|Truncates decimals.
logique|ET|AND|1|Vrai si toutes les conditions sont vraies.|True if all conditions are true.
logique|FAUX|FALSE|1|Renvoie la valeur logique FAUX.|Returns the logical value FALSE.
logique|SI|IF|1|Choix selon une condition.|Choice based on a condition.
logique|SIERREUR|IFERROR|2|Remplace une erreur par une valeur propre.|Replaces an error with a fallback.
logique|SI.NON.DISP|IFNA|2|Remplace seulement #N/A.|Replaces only #N/A.
logique|SI.CONDITIONS|IFS|2|Plusieurs conditions en cascade, lisibles.|Several cascading conditions, readable.
logique|LAMBDA|LAMBDA|3|Crée une fonction personnalisée.|Creates a custom function.
logique|LET|LET|3|Nomme des résultats intermédiaires.|Names intermediate results.
logique|MAP|MAP|3|Applique LAMBDA à chaque élément.|Applies LAMBDA to each element.
logique|SCAN|SCAN|3|Accumule une valeur avec LAMBDA.|Accumulates a value with LAMBDA.
logique|REDUCE|REDUCE|3|Réduit un tableau en une valeur.|Reduces an array to one value.
logique|BYCOL|BYCOL|3|Applique LAMBDA par colonne.|Applies LAMBDA per column.
logique|BYROW|BYROW|3|Applique LAMBDA par ligne.|Applies LAMBDA per row.
logique|MAKEARRAY|MAKEARRAY|3|Construit un tableau par LAMBDA.|Builds an array via LAMBDA.
logique|NON|NOT|1|Inverse une condition logique.|Inverts a logical condition.
logique|OU|OR|1|Vrai si au moins une condition est vraie.|True if any condition is true.
logique|SI.MULTIPLE|SWITCH|2|Choisit selon la valeur d'une expression.|Picks based on an expression's value.
logique|VRAI|TRUE|1|Renvoie la valeur logique VRAI.|Returns the logical value TRUE.
logique|OUX|XOR|3|Ou exclusif : vrai si un seul est vrai.|Exclusive or: true if exactly one is true.
logique|ISOMITTED|ISOMITTED|3|Teste si un argument LAMBDA est omis.|Tests whether a LAMBDA argument is omitted.
recherche|ADRESSE|ADDRESS|2|Texte d'une adresse de cellule.|Text of a cell address.
recherche|ZONES|AREAS|3|Nombre de zones d'une référence.|Number of areas in a reference.
recherche|CHOISIR|CHOOSE|2|Choisit la n-ième valeur d'une liste.|Picks the nth value of a list.
recherche|CHOISIRCOLS|CHOOSECOLS|3|Extrait des colonnes d'un tableau.|Extracts columns from an array.
recherche|CHOISIRLIGNES|CHOOSEROWS|3|Extrait des lignes d'un tableau.|Extracts rows from an array.
recherche|COLONNE|COLUMN|1|Numéro de colonne d'une référence.|Column number of a reference.
recherche|COLONNES|COLUMNS|2|Nombre de colonnes d'une plage.|Number of columns in a range.
recherche|EXCLURE|DROP|3|Supprime lignes/colonnes en bordure.|Drops rows/columns from the edges.
recherche|ETENDRE|EXPAND|3|Étend un tableau avec une valeur.|Expands an array with a filler value.
recherche|FILTRE|FILTER|3|Filtre un tableau par condition.|Filters an array by condition.
recherche|FORMULETEXTE|FORMULATEXT|3|Affiche la formule d'une cellule.|Shows a cell's formula as text.
recherche|LIREDONNEESTABCROISDYNAMIQUE|GETPIVOTDATA|3|Lit une valeur de tableau croisé.|Reads a pivot-table value.
recherche|RECHERCHEH|HLOOKUP|1|Recherche horizontale (héritée).|Horizontal lookup (legacy).
recherche|ASSEMB.H|HSTACK|3|Empile des tableaux côte à côte.|Stacks arrays side by side.
recherche|LIEN_HYPERTEXTE|HYPERLINK|2|Crée un lien hypertexte cliquable.|Creates a clickable hyperlink.
recherche|INDEX|INDEX|2|Valeur à la croisée ligne/colonne.|Value at a row/column crossing.
recherche|INDIRECT|INDIRECT|3|Référence construite depuis un texte.|Reference built from text.
recherche|RECHERCHE|LOOKUP|2|Recherche vectorielle ou matricielle.|Vector or matrix lookup.
recherche|EQUIV|MATCH|2|Position d'une valeur dans une plage.|Position of a value in a range.
recherche|DECALER|OFFSET|3|Plage décalée depuis une origine.|Range offset from an origin.
recherche|LIGNE|ROW|1|Numéro de ligne d'une référence.|Row number of a reference.
recherche|LIGNES|ROWS|2|Nombre de lignes d'une plage.|Number of rows in a range.
recherche|TRIER|SORT|3|Trie un tableau dynamique.|Sorts a dynamic array.
recherche|TRIERPAR|SORTBY|3|Trie selon une autre plage.|Sorts by another range.
recherche|PRENDRE|TAKE|3|Garde les premières lignes/colonnes.|Keeps the first rows/columns.
recherche|DANSCOL|TOCOL|3|Convertit un tableau en une colonne.|Flattens an array into one column.
recherche|DANSLIGNE|TOROW|3|Convertit un tableau en une ligne.|Flattens an array into one row.
recherche|TRANSPOSE|TRANSPOSE|2|Transforme lignes en colonnes.|Turns rows into columns.
recherche|UNIQUE|UNIQUE|2|Valeurs distinctes d'une plage.|Distinct values of a range.
recherche|RECHERCHEV|VLOOKUP|1|Recherche verticale classique.|Classic vertical lookup.
recherche|ASSEMB.V|VSTACK|3|Empile des tableaux verticalement.|Stacks arrays vertically.
recherche|RECHERCHEX|XLOOKUP|2|Recherche moderne toutes directions.|Modern lookup, any direction.
recherche|EQUIVX|XMATCH|2|Position exacte ou approchée moderne.|Modern exact/approximate position.
texte|ASC|ASC|3|Convertit les caractères pleine chasse.|Converts full-width characters.
texte|BAHTTEXT|BAHTTEXT|3|Texte en bahts thaïlandais.|Text in Thai baht.
texte|CAR|CHAR|2|Caractère depuis son code numérique.|Character from its numeric code.
texte|EPURAGE|CLEAN|3|Supprime les caractères non imprimables.|Removes non-printable characters.
texte|CODE|CODE|2|Code numérique du premier caractère.|Numeric code of the first character.
texte|CONCAT|CONCAT|1|Assemble des plages de textes.|Joins text ranges.
texte|CONCATENER|CONCATENATE|1|Assemble des textes (héritée).|Joins texts (legacy).
texte|DBCS|DBCS|3|Convertit en caractères demie-chasse.|Converts to half-width characters.
texte|DEVISE|DOLLAR|2|Formate un nombre en devise texte.|Formats a number as currency text.
texte|EXACT|EXACT|2|Compare deux textes exactement.|Compares two texts exactly.
texte|TROUVE|FIND|2|Sensible à la casse : position d'un texte.|Case-sensitive text position.
texte|CTXT|FIXED|3|Nombre formaté avec décimales fixes.|Number formatted with fixed decimals.
texte|GAUCHE|LEFT|1|Extrait les premiers caractères.|Extracts the first characters.
texte|NBCAR|LEN|1|Longueur d'un texte.|Length of a text.
texte|MINUSCULE|LOWER|1|Tout en minuscules.|All lowercase.
texte|STXT|MID|1|Segment de texte au milieu.|Middle text segment.
texte|VALEURNOMBRE|NUMBERVALUE|3|Convertit un texte en nombre.|Converts text to a number.
texte|PHONETIQUE|PHONETIC|3|Texte phonétique (furigana).|Phonetic text (furigana).
texte|NOMPROPRE|PROPER|1|Majuscule à chaque mot.|Capitalizes each word.
texte|REMPLACER|REPLACE|2|Remplace une partie de texte.|Replaces part of a text.
texte|REPT|REPT|3|Répète un texte n fois.|Repeats a text n times.
texte|DROITE|RIGHT|1|Extrait les derniers caractères.|Extracts the last characters.
texte|CHERCHE|SEARCH|2|Position d'un texte (jokers).|Position of text (wildcards).
texte|SUBSTITUE|SUBSTITUTE|2|Remplace un texte par un autre.|Replaces text with other text.
texte|T|T|3|Texte si la cellule en contient un.|Text if the cell holds text.
texte|TEXTE|TEXT|2|Formate un nombre en texte affichable.|Formats a number as display text.
texte|TEXTE.APRES|TEXTAFTER|3|Tout ce qui suit un délimiteur.|Everything after a delimiter.
texte|TEXTE.AVANT|TEXTBEFORE|3|Tout ce qui précède un délimiteur.|Everything before a delimiter.
texte|JOINDRE.TEXTE|TEXTJOIN|2|Joint avec séparateur, vides ignorés.|Joins with separator, skipping empties.
texte|FRACTIONNER.TEXTE|TEXTSPLIT|3|Découpe un texte en tableau.|Splits text into an array.
texte|SUPPRESPACE|TRIM|1|Nettoie les espaces superflus.|Cleans up extra spaces.
texte|MAJUSCULE|UPPER|1|Tout en majuscules.|All uppercase.
texte|CNUM|VALUE|2|Convertit un texte en nombre.|Converts text to a number.
texte|VALEUR.EN.TEXTE|VALUETOTEXT|3|Convertit une valeur en texte.|Converts a value to text.
texte|TABLEAU.EN.TEXTE|ARRAYTOTEXT|3|Convertit un tableau en texte.|Converts an array to text.
dates|DATE|DATE|1|Construit une date.|Builds a date.
dates|DATEVAL|DATEVALUE|2|Convertit un texte en date.|Converts text to a date.
dates|DATEDIF|DATEDIF|2|Écart complet entre deux dates.|Complete gap between two dates.
dates|JOUR|DAY|1|Jour du mois d'une date.|Day of month of a date.
dates|JOURS|DAYS|2|Jours entre deux dates.|Days between two dates.
dates|JOURS360|DAYS360|3|Jours selon l'année commerciale 360.|Days on a 360-day commercial year.
dates|MOIS.DECALER|EDATE|2|Décale une date de mois entiers.|Shifts a date by whole months.
dates|FIN.MOIS|EOMONTH|2|Dernier jour du mois décalé.|Last day of the offset month.
dates|HEURE|HOUR|1|Heure d'une date-heure.|Hour of a datetime.
dates|NO.SEMAINE.ISO|ISOWEEKNUM|3|Numéro de semaine ISO.|ISO week number.
dates|MINUTE|MINUTE|1|Minutes d'une date-heure.|Minutes of a datetime.
dates|MOIS|MONTH|1|Mois d'une date.|Month of a date.
dates|NB.JOURS.OUVRES|NETWORKDAYS|2|Jours ouvrés entre deux dates.|Working days between dates.
dates|NB.JOURS.OUVRES.INTL|NETWORKDAYS.INTL|3|Jours ouvrés, week-end personnalisable.|Working days, custom weekend.
dates|MAINTENANT|NOW|1|Date et heure courantes.|Current date and time.
dates|SECONDE|SECOND|1|Secondes d'une date-heure.|Seconds of a datetime.
dates|TEMPS|TIME|2|Construit une heure.|Builds a time.
dates|TEMPSVAL|TIMEVALUE|2|Convertit un texte en heure.|Converts text to a time.
dates|AUJOURDHUI|TODAY|1|Date du jour.|Today's date.
dates|JOURSEM|WEEKDAY|1|Jour de la semaine (1-7).|Weekday (1-7).
dates|NO.SEMAINE|WEEKNUM|2|Numéro de semaine.|Week number.
dates|SERIE.JOUR.OUVRE|WORKDAY|2|Décale de jours ouvrés.|Shifts by working days.
dates|SERIE.JOUR.OUVRE.INTL|WORKDAY.INTL|3|Décale, week-end personnalisable.|Shifts, custom weekend.
dates|ANNEE|YEAR|1|Année d'une date.|Year of a date.
dates|FRACTION.ANNEE|YEARFRAC|3|Fraction d'année entre deux dates.|Year fraction between two dates.
stats|ECART.MOYEN|AVEDEV|3|Écart moyen absolu.|Average absolute deviation.
stats|MOYENNE|AVERAGE|1|Moyenne arithmétique.|Arithmetic mean.
stats|AVERAGEA|AVERAGEA|2|Moyenne incluant texte et logique.|Mean including text and logicals.
stats|MOYENNE.SI|AVERAGEIF|2|Moyenne avec un critère.|Mean with one criterion.
stats|MOYENNE.SI.ENS|AVERAGEIFS|2|Moyenne avec plusieurs critères.|Mean with several criteria.
stats|LOI.BETA.N|BETA.DIST|3|Loi bêta (fonction de répartition).|Beta distribution (CDF).
stats|BETA.INVERSE.N|BETA.INV|3|Inverse de la loi bêta.|Inverse beta distribution.
stats|LOI.BINOMIALE.N|BINOM.DIST|3|Loi binomiale.|Binomial distribution.
stats|LOI.BINOMIALE.SERIE|BINOM.DIST.RANGE|3|Probabilité binomiale sur une plage.|Binomial probability over a range.
stats|LOI.BINOMIALE.INVERSE|BINOM.INV|3|Inverse binomiale (essais requis).|Inverse binomial (trials needed).
stats|LOI.KHIDEUX|CHIDIST|3|Queue droite du khi-deux (héritée).|Chi-squared right tail (legacy).
stats|KHIDEUX.INVERSE|CHIINV|3|Inverse khi-deux queue droite (héritée).|Inverse chi-squared right tail (legacy).
stats|LOI.KHIDEUX.N|CHISQ.DIST|3|Khi-deux cumulée.|Chi-squared CDF.
stats|LOI.KHIDEUX.DROITE|CHISQ.DIST.RT|3|Khi-deux queue droite.|Chi-squared right tail.
stats|LOI.KHIDEUX.INVERSE|CHISQ.INV|3|Inverse khi-deux.|Inverse chi-squared.
stats|LOI.KHIDEUX.INVERSE.DROITE|CHISQ.INV.RT|3|Inverse khi-deux queue droite.|Inverse right-tail chi-squared.
stats|CHISQ.TEST|CHISQ.TEST|3|Test d'indépendance du khi-deux.|Chi-squared independence test.
stats|TEST.KHIDEUX|CHITEST|3|Test khi-deux (variante héritée).|Chi-squared test (legacy variant).
stats|INTERVALLE.CONFIANCE.NORMAL|CONFIDENCE.NORM|3|Intervalle de confiance normal.|Normal confidence interval.
stats|INTERVALLE.CONFIANCE.STUDENT|CONFIDENCE.T|3|Intervalle de confiance de Student.|Student confidence interval.
stats|INTERVALLE.CONFIANCE|CONFIDENCE|3|Intervalle de confiance (héritée).|Confidence interval (legacy).
stats|COEFFICIENT.CORRELATION|CORREL|3|Corrélation de Pearson entre séries.|Pearson correlation between series.
stats|NB|COUNT|1|Compte les nombres.|Counts numbers.
stats|NBVAL|COUNTA|1|Compte les cellules non vides.|Counts non-empty cells.
stats|NB.VIDE|COUNTBLANK|2|Compte les cellules vides.|Counts empty cells.
stats|NB.SI|COUNTIF|1|Compte avec un critère.|Count with one criterion.
stats|NB.SI.ENS|COUNTIFS|2|Compte avec plusieurs critères.|Count with several criteria.
stats|COVARIANCE.PEARSON|COVARIANCE.P|3|Covariance de population.|Population covariance.
stats|COVARIANCE.STANDARD|COVARIANCE.S|3|Covariance d'échantillon.|Sample covariance.
stats|COVARIANCE|COVAR|3|Covariance héritée.|Covariance (legacy).
stats|CRITERE.LOI.BINOMIALE|CRITBINOM|3|Plus petit nombre d'essais (critère).|Smallest trials count (criterion).
stats|SOMME.CARRES.ECARTS|DEVSQ|3|Somme des carrés des écarts.|Sum of squared deviations.
stats|LOI.EXPONENTIELLE.N|EXPON.DIST|3|Loi exponentielle.|Exponential distribution.
stats|LOI.EXPONENTIELLE|EXPONDIST|3|Loi exponentielle (héritée).|Exponential distribution (legacy).
stats|LOI.F.N|F.DIST|3|Loi de Fisher cumulative.|F distribution CDF.
stats|LOI.F.DROITE|F.DIST.RT|3|Loi de Fisher queue droite.|F distribution right tail.
stats|INVERSE.LOI.F.N|F.INV|3|Inverse de la loi de Fisher.|Inverse F distribution.
stats|INVERSE.LOI.F.DROITE|F.INV.RT|3|Inverse Fisher queue droite.|Inverse right-tail F.
stats|F.TEST|F.TEST|3|Test F de comparaison de variances.|F-test for variances.
stats|LOI.F|FDIST|3|Loi de Fisher queue droite (héritée).|F right tail (legacy).
stats|INVERSE.LOI.F|FINV|3|Inverse Fisher (héritée).|Inverse F (legacy).
stats|TEST.F|FTEST|3|Test F (variante héritée).|F-test (legacy variant).
stats|FISHER|FISHER|3|Transformation z de Fisher.|Fisher z-transformation.
stats|FISHER.INVERSE|FISHERINV|3|Inverse de la transformation de Fisher.|Inverse Fisher transformation.
stats|PREVISION|FORECAST|2|Valeur future linéaire (héritée).|Linear future value (legacy).
stats|PREVISION.ETS|FORECAST.ETS|3|Prévision exponentielle saisonnière.|Seasonal exponential forecast.
stats|PREVISION.ETS.CONFINT|FORECAST.ETS.CONFINT|3|Intervalle de confiance ETS.|ETS confidence interval.
stats|PREVISION.ETS.CARACTERESAISONNIER|FORECAST.ETS.SEASONALITY|3|Longueur de saison détectée.|Detected seasonality length.
stats|PREVISION.ETS.STAT|FORECAST.ETS.STAT|3|Statistiques de la prévision ETS.|ETS forecast statistics.
stats|PREVISION.LINEAIRE|FORECAST.LINEAR|2|Prévision linéaire.|Linear forecast.
stats|FREQUENCE|FREQUENCY|3|Distribution de fréquences.|Frequency distribution.
stats|GAMMA|GAMMA|3|Fonction gamma.|Gamma function.
stats|LOI.GAMMA.N|GAMMA.DIST|3|Loi gamma.|Gamma distribution.
stats|LOI.GAMMA|GAMMADIST|3|Loi gamma (héritée).|Gamma distribution (legacy).
stats|LOI.GAMMA.INVERSE.N|GAMMA.INV|3|Inverse de la loi gamma.|Inverse gamma distribution.
stats|LOI.GAMMA.INVERSE|GAMMAINV|3|Inverse gamma (héritée).|Inverse gamma (legacy).
stats|LNGAMMA|GAMMALN|3|Logarithme de la fonction gamma.|Log gamma function.
stats|LNGAMMA.PRECIS|GAMMALN.PRECISE|3|Log gamma précis.|Precise log gamma.
stats|GAUSS|GAUSS|3|Intégrale de la gaussienne.|Gaussian integral.
stats|MOYENNE.GEOMETRIQUE|GEOMEAN|3|Moyenne géométrique.|Geometric mean.
stats|CROISSANCE|GROWTH|3|Croissance exponentielle prévue.|Predicted exponential growth.
stats|MOYENNE.HARMONIQUE|HARMEAN|3|Moyenne harmonique.|Harmonic mean.
stats|LOI.HYPERGEOMETRIQUE.N|HYPGEOM.DIST|3|Loi hypergéométrique.|Hypergeometric distribution.
stats|LOI.HYPERGEOMETRIQUE|HYPGEOMDIST|3|Loi hypergéométrique (héritée).|Hypergeometric distribution (legacy).
stats|ORDONNEE.ORIGINE|INTERCEPT|3|Ordonnée à l'origine d'une droite.|Regression intercept.
stats|KURTOSIS|KURT|3|Aplatissement d'une distribution.|Kurtosis of a distribution.
stats|GRANDE.VALEUR|LARGE|2|k-ième plus grande valeur.|k-th largest value.
stats|DROITEREG|LINEST|3|Régression linéaire (matrice).|Linear regression (array).
stats|LOGREG|LOGEST|3|Régression exponentielle.|Exponential regression.
stats|LOI.LOGNORMALE.INVERSE|LOGINV|3|Inverse log-normale (héritée).|Inverse lognormal (legacy).
stats|LOI.LOGNORMALE.N|LOGNORM.DIST|3|Loi log-normale.|Lognormal distribution.
stats|LOI.LOGNORMALE|LOGNORMDIST|3|Loi log-normale (héritée).|Lognormal distribution (legacy).
stats|LOI.LOGNORMALE.INVERSE.N|LOGNORM.INV|3|Inverse log-normale.|Inverse lognormal.
stats|MAX|MAX|1|Plus grande valeur.|Largest value.
stats|MAXA|MAXA|2|Max incluant texte/logique.|Max including text/logicals.
stats|MAX.SI|MAXIFS|2|Max avec critères.|Max with criteria.
stats|MEDIANE|MEDIAN|2|Valeur centrale d'une série.|Middle value of a series.
stats|MIN|MIN|1|Plus petite valeur.|Smallest value.
stats|MINA|MINA|2|Min incluant texte/logique.|Min including text/logicals.
stats|MIN.SI|MINIFS|2|Min avec critères.|Min with criteria.
stats|MODE|MODE|1|Valeur la plus fréquente (héritée).|Most frequent value (legacy).
stats|MODE.MULTIPLE|MODE.MULT|3|Toutes les valeurs modales.|All modal values.
stats|MODE.SIMPLE|MODE.SNGL|2|Valeur modale unique.|Single modal value.
stats|LOI.BINOMIALE.NEG.N|NEGBINOM.DIST|3|Loi binomiale négative.|Negative binomial distribution.
stats|LOI.BINOMIALE.NEG|NEGBINOMDIST|3|Loi binomiale négative (héritée).|Negative binomial (legacy).
stats|LOI.NORMALE.N|NORM.DIST|3|Loi normale.|Normal distribution.
stats|LOI.NORMALE|NORMDIST|3|Loi normale (héritée).|Normal distribution (legacy).
stats|LOI.NORMALE.INVERSE.N|NORM.INV|3|Inverse de la loi normale.|Inverse normal distribution.
stats|LOI.NORMALE.INVERSE|NORMINV|3|Inverse normale (héritée).|Inverse normal (legacy).
stats|LOI.NORMALE.STANDARD.N|NORM.S.DIST|3|Loi normale centrée réduite.|Standard normal distribution.
stats|LOI.NORMALE.STANDARD|NORMSDIST|3|Loi normale standard (héritée).|Standard normal (legacy).
stats|LOI.NORMALE.STANDARD.INVERSE.N|NORM.S.INV|3|Inverse normale standard.|Inverse standard normal.
stats|LOI.NORMALE.STANDARD.INVERSE|NORMSINV|3|Inverse normale standard (héritée).|Inverse standard normal (legacy).
stats|PEARSON|PEARSON|3|Coefficient de corrélation de Pearson.|Pearson correlation coefficient.
stats|CENTILE.EXCLURE|PERCENTILE.EXC|3|Centile exclusif.|Exclusive percentile.
stats|CENTILE.INCLURE|PERCENTILE.INC|3|Centile inclusif.|Inclusive percentile.
stats|CENTILE|PERCENTILE|3|Centile (héritée).|Percentile (legacy).
stats|RANG.POURCENTAGE.EXCLURE|PERCENTRANK.EXC|3|Rang en pourcentage exclusif.|Exclusive percent rank.
stats|RANG.POURCENTAGE.INCLURE|PERCENTRANK.INC|3|Rang en pourcentage inclusif.|Inclusive percent rank.
stats|RANG.POURCENTAGE|PERCENTRANK|3|Rang en pourcentage (héritée).|Percent rank (legacy).
stats|PERMUTATION|PERMUT|3|Permutations sans répétition.|Permutations without repetition.
stats|PERMUTATIONA|PERMUTATIONA|3|Permutations avec répétition.|Permutations with repetition.
stats|PHI|PHI|3|Densité normale standard en x.|Standard normal density at x.
stats|LOI.POISSON.N|POISSON.DIST|3|Loi de Poisson.|Poisson distribution.
stats|LOI.POISSON|POISSON|3|Loi de Poisson (héritée).|Poisson distribution (legacy).
stats|PROBABILITE|PROB|3|Probabilité dans une plage.|Probability in a range.
stats|QUARTILE.EXCLURE|QUARTILE.EXC|3|Quartile exclusif.|Exclusive quartile.
stats|QUARTILE.INCLURE|QUARTILE.INC|3|Quartile inclusif.|Inclusive quartile.
stats|QUARTILE|QUARTILE|3|Quartile (héritée).|Quartile (legacy).
stats|MOYENNE.RANG|RANK.AVG|2|Rang moyen en cas d'égalité.|Average rank on ties.
stats|EQUATION.RANG|RANK.EQ|2|Rang (1 = plus grand).|Rank (1 = largest).
stats|RANG|RANK|2|Rang (héritée).|Rank (legacy).
stats|COEFFICIENT.DETERMINATION|RSQ|3|Carré du coefficient de corrélation.|Squared correlation coefficient.
stats|COEFFICIENT.ASYMETRIE|SKEW|3|Asymétrie d'une distribution.|Skewness of a distribution.
stats|COEFFICIENT.ASYMETRIE.P|SKEW.P|3|Asymétrie de population.|Population skewness.
stats|PENTE|SLOPE|3|Pente d'une droite de régression.|Regression slope.
stats|PETITE.VALEUR|SMALL|2|k-ième plus petite valeur.|k-th smallest value.
stats|CENTREE.REDUITE|STANDARDIZE|3|Valeur normalisée (z-score).|Standardized value (z-score).
stats|ECARTYPE|STDEV|2|Écart-type échantillon (héritée).|Sample stdev (legacy).
stats|ECARTYPE.PEARSON|STDEV.P|3|Écart-type de population.|Population stdev.
stats|ECARTYPE.STANDARD|STDEV.S|2|Écart-type d'échantillon.|Sample stdev.
stats|STDEVA|STDEVA|3|Écart-type incluant texte/logique.|Stdev including text/logicals.
stats|ECARTYPEP|STDEVP|3|Écart-type population (héritée).|Population stdev (legacy).
stats|ERREUR.TYPE.XY|STEYX|3|Erreur-type de l'estimation.|Standard error of estimate.
stats|T.TEST|T.TEST|3|Test t de comparaison.|t-test comparison.
stats|TEST.STUDENT|TTEST|3|Test t (variante héritée).|t-test (legacy variant).
stats|LOI.STUDENT.N|T.DIST|3|Loi de Student (queue gauche).|Student t (left tail).
stats|LOI.STUDENT.BILATERALE|T.DIST.2T|3|Loi de Student bilatérale.|Two-tailed Student t.
stats|LOI.STUDENT.DROITE|T.DIST.RT|3|Loi de Student queue droite.|Student t right tail.
stats|LOI.STUDENT|TDIST|3|Loi de Student (héritée).|Student t (legacy).
stats|LOI.STUDENT.INVERSE.N|T.INV|3|Inverse bilatérale de Student.|Two-tailed inverse t.
stats|LOI.STUDENT.INVERSE.BILATERALE|T.INV.2T|3|Inverse de Student bilatérale.|Inverse two-tailed t.
stats|LOI.STUDENT.INVERSE|TINV|3|Inverse de Student (héritée).|Inverse t (legacy).
stats|TENDANCE|TREND|3|Valeurs prévues linéairement.|Linearly predicted values.
stats|MOYENNE.REDUITE|TRIMMEAN|3|Moyenne tronquée des extrêmes.|Trimmed mean of extremes.
stats|VAR|VAR|2|Variance d'échantillon (héritée).|Sample variance (legacy).
stats|VAR.P.N|VAR.P|3|Variance de population.|Population variance.
stats|VAR.S|VAR.S|2|Variance d'échantillon.|Sample variance.
stats|VARA|VARA|3|Variance incluant texte/logique.|Variance including text/logicals.
stats|VAR.P|VARP|3|Variance de population (héritée).|Population variance (legacy).
stats|LOI.WEIBULL.N|WEIBULL.DIST|3|Loi de Weibull.|Weibull distribution.
stats|LOI.WEIBULL|WEIBULL|3|Loi de Weibull (héritée).|Weibull distribution (legacy).
stats|Z.TEST|Z.TEST|3|Test z sur une moyenne.|z-test on a mean.
finance|INTERET.ACC|ACCRINT|3|Intérêts courus d'un titre.|Accrued interest of a security.
finance|INTERET.ACC.MAT|ACCRINTM|3|Intérêts courus à l'échéance.|Accrued interest at maturity.
finance|DB|DB|2|Amortissement dégressif.|Declining-balance depreciation.
finance|DDB|DDB|2|Double amortissement dégressif.|Double declining-balance.
finance|DOUBLE.AMORT|DDB2|2|Double amortissement (variante FR).|Double depreciation (FR variant).
finance|AMORLIN|SLN|2|Amortissement linéaire.|Straight-line depreciation.
finance|AMORLINC|AMORLINC|2|Amortissement linéaire (FR).|Linear depreciation (FR).
finance|SYD|SYD|2|Amortissement dégressif aux sommes.|Sum-of-years-digits depreciation.
finance|VDB|VDB|3|Amortissement variable par période.|Variable depreciation by period.
finance|NB.JOURS.COUPON.PREC|COUPDAYBS|3|Jours courus depuis le dernier coupon.|Days accrued since last coupon.
finance|NB.JOURS.COUPONS|COUPDAYS|3|Jours dans la période du coupon.|Days in the coupon period.
finance|NB.JOURS.COUPON.SUIV|COUPDAYSNC|3|Jours du prochain coupon au règlement.|Days from settlement to next coupon.
finance|DATE.COUPON.SUIV|COUPNCD|3|Date du prochain coupon.|Next coupon date.
finance|NB.COUPONS|COUPNUM|3|Nombre de coupons restants.|Number of remaining coupons.
finance|DATE.COUPON.PREC|COUPPCD|3|Date du coupon précédent.|Previous coupon date.
finance|CUMUL.INTER|CUMIPMT|3|Intérêts cumulés entre deux périodes.|Cumulative interest between periods.
finance|CUMUL.PRINCPER|CUMPRINC|3|Capital cumulé entre deux périodes.|Cumulative principal between periods.
finance|TAUX.ESCOMPTE|DISC|3|Taux d'escompte d'un titre.|Discount rate of a security.
finance|PRIX.DEC|DOLLARDE|3|Décimal en fraction (décote).|Decimal to fractional quote.
finance|PRIX.FRAC|DOLLARFR|3|Fraction en décimal.|Fractional to decimal quote.
finance|DUREE|DURATION|3|Durée de Macaulay d'un titre.|Macaulay duration of a security.
finance|TAUX.EFFECTIF|EFFECT|2|Taux effectif annuel équivalent.|Equivalent effective annual rate.
finance|VC|FV|2|Valeur future d'un placement.|Future value of an investment.
finance|VC.PAIEMENTS|FVSCHEDULE|3|Valeur future avec taux variables.|Future value with varying rates.
finance|TAUX.INTERET|INTRATE|3|Taux d'intérêt d'un titre escompté.|Interest rate of a discounted security.
finance|INTPER|IPMT|2|Intérêts d'une période donnée.|Interest for a given period.
finance|TRI|IRR|2|Taux de rentabilité interne.|Internal rate of return.
finance|ISPMT|ISPMT|3|Intérêts d'une période (linéaire).|Interest for a period (linear).
finance|DUREE.MODIFIEE|MDURATION|3|Durée modifiée d'un titre.|Modified duration of a security.
finance|TRIM|MIRR|2|TRI avec taux de réinvestissement.|IRR with reinvestment rates.
finance|TAUX.NOMINAL|NOMINAL|2|Taux nominal équivalent.|Equivalent nominal rate.
finance|NPM|NPER|2|Nombre de périodes d'un prêt.|Number of periods of a loan.
finance|VAN|NPV|2|Valeur actuelle nette.|Net present value.
finance|PRIX.PCOUPON.IRREG|ODDFPRICE|3|Prix (premier coupon irrégulier).|Price (first odd coupon).
finance|REND.PCOUPON.IRREG|ODDFYIELD|3|Rendement (premier coupon irrégulier).|Yield (first odd coupon).
finance|PRIX.DCOUPON.IRREG|ODDLPRICE|3|Prix (dernier coupon irrégulier).|Price (last odd coupon).
finance|REND.DCOUPON.IRREG|ODDLYIELD|3|Rendement (dernier coupon irrégulier).|Yield (last odd coupon).
finance|PDUREE|PDURATION|3|Périodes pour atteindre une valeur cible.|Periods to reach a target value.
finance|VPM|PMT|2|Mensualité constante d'un emprunt.|Constant loan payment.
finance|PRINCPER|PPMT|2|Capital remboursé sur une période.|Principal repaid in a period.
finance|PRIX.TITRE|PRICE|3|Prix d'un titre à coupons.|Price of a coupon security.
finance|VALEUR.ENCAISSEMENT|PRICEDISC|3|Prix d'un titre escompté.|Price of a discounted security.
finance|PRIX.TITRE.ECHEANCE|PRICEMAT|3|Prix à l'échéance.|Price at maturity.
finance|VA|PV|2|Valeur actuelle d'un placement.|Present value of an investment.
finance|TAUX|RATE|2|Taux par période d'un prêt.|Rate per period of a loan.
finance|VALEUR.NOMINALE|RECEIVED|3|Montant reçu à l'échéance.|Amount received at maturity.
finance|TAUX.INT.EQUIV|RRI|3|Taux équivalent sur une durée.|Equivalent rate over a span.
finance|TAUX.ESCOMPTE.R|TBILLEQ|3|Rendement équivalent d'un bon du Trésor.|Treasury bill equivalent yield.
finance|PRIX.BON.TRESOR|TBILLPRICE|3|Prix d'un bon du Trésor.|Treasury bill price.
finance|RENDEMENT.BON.TRESOR|TBILLYIELD|3|Rendement d'un bon du Trésor.|Treasury bill yield.
finance|TRI.PAIEMENTS|XIRR|2|TRI avec dates de flux.|IRR with dated flows.
finance|VAN.PAIEMENTS|XNPV|2|VAN avec dates de flux.|NPV with dated flows.
finance|RENDEMENT.TITRE|YIELD|3|Rendement d'un titre à coupons.|Yield of a coupon security.
finance|RENDEMENT.SIMPLE|YIELDDISC|3|Rendement annuel escompté.|Annual discount yield.
finance|RENDEMENT.TITRE.ECHEANCE|YIELDMAT|3|Rendement à l'échéance.|Yield at maturity.
info|CELLULE|CELL|3|Informations sur une cellule (format, ligne…).|Information about a cell (format, row…).
info|TYPE.ERREUR|ERROR.TYPE|2|Numéro du type d'erreur.|Error type number.
info|INFORMATIONS|INFO|3|Infos système (répertoire, calcul…).|System info (path, calculation…).
info|ESTVIDE|ISBLANK|1|Vrai si la cellule est vide.|True if the cell is empty.
info|ESTERR|ISERR|2|Vrai si erreur sauf #N/A.|True for errors except #N/A.
info|ESTERREUR|ISERROR|2|Vrai si la valeur est une erreur.|True if the value is an error.
info|EST.PAIR|ISEVEN|2|Pair ou impair (est pair).|Even or odd (is even).
info|ESTFORMULE|ISFORMULA|3|Vrai si la cellule contient une formule.|True if the cell holds a formula.
info|ESTLOGIQUE|ISLOGICAL|2|Vrai si la valeur est logique.|True if the value is logical.
info|ESTNA|ISNA|2|Vrai si la valeur est #N/A.|True if the value is #N/A.
info|ESTNONTEXTE|ISNONTEXT|2|Vrai si ce n'est pas du texte.|True if not text.
info|ESTNUM|ISNUMBER|1|Vrai si la valeur est un nombre.|True if the value is a number.
info|EST.IMPAIR|ISODD|2|Vrai si le nombre est impair.|True if the number is odd.
info|ESTREF|ISREF|2|Vrai si la valeur est une référence.|True if the value is a reference.
info|ESTTEXTE|ISTEXT|1|Vrai si la valeur est du texte.|True if the value is text.
info|N|N|2|Convertit en nombre.|Converts to a number.
info|NA|NA|2|Renvoie l'erreur #N/A.|Returns the #N/A error.
info|FEUILLE|SHEET|3|Numéro d'onglet d'une référence.|Sheet number of a reference.
info|FEUILLES|SHEETS|3|Nombre d'onglets d'une plage.|Number of sheets in a range.
info|TYPE|TYPE|3|Type de la valeur (1 nombre, 2 texte…).|Value type (1 number, 2 text…).
ingenierie|BESSELI|BESSELI|3|Fonction de Bessel I(x).|Bessel function I(x).
ingenierie|BESSELJ|BESSELJ|3|Fonction de Bessel J(x).|Bessel function J(x).
ingenierie|BESSELK|BESSELK|3|Fonction de Bessel K(x).|Bessel function K(x).
ingenierie|BESSELY|BESSELY|3|Fonction de Bessel Y(x).|Bessel function Y(x).
ingenierie|BINDEC|BIN2DEC|3|Binaire → décimal.|Binary → decimal.
ingenierie|BINHEX|BIN2HEX|3|Binaire → hexadécimal.|Binary → hexadecimal.
ingenierie|BINOCT|BIN2OCT|3|Binaire → octal.|Binary → octal.
ingenierie|BITET|BITAND|3|ET binaire bit à bit.|Bitwise AND.
ingenierie|BITDECALG|BITLSHIFT|3|Décalage de bits à gauche.|Bit shift left.
ingenierie|BITOU|BITOR|3|OU binaire bit à bit.|Bitwise OR.
ingenierie|BITDECALD|BITRSHIFT|3|Décalage de bits à droite.|Bit shift right.
ingenierie|BITOUEXCLUSIF|BITXOR|3|OU exclusif binaire.|Bitwise XOR.
ingenierie|COMPLEXE|COMPLEX|3|Crée un nombre complexe.|Builds a complex number.
ingenierie|CONVERT|CONVERT|2|Convertit des unités (m→pi…).|Converts units (m→ft…).
ingenierie|DECBIN|DEC2BIN|3|Décimal → binaire.|Decimal → binary.
ingenierie|DECHEX|DEC2HEX|3|Décimal → hexadécimal.|Decimal → hexadecimal.
ingenierie|DECOCT|DEC2OCT|3|Décimal → octal.|Decimal → octal.
ingenierie|DELTA|DELTA|3|1 si deux nombres sont égaux.|1 if two numbers are equal.
ingenierie|ERF|ERF|3|Fonction erreur erf(x).|Error function erf(x).
ingenierie|ERF.PRECIS|ERF.PRECISE|3|Fonction erreur précise.|Precise error function.
ingenierie|ERFC|ERFC|3|Fonction erreur complémentaire.|Complementary error function.
ingenierie|ERFC.PRECIS|ERFC.PRECISE|3|Fonction erreur complémentaire précise.|Precise complementary error function.
ingenierie|SUP.SEUIL|GESTEP|3|Pas de Heaviside (ligne de seuil).|Heaviside step function.
ingenierie|HEXBIN|HEX2BIN|3|Hexadécimal → binaire.|Hexadecimal → binary.
ingenierie|HEXDEC|HEX2DEC|3|Hexadécimal → décimal.|Hexadecimal → decimal.
ingenierie|HEXOCT|HEX2OCT|3|Hexadécimal → octal.|Hexadecimal → octal.
ingenierie|COMPLEXE.MODULE|IMABS|3|Module d'un nombre complexe.|Complex modulus.
ingenierie|COMPLEXE.IMAGINAIRE|IMAGINARY|3|Partie imaginaire.|Imaginary part.
ingenierie|COMPLEXE.ARGUMENT|IMARGUMENT|3|Argument (angle) d'un complexe.|Complex argument (angle).
ingenierie|COMPLEXE.CONJUGUE|IMCONJUGATE|3|Conjugué d'un complexe.|Complex conjugate.
ingenierie|COMPLEXE.COS|IMCOS|3|Cosinus d'un complexe.|Cosine of a complex number.
ingenierie|COMPLEXE.COSH|IMCOSH|3|Cosinus hyperbolique complexe.|Hyperbolic cosine (complex).
ingenierie|COMPLEXE.COT|IMCOT|3|Cotangente d'un complexe.|Cotangent of a complex number.
ingenierie|COMPLEXE.CSC|IMCSC|3|Cosécante d'un complexe.|Cosecant of a complex number.
ingenierie|COMPLEXE.CSCH|IMCSCH|3|Cosécante hyperbolique complexe.|Hyperbolic cosecant (complex).
ingenierie|COMPLEXE.DIV|IMDIV|3|Quotient de deux complexes.|Quotient of two complex numbers.
ingenierie|COMPLEXE.EXP|IMEXP|3|Exponentielle d'un complexe.|Exponential of a complex number.
ingenierie|COMPLEXE.LN|IMLN|3|Logarithme népérien complexe.|Complex natural logarithm.
ingenierie|COMPLEXE.LOG10|IMLOG10|3|Logarithme décimal complexe.|Complex base-10 logarithm.
ingenierie|COMPLEXE.LOG2|IMLOG2|3|Logarithme binaire complexe.|Complex base-2 logarithm.
ingenierie|COMPLEXE.PUISSANCE|IMPOWER|3|Complexe élevé à une puissance.|Complex power.
ingenierie|COMPLEXE.PRODUIT|IMPRODUCT|3|Produit de complexes.|Product of complex numbers.
ingenierie|COMPLEXE.REEL|IMREAL|3|Partie réelle d'un complexe.|Real part of a complex number.
ingenierie|COMPLEXE.SEC|IMSEC|3|Sécante d'un complexe.|Secant of a complex number.
ingenierie|COMPLEXE.SECH|IMSECH|3|Sécante hyperbolique complexe.|Hyperbolic secant (complex).
ingenierie|COMPLEXE.SIN|IMSIN|3|Sinus d'un complexe.|Sine of a complex number.
ingenierie|COMPLEXE.SINH|IMSINH|3|Sinus hyperbolique complexe.|Hyperbolic sine (complex).
ingenierie|COMPLEXE.RACINE|IMSQRT|3|Racine carrée d'un complexe.|Square root of a complex number.
ingenierie|COMPLEXE.DIFFERENCE|IMSUB|3|Différence de complexes.|Difference of complex numbers.
ingenierie|COMPLEXE.SOMME|IMSUM|3|Sommer des complexes.|Sums complex numbers.
ingenierie|COMPLEXE.TAN|IMTAN|3|Tangente d'un complexe.|Tangent of a complex number.
ingenierie|IMTANH|IMTANH|3|Tangente hyperbolique complexe.|Hyperbolic tangent (complex).
ingenierie|OCTBIN|OCT2BIN|3|Octal → binaire.|Octal → binary.
ingenierie|OCTDEC|OCT2DEC|3|Octal → décimal.|Octal → decimal.
ingenierie|OCTHEX|OCT2HEX|3|Octal → hexadécimal.|Octal → hexadecimal.
cube|MEMBREKPICUBE|CUBEKPIMEMBER|3|Clé KPI d'un cube OLAP.|KPI property of an OLAP cube.
cube|MEMBRECUBE|CUBEMEMBER|3|Membre d'un cube par son nom.|Cube member by name.
cube|PROPRIETEMEMBRECUBE|CUBEMEMBERPROPERTY|3|Propriété d'un membre du cube.|Property of a cube member.
cube|RANGMEMBRECUBE|CUBERANKEDMEMBER|3|Membre classé dans un ensemble.|Ranked member in a set.
cube|JEUCUBE|CUBESET|3|Ensemble de membres d'un cube.|Set of cube members.
cube|NBJEUCUBE|CUBESETCOUNT|3|Nombre de membres d'un ensemble.|Count of set members.
cube|VALEURCUBE|CUBEVALUE|3|Valeur agrégée d'un cube.|Aggregated cube value.
web|IMAGE|IMAGE|3|Affiche une image depuis une URL.|Displays an image from a URL.
web|URLENCODAGE|ENCODEURL|3|Encode une URL pour l'utiliser.|Encodes a URL for use.
web|FILTRE.XML|FILTERXML|3|Extrait des données d'un XML.|Extracts data from XML.
web|SERVICEWEB|WEBSERVICE|3|Appelle un service web.|Calls a web service.
web|COPILOT|COPILOT|3|Génère du texte par IA dans la cellule.|Generates AI text in a cell.
web|GROUPER.PAR|GROUPBY|3|Regroupe et agrège un tableau.|Groups and aggregates a table.
web|PIVOTER.PAR|PIVOTBY|3|Tableau croisé par formules.|Formula-driven pivot table.
web|REGEXEXTRACT|REGEXEXTRACT|3|Extrait du texte par motif regex.|Extracts text by regex pattern.
web|REGEXREPLACE|REGEXREPLACE|3|Remplace par motif regex.|Replaces by regex pattern.
web|REGEXTEST|REGEXTEST|3|Teste un motif regex.|Tests a regex pattern.
web|VALEURCHAMP|FIELDVALUE|3|Valeur d'un champ de données lié.|Value of a linked data field.
web|HISTORIQUE.ACTIONS|STOCKHISTORY|3|Historique de cours d'action.|Stock price history.
web|TRADUIRE|TRANSLATE|3|Traduit un texte automatiquement.|Auto-translates a text.
web|DETECTLANGUAGE|DETECTLANGUAGE|3|Détecte la langue d'un texte.|Detects a text's language.
web|TRIMRANGE|TRIMRANGE|3|Supprime lignes/colonnes vides en bordure.|Trims empty edge rows/columns.
web|PY|PY|3|Exécute du code Python dans la cellule.|Runs Python code in the cell.
heritage|AJOUTER|ADDIN|3|Active une fonction complémentaire.|Activates an add-in function.
heritage|APPEL|CALL|3|Appelle une procédure externe.|Calls an external procedure.
heritage|REGISTRE.NUMERO|REGISTER.ID|3|Identifie une fonction externe.|Registers an external function.
heritage|REQUETE.SQL|SQL.REQUEST|3|Interroge une base via SQL.|Queries a database via SQL.
heritage|CONVERT.EURO|EUROCONVERT|3|Conversion de devises historiques.|Legacy currency conversion.
heritage|GET.CELLULE|GET.CELL|3|Info de cellule (macro héritée).|Cell info (legacy macro).
heritage|GET.CLASSEUR|GET.WORKBOOK|3|Infos du classeur (macro héritée).|Workbook info (legacy macro).
heritage|GET.ESPACE|GET.WORKSPACE|3|Infos de l'espace de travail.|Workspace info (legacy).
heritage|GET.NOM|GET.NAME|3|Détails d'un nom défini.|Defined-name details (legacy).
heritage|GET.GRAPHIQUE|GET.CHART|3|Infos de graphique (macro héritée).|Chart info (legacy macro).
heritage|GET.TABLEAU|GET.PIVOT.TABLE|3|Infos de tableau croisé dynamique.|Pivot-table info (legacy).
heritage|ACTIVATEUR|ON.TIME|3|Exécute à une heure planifiée (héritée).|Runs at a scheduled time (legacy).
heritage|ATTENTE|WAIT|3|Pause d'exécution programmée (héritée).|Timed execution pause (legacy).
heritage|MESSAGE|MESSAGE|3|Affiche un message à l'écran (héritée).|Shows an on-screen message (legacy).
heritage|DEFINIR.NOM|DEFINE.NAME|3|Définit un nom de plage (héritée).|Defines a range name (legacy).
heritage|SUPPRIMER.NOM|DELETE.NAME|3|Supprime un nom défini (héritée).|Deletes a defined name (legacy).
heritage|ALLER.A|GOTO|3|Saute à une référence (héritée).|Jumps to a reference (legacy).
heritage|COPIER.COLLER|PASTE|3|Colle du contenu (macro héritée).|Pastes content (legacy macro).
heritage|EXECUTER|RUN|3|Exécute une macro (héritée).|Runs a macro (legacy).
heritage|ANNULER.CLE|CANCEL.KEY|3|Annule l'attente d'une touche (héritée).|Cancels a key wait (legacy).
heritage|LISTE.ENUM|ENUMERATE|3|Énumère une liste (héritée).|Enumerates a list (legacy).
heritage|REMPLACER.TOUT|REPLACE.ALL|3|Remplacement global hérité.|Legacy global replace.
heritage|DEPLACER.FENETRE|MOVE.WINDOW|3|Déplace une fenêtre (héritée).|Moves a window (legacy).
heritage|FERMER.FENETRE|CLOSE.WINDOW|3|Ferme une fenêtre (héritée).|Closes a window (legacy).
heritage|OBTENIR.CHEMIN|GET.PATH|3|Chemin du classeur (héritée).|Workbook path (legacy).
heritage|ACTIV.OUVERT|ACTIVATE|3|Active une fenêtre (héritée).|Activates a window (legacy).
heritage|VERIFIE.CELLULE|CHECK.CELL|3|Vérifie une cellule (héritée).|Checks a cell (legacy).
heritage|RECUPFORMULE|GET.FORMULA|3|Formule d'une cellule (héritée).|Cell formula (legacy).
heritage|RECUPDONNEES|GET.DATA|3|Données externes (héritée).|External data (legacy).
heritage|SOURCE.DONNEES|GET.SOURCE|3|Source de données (héritée).|Data source (legacy).
maths|AGREGAT|AGGREGATE|2|Total en ignorant les erreurs (fonction, options).|Ignores-errors aggregate (function, options).
maths|PLAFOND.PRECIS|CEILING.PRECISE|2|Plafond précis, signe indifférent.|Precise ceiling, sign-blind.
maths|COT|COT|3|Cotangente d'un angle.|Cotangent of an angle.
maths|CSC|CSC|3|Cosécante d'un angle.|Cosecant of an angle.
maths|CSCH|CSCH|3|Cosécante hyperbolique.|Hyperbolic cosecant.
maths|PLANCHER.PRECIS|FLOOR.PRECISE|2|Plancher précis, signe indifférent.|Precise floor, sign-blind.
heritage|ARGUMENT|ARGUMENT|3|Valeur d'un argument de macro (héritée).|Macro argument value (legacy).
heritage|COPIER|COPY|3|Copie une sélection (macro héritée).|Copies a selection (legacy macro).
heritage|DEREF|DEREF|3|Résout une référence texte (héritée).|Resolves a text reference (legacy).
heritage|DOCUMENTS|DOCUMENTS|3|Liste des documents ouverts (héritée).|Open documents list (legacy).
heritage|EXEC|EXEC|3|Lance un programme externe (héritée).|Launches an external program (legacy).
heritage|GET.DOCUMENT|GET.DOCUMENT|3|Infos du document actif (héritée).|Active document info (legacy).
heritage|GET.SAISIE|GET.INPUT|3|Lit une saisie utilisateur (héritée).|Reads user input (legacy).
heritage|GET.OBJET|GET.OBJECT|3|Infos d'un objet (héritée).|Object info (legacy).
heritage|GET.OUVERTURE|GET.OPEN|3|État d'ouverture (héritée).|Open state (legacy).
heritage|GET.REQUETE|GET.QUERY.TABLE|3|Infos de requête externe (héritée).|External query info (legacy).
heritage|GET.FENETRE|GET.WINDOW|3|Infos de la fenêtre active (héritée).|Active window info (legacy).
heritage|AIDE|HELP|3|Affiche l'aide contextuelle (héritée).|Shows contextual help (legacy).
heritage|LANCEMENT|LAUNCH|3|Lance une application (héritée).|Launches an application (legacy).
heritage|ON.TOUCHE|ON.KEY|3|Procédure sur appui de touche (héritée).|Procedure on key press (legacy).
heritage|ON.RECALCUL|ON.RECALC|3|Procédure au recalcul (héritée).|Procedure on recalculation (legacy).
heritage|ON.FENETRE|ON.WINDOW|3|Procédure sur événement fenêtre (héritée).|Procedure on window event (legacy).
heritage|OPTIONS.ECRAN|OPTIONS|3|Options du classeur (héritée).|Workbook options (legacy).
heritage|RETOUR|RETURN|3|Rend une valeur de macro (héritée).|Returns a macro value (legacy).
heritage|PAS|STEP|3|Avance en mode pas à pas (héritée).|Steps through execution (legacy).
heritage|DEREGISTRER|UNREGISTER|3|Désenregistre une fonction (héritée).|Unregisters a function (legacy).
heritage|TANTQUE|WHILE|3|Boucle de macro (héritée).|Macro loop (legacy).
heritage|FERMER.TOUT|CLOSE.ALL|3|Ferme tous les documents (héritée).|Closes all documents (legacy).
heritage|IMPRIMER|PRINT|3|Imprime la feuille active (héritée).|Prints the active sheet (legacy).
heritage|ENREGISTRER|SAVE|3|Enregistre le classeur (héritée).|Saves the workbook (legacy).
heritage|SELECTIONNER|SELECT|3|Sélectionne une plage (héritée).|Selects a range (legacy).
`;
