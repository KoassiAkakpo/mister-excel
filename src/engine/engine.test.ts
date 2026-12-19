import { describe, expect, it } from "vitest";
import { PLAYGROUNDS } from "../data/playgrounds";
import type { CellInit, Lang } from "../data/types";
import { astUses, createEngine, type RunResult, type Scalar, type SheetCtx } from "./engine";
import { canInsertRef, fnContext, tokenize } from "./highlight";
import { isoSerial } from "./dates";
import { parseRef } from "./refs";

/** La feuille du bac à sable SOMME.SI, résultat en D2. */
function sumifSheet(lang: Lang): SheetCtx {
  const pg = PLAYGROUNDS.SUMIF, res = parseRef(pg.result)!;
  const val = (v: CellInit | undefined): Scalar => (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar;
  return {
    get: (c, r) => (c === res.c && r === res.r ? null : val(pg.rows[r - 1]?.[c - 1])),
    isSelf: (c1, r1, c2, r2) => res.c >= c1 && res.c <= c2 && res.r >= r1 && res.r <= r2,
  };
}
const show = (out: RunResult, lang: Lang) => {
  const eng = createEngine(lang);
  if (out.kind === "value") return eng.fmt(out.v);
  if (out.kind === "error") return eng.errLabel(out.err.code);
  return out.kind;
};
const calc = (f: string, lang: Lang = "fr") => show(createEngine(lang).run(f, sumifSheet(lang)), lang);
const message = (f: string, lang: Lang = "fr") => {
  const out = createEngine(lang).run(f, sumifSheet(lang));
  return out.kind === "syntax" ? out.msg : out.kind === "error" ? createEngine(lang).errMsg(out.err) : "";
};

describe("solutions des défis SOMME.SI", () => {
  const expected = [3260, 2780, 3880, 4170, 3960];
  for (const lang of ["fr", "en"] as const) {
    it(`donne les bons totaux en ${lang}`, () => {
      PLAYGROUNDS.SUMIF.challenges.forEach((ch, i) => {
        const out = createEngine(lang).run(ch.solution[lang === "fr" ? 0 : 1], sumifSheet(lang));
        expect(out.kind === "value" && out.v).toBe(expected[i]);
        expect(out.kind === "value" && astUses(out.ast, "SUMIF")).toBe(true);
      });
    });
  }
});

describe("calculs", () => {
  it.each([
    ['=SOMME.SI(A2:A9;"paris";C2:C9)', "3 260"],   // critère insensible à la casse
    ['=SOMME.SI(A2:A9;"Paris";C2)', "3 260"],      // C2 agrandi comme dans Excel
    ["=SOMME(C2:C9)", "7 430"],
    ["=1,5+2", "3,5"],
    ['=SI(C2>1000;"gros";"petit")', "gros"],
    ['=NB.SI(B2:B9;"C*")', "5"],
    ['=SOMME.SI.ENS(C2:C9;A2:A9;"Paris";B2:B9;"Thé")', "1 530"],
    ['=MOYENNE.SI(A2:A9;"Lyon";C2:C9)', "820"],
    ["=SIERREUR(C2/0;0)", "0"],
    ['="Total "&SOMME(C2:C9)', "Total 7430"],
  ])("%s → %s", (f, v) => expect(calc(f).replace(/\u202f/g, " ")).toBe(v));

  it("calcule en anglais", () => {
    expect(calc('=SUMIF(A2:A9,"Paris",C2:C9)', "en")).toBe("3,260");
    expect(calc("=1.5+2", "en")).toBe("3.5");
  });

  it("accepte les noms anglais en mode français", () => {
    expect(calc('=SUMIF(A2:A9;"Paris";C2:C9)').replace(/\u202f/g, " ")).toBe("3 260");
  });
});

describe("erreurs pédagogiques", () => {
  it("signale le mauvais séparateur", () => {
    expect(message('=SOMME.SI(A2:A9,"Paris",C2:C9)')).toMatch(/point-virgule/);
    expect(message('=SUMIF(A2:A9;"Paris";C2:C9)', "en")).toMatch(/commas/);
  });
  it("repère le texte sans guillemets", () => {
    expect(calc("=SOMME.SI(A2:A9;Paris;C2:C9)")).toBe("#NOM?");
    expect(message("=SOMME.SI(A2:A9;Paris;C2:C9)")).toMatch(/guillemets/);
  });
  it("propose le bon nom de fonction", () => {
    expect(message('=SOMMESI(A2:A9;"Paris";C2:C9)')).toMatch(/SOMME\.SI \?/);
    expect(message("=SIEREUR(1;0)")).toMatch(/SIERREUR \?/);
  });
  it("distingue formule inachevée et formule fausse", () => {
    const eng = createEngine("fr"), sheet = sumifSheet("fr");
    expect(eng.run('=SOMME.SI(A2:A9;"Paris";C2:C9', sheet)).toMatchObject({ kind: "syntax", incomplete: true });
    expect(eng.run('=SOMME.SI(A2:A9;"Paris', sheet)).toMatchObject({ kind: "syntax", incomplete: true });
    expect(eng.run('=SOMME.SI(A2:A9;"Paris";C2:C9))', sheet)).toMatchObject({ kind: "syntax", incomplete: false });
  });
  it.each([
    ["SOMME.SI(A2:A9)", /commence toujours par le signe =/],
    ["=SOMME.SI(A2:A9)", /au moins 2 arguments/],
    ['=SOMME.SI (A2:A9;"Paris";C2:C9)', /Pas d'espace/],
    ["=D2+1", /circulaire/],
    ["=SOMME(C2:D9)", /circulaire/],
    ["=A2:A9", /toute une plage/],
    ['=MOYENNE.SI.ENS(C2:C9;A2:A9;"Paris")', /pas encore la calculer/],
  ])("%s", (f, re) => expect(message(f)).toMatch(re));
  it("affiche les codes d'erreur Excel", () => {
    expect(calc("=C2/0")).toBe("#DIV/0!");
    expect(calc("=C2/0", "en")).toBe("#DIV/0!");
    expect(calc("=Paris", "en")).toBe("#NAME?");
  });
});

describe("barre de formule", () => {
  it("colore chaque référence une fois, sans confondre LOG10 avec une cellule", () => {
    expect(tokenize('=SOMME.SI(A2:A9;"Paris";C2:C9)+A2:A9').refs.map((r) => r.key)).toEqual(["A2:A9", "C2:C9"]);
    expect(tokenize("=LOG10(A2)").refs.map((r) => r.key)).toEqual(["A2"]);
  });
  it("trouve l'argument sous le curseur, en ignorant les ; dans le texte", () => {
    const f = '=SOMME.SI(A2:A9;"a;b";';
    expect(fnContext(f, f.length, "fr")).toEqual({ name: "SOMME.SI", arg: 2 });
  });
  it("sait quand un clic sur la feuille insère une référence", () => {
    expect(canInsertRef("=SOMME.SI(", 10)).toBe(true);
    expect(canInsertRef("=SOMME.SI(A2", 12)).toBe(false);
  });
});

describe("RECHERCHEV et RECHERCHEX", () => {
  /* Feuille SOMME.SI : A Ville, B Produit, C Montant (lignes 2 à 9). */
  it("RECHERCHEV exacte, approchée, et 4e argument vide", () => {
    expect(calc('=RECHERCHEV("Lille";A2:C9;3;FAUX)')).toBe("610");
    expect(calc('=RECHERCHEV("Lille";A2:C9;3;)')).toBe("610");
    expect(calc('=RECHERCHEV("lyon";A2:C9;2;0)')).toBe("Thé");
    expect(calc('=RECHERCHEV("Ly*";A2:C9;3;FAUX)')).toBe("840");
    expect(calc('=RECHERCHEV("Nice";A2:C9;3;FAUX)')).toBe("#N/A");
    expect(message('=RECHERCHEV("Nice";A2:C9;3;FAUX)')).toMatch(/« Nice » est introuvable dans A2:A9/);
    expect(calc('=RECHERCHEV("Lille";A2:C9;4;FAUX)')).toBe("#REF!");
    expect(message('=RECHERCHEV("Lille";A2:C9;4;FAUX)')).toMatch(/n'a que 3 colonne/);
  });
  it("RECHERCHEV approchée : la dernière valeur inférieure ou égale", () => {
    expect(calc("=RECHERCHEV(1000;C2:C3;1)")).toBe("840"); // C2:C3 = 1250, 840 : 840 est la seule valeur ≤ 1000
    expect(calc("=RECHERCHEV(500;C2:C3;1)")).toBe("#N/A");
    expect(message("=RECHERCHEV(500;C2:C3;1)")).toMatch(/inférieure ou égale à 500/);
  });
  it("RECHERCHEX : valeur, gauche, introuvable, dernier, jokers", () => {
    expect(calc('=RECHERCHEX("Lille";A2:A9;C2:C9)')).toBe("610");
    expect(calc('=RECHERCHEX(610;C2:C9;A2:A9)')).toBe("Lille");
    expect(calc('=RECHERCHEX("Nice";A2:A9;C2:C9;"Aucune")')).toBe("Aucune");
    expect(calc('=RECHERCHEX("Nice";A2:A9;C2:C9)')).toBe("#N/A");
    expect(calc('=RECHERCHEX("Paris";A2:A9;C2:C9;;;-1)')).toBe("480");
    expect(calc('=RECHERCHEX("Li*";A2:A9;C2:C9;;2)')).toBe("610");
    expect(calc('=RECHERCHEX("Li*";A2:A9;C2:C9)')).toBe("#N/A");
    expect(calc('=RECHERCHEX(900;C2:C9;A2:A9;;-1)')).toBe("Lyon");
    expect(calc('=RECHERCHEX(900;C2:C9;A2:A9;;1)')).toBe("Lyon");
    expect(calc('=RECHERCHEX(1000;C2:C9;A2:A9;;1)')).toBe("Lille");
  });
  it("RECHERCHEX : tailles incompatibles, et SOMME de la ligne renvoyée", () => {
    expect(calc('=RECHERCHEX("Lille";A2:A9;C2:C5)')).toBe("#VALEUR!");
    expect(calc('=SOMME(RECHERCHEX("Lyon";A2:A9;A2:C9))')).toBe("840");
    expect(calc("=XLOOKUP(\"Lille\",A2:A9,C2:C9)", "en")).toBe("610");
  });
  it("SOMME.SI.ENS écrite dans l'ordre de SOMME.SI", () => {
    expect(message('=SOMME.SI.ENS(A2:A9;"Paris";C2:C9)')).toMatch(/la plage à additionner vient en premier/);
  });
});

describe("INDEX, EQUIV et ESTNUM", () => {
  /* Feuille SOMME.SI : A Ville, B Produit, C Montant (lignes 2 à 9). */
  it("EQUIV exacte, jokers, introuvable", () => {
    expect(calc('=EQUIV("Lille";A2:A9;0)')).toBe("4");
    expect(calc('=EQUIV("ly*";A2:A9;0)')).toBe("2");
    expect(calc('=EQUIV("Nice";A2:A9;0)')).toBe("#N/A");
    expect(message('=EQUIV("Nice";A2:A9;0)')).toMatch(/« Nice » est introuvable dans A2:A9/);
    expect(calc('=EQUIV("Paris";A2:C9;0)')).toBe("#N/A");
  });
  it("INDEX : colonne, tableau, ligne entière, hors limites", () => {
    expect(calc("=INDEX(C2:C9;3)")).toBe("1\u202f530");
    expect(calc("=INDEX(A2:C9;3;2)")).toBe("Thé");
    expect(calc("=INDEX(A1:C1;2)")).toBe("Produit");
    expect(calc("=SOMME(INDEX(C2:C9;0))")).toBe("7\u202f430");
    expect(calc("=INDEX(A2:C9;3)")).toBe("#VALEUR!");
    expect(calc("=INDEX(A2:C9;9;1)")).toBe("#REF!");
    expect(message("=INDEX(A2:C9;9;1)")).toMatch(/n'a que 8 ligne/);
  });
  it("INDEX + EQUIV", () => {
    expect(calc('=INDEX(C2:C9;EQUIV("Lille";A2:A9;0))')).toBe("610");
    expect(calc('=INDEX(A2:A9;EQUIV(MAX(C2:C9);C2:C9;0))')).toBe("Paris");
    expect(calc('=INDEX(C2:C9,MATCH("Lille",A2:A9,0))', "en")).toBe("610");
  });
  it("ESTNUM, ESTNA, ESTERREUR attrapent l'erreur de leur argument", () => {
    expect(calc('=ESTNUM(EQUIV("Nice";A2:A9;0))')).toBe("FAUX");
    expect(calc('=ESTNA(EQUIV("Nice";A2:A9;0))')).toBe("VRAI");
    expect(calc("=ESTERREUR(1/0)")).toBe("VRAI");
    expect(calc("=ESTTEXTE(A2)")).toBe("VRAI");
  });
});

describe("plages de tailles différentes", () => {
  it("SOMME.SI.ENS renvoie #VALEUR! au lieu de planter", () => {
    expect(calc('=SOMME.SI.ENS(C2:C9;A2:A5;"Paris")')).toBe("#VALEUR!");
    expect(calc('=SOMME.SI.ENS(C2:C3;A2:A9;"Paris")')).toBe("#VALEUR!");
    expect(message('=SOMME.SI.ENS(C2:C9;A2:A5;"Paris")')).toMatch(/même taille/);
  });
});


describe("dates (numéros de série d'Excel)", () => {
  const n = (f: string, lang: Lang = "fr") => {
    const out = createEngine(lang).run(f, { get: () => null, isSelf: () => false });
    return out.kind === "value" ? out.v : out.kind === "error" ? `#${out.err.code}` : out.kind;
  };
  it("le calendrier d'Excel, faux 29/02/1900 compris", () => {
    expect(n("=DATE(1900;1;1)")).toBe(1);
    expect(n("=DATE(1900;2;28)")).toBe(59);
    expect(n("=DATE(1900;3;1)")).toBe(61);
    expect(n("=DATE(2026;12;19)")).toBe(46375);
    expect(isoSerial("2026-12-19T12:00")).toBe(46375.5);
  });
  it("DATE déborde comme Excel", () => {
    expect(n("=DATE(2026;13;1)")).toBe(isoSerial("2027-01-01"));
    expect(n("=DATE(2026;3;0)")).toBe(isoSerial("2026-02-28"));
    expect(n("=DATE(26;1;1)")).toBe(isoSerial("1926-01-01"));
    expect(n("=DATE(10000;1;1)")).toBe("#NUM");
  });
  it("une date tapée se lit selon la langue", () => {
    expect(createEngine("fr").parseCell("19/12/2026")).toBe(46375);
    expect(createEngine("en").parseCell("12/19/2026")).toBe(46375);
    expect(createEngine("fr").parseCell("31/02/2026")).toBe("31/02/2026");
    expect(createEngine("fr").fmtDate(46375)).toBe("19/12/2026");
    expect(createEngine("en").fmtDate(46375)).toBe("12/19/2026");
    expect(n('=ANNEE("19/12/2026")')).toBe(2026);
  });
  it("ANNEE, MOIS, JOUR, JOURSEM", () => {
    expect([n("=ANNEE(46375)"), n("=MOIS(46375)"), n("=JOUR(46375)")]).toEqual([2026, 12, 19]);
    expect(n("=JOURSEM(46375)")).toBe(7); // un samedi
    expect(n("=JOURSEM(46375;2)")).toBe(6);
    expect(n("=JOURSEM(1)")).toBe(1); // le 01/01/1900 d'Excel est un dimanche
  });
  it("DATEDIF et ses unités", () => {
    const d = (u: string) => n(`=DATEDIF(DATE(2019;2;15);DATE(2026;12;14);"${u}")`);
    expect([d("Y"), d("M"), d("YM"), d("MD"), d("D")]).toEqual([7, 93, 9, 29, 2859]);
    expect(n('=DATEDIF(DATE(2026;12;31);DATE(2026;1;1);"Y")')).toBe("#NUM");
    expect(n('=DATEDIF(DATE(2026;1;1);DATE(2026;12;31);"X")')).toBe("#NUM");
  });
  it("FIN.MOIS, MOIS.DECALER, JOURS", () => {
    expect(n("=FIN.MOIS(DATE(2028;2;10);0)")).toBe(isoSerial("2028-02-29"));
    expect(n("=FIN.MOIS(DATE(2026;12;5);-1)")).toBe(isoSerial("2026-11-30"));
    expect(n("=MOIS.DECALER(DATE(2027;1;31);1)")).toBe(isoSerial("2027-02-28"));
    expect(n("=JOURS(DATE(2027;1;1);DATE(2026;12;19))")).toBe(13);
  });
  it("ENT, TRONQUE, ARRONDI.SUP, ARRONDI.INF, MOD", () => {
    expect([n("=ENT(2,7)"), n("=ENT(-2,5)"), n("=TRONQUE(-2,5)"), n("=TRONQUE(3,14159;2)")]).toEqual([2, -3, -2, 3.14]);
    expect([n("=ARRONDI.SUP(2,1;0)"), n("=ARRONDI.INF(2,9;0)"), n("=ARRONDI.SUP(-2,1;0)")]).toEqual([3, 2, -3]);
    expect([n("=MOD(10;3)"), n("=MOD(-3;2)"), n("=MOD(5;0)")]).toEqual([1, 1, "#DIV0"]);
    expect(n("=ENT((DATE(2026;12;19)-DATE(1990;5;14))/365)")).toBe(36);
  });
  it("week-ends personnalisés (.INTL)", () => {
    const dec = (w: string) => n(`=NB.JOURS.OUVRES.INTL(DATE(2026;12;1);DATE(2026;12;31)${w})`);
    expect([dec(""), dec(";1"), dec(";11"), dec(';"0000011"'), dec(';"0001111"'), dec(";;DATE(2026;12;25)")]).toEqual([23, 23, 27, 23, 14, 22]);
    expect(dec(";0000011")).toBe(27); // sans guillemets : le nombre 11, dimanche seul
    expect([dec(";8"), dec(';"1111111"'), dec(';"7"')]).toEqual(["#NUM", "#VALUE", "#VALUE"]);
    expect(n("=SERIE.JOUR.OUVRE.INTL(DATE(2026;12;17);1;7)")).toBe(isoSerial("2026-12-20")); // jeudi → dimanche
  });
  it("jours ouvrés", () => {
    expect(n("=NB.JOURS.OUVRES(DATE(2026;12;1);DATE(2026;12;31))")).toBe(23);
    expect(n("=NB.JOURS.OUVRES(DATE(2026;12;31);DATE(2026;12;1))")).toBe(-23);
    expect(n("=SERIE.JOUR.OUVRE(DATE(2026;12;18);1)")).toBe(isoSerial("2026-12-21")); // vendredi → lundi
    expect(n("=SERIE.JOUR.OUVRE(DATE(2026;12;21);-1)")).toBe(isoSerial("2026-12-18"));
  });
});
