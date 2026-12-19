import { describe, expect, it } from "vitest";
import { detectLang, translateFormula } from "./translate";

const fr2en = (f: string) => translateFormula(f, "fr").text;
const en2fr = (f: string) => translateFormula(f, "en").text;

const PAIRS: [string, string][] = [
  ['=SOMME.SI(A2:A9;"Paris";C2:C9)', '=SUMIF(A2:A9,"Paris",C2:C9)'],
  ['=SIERREUR(RECHERCHEV(A2;Feuil1!A:B;2;FAUX);"Introuvable")', '=IFERROR(VLOOKUP(A2,Feuil1!A:B,2,FALSE),"Introuvable")'],
  ["=ARRONDI(MOYENNE(B2:B10)*1,2;2)", "=ROUND(AVERAGE(B2:B10)*1.2,2)"],
  ['=SI(ET(A2>=10;B2="oui");"Admis";"Refusé")', '=IF(AND(A2>=10,B2="oui"),"Admis","Refusé")'],
  ["=AUJOURDHUI()-$B$2", "=TODAY()-$B$2"],
  ["=SOMME.SI.ENS(C:C;A:A;\"<>Paris\";B:B;\">1000\")", "=SUMIFS(C:C,A:A,\"<>Paris\",B:B,\">1000\")"],
  ["=SI(ESTERREUR(A1);#N/A;A1)", "=IF(ISERROR(A1),#N/A,A1)"],
  ["=TRIM(B2:B6;0,05;0,08)", "=MIRR(B2:B6,0.05,0.08)"],
  ["=SUPPRESPACE(A2)", "=TRIM(A2)"],
  ["=VAR.P(B2:B9)+VAR.P.N(B2:B9)", "=VARP(B2:B9)+VAR.P(B2:B9)"],
  ['=JOINDRE.TEXTE(", ";VRAI;A2:A5)', '=TEXTJOIN(", ",TRUE,A2:A5)'],
  ["=ECARTYPE.STANDARD(B2:B8)/MOYENNE(B2:B8)", "=STDEV.S(B2:B8)/AVERAGE(B2:B8)"],
  ['=MAX.SI(B2:B100;A2:A100;"Paris")', '=MAXIFS(B2:B100,A2:A100,"Paris")'],
];

describe("traduction", () => {
  it.each(PAIRS)("FR → EN : %s", (fr, en) => expect(fr2en(fr)).toBe(en));
  it.each(PAIRS)("EN → FR : %s", (fr, en) => expect(en2fr(en)).toBe(fr));

  it("ne touche ni au texte ni aux noms de feuille", () => {
    expect(fr2en("=NB.SI('Ventes; 2024'!A:A;\"1,5;SOMME(\")")).toBe("=COUNTIF('Ventes; 2024'!A:A,\"1,5;SOMME(\")");
    expect(fr2en('=CONCAT("Il a dit ""oui"";";A1)')).toBe('=CONCAT("Il a dit ""oui"";",A1)');
  });
  it("traduit les codes d'erreur", () => {
    expect(fr2en('=SI(A1=#NOM?;"x";#VALEUR!)')).toBe('=IF(A1=#NAME?,"x",#VALUE!)');
    expect(en2fr("=IFERROR(1/0,#NUM!)")).toBe("=SIERREUR(1/0;#NOMBRE!)");
  });
  it("ne confond pas une cellule et une fonction", () => {
    expect(en2fr("=LOG10(A1)+A1")).toBe("=LOG10(A1)+A1");
    expect(en2fr("=TRIM(A1)")).toBe("=SUPPRESPACE(A1)");
  });
  it("retire les préfixes internes _xlfn.", () => {
    expect(en2fr("=_xlfn.XLOOKUP(A1,B:B,C:C)")).toBe("=RECHERCHEX(A1;B:B;C:C)");
  });
  it("garde une formule incomplète", () => {
    expect(fr2en('=SOMME.SI(A2:A9;"Par')).toBe('=SUMIF(A2:A9,"Par');
  });
});

describe("notes", () => {
  it("liste les fonctions inconnues", () => {
    const t = translateFormula("=MAFONCTION(A1;2)+SOMME(B1)", "fr");
    expect(t.text).toBe("=MAFONCTION(A1,2)+SUM(B1)");
    expect(t.notes).toContainEqual({ kind: "unknown", names: ["MAFONCTION"] });
  });
  it("signale les formats de TEXTE, les matrices et les séparateurs mélangés", () => {
    expect(translateFormula('=TEXTE(A1;"jj/mm/aaaa")', "fr").notes.map((n) => n.kind)).toContain("textFormat");
    expect(translateFormula("=SOMME({1;2;3})", "fr").notes.map((n) => n.kind)).toContain("array");
    expect(translateFormula("=SOMME(A1,B1)", "fr").notes.map((n) => n.kind)).toContain("mixedSep");
  });
  it("aucun nom français ne désigne deux fonctions", () => {
    expect(translateFormula("=T.TEST(A1:A5;B1:B5;2;1)+TEST.STUDENT(A1:A5;B1:B5;2;1)", "fr").notes).toEqual([]);
  });
  it("recense les fonctions traduites", () => {
    expect(translateFormula("=SI(SOMME(A1:A3)>0;SOMME(A1);0)", "fr").functions)
      .toEqual([{ en: "IF", from: "SI", to: "IF" }, { en: "SUM", from: "SOMME", to: "SUM" }]);
  });
});

describe("détection de la langue", () => {
  it.each([
    ['=SOMME.SI(A2:A9;"Paris";C2:C9)', "fr"],
    ['=SUMIF(A2:A9,"Paris",C2:C9)', "en"],
    ["=SI(A1>0;1;0)", "fr"],
    ["=IF(A1>0,TRUE,FALSE)", "en"],
    ["=MAX(A1:A9)", null],                 // même nom dans les deux langues
    ["=ROUND(A1,2)", "en"],
  ])("%s → %s", (f, lang) => expect(detectLang(f)).toBe(lang));
});
