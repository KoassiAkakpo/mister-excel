import { describe, expect, it } from "vitest";
import { PLAYGROUNDS } from "../data/playgrounds";
import type { CellInit, Lang } from "../data/types";
import { astUses, createEngine, type RunResult, type Scalar, type SheetCtx } from "./engine";
import { canInsertRef, fnContext, tokenize } from "./highlight";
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
    ["=SI.ERREUR(C2/0;0)", "0"],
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
    expect(message("=SIERREUR(1;0)")).toMatch(/SI\.ERREUR/);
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
    ["=RECHERCHEX(1;A2:A9;C2:C9)", /pas encore la calculer/],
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
