import { describe, expect, it } from "vitest";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { translateFormula } from "../engine/translate";
import { diagnose, ENGINE_ERROR } from "../lib/decode";
import { BY_EN } from "../lib/functions";
import { DEMO_ROWS, ERRORS } from "./errors";
import type { Lang } from "./types";

const sheet = (lang: Lang): SheetCtx => ({
  get: (c, r) => { const v = DEMO_ROWS[r - 1]?.[c - 1]; return (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar; },
  isSelf: () => false,
});

describe("les exemples des fiches disent vrai", () => {
  for (const err of ERRORS) {
    err.cases.forEach((c, i) => {
      if (!c.formula || !c.fix) return;
      for (const [k, lang] of [[0, "fr"], [1, "en"]] as const) {
        it(`${err.id} cas ${i + 1} (${lang})`, () => {
          const eng = createEngine(lang);
          const bad = eng.run(c.formula![k], sheet(lang));
          expect(bad.kind).toBe("error");
          if (bad.kind === "error") expect(ENGINE_ERROR[bad.err.code]).toBe(err.id);
          expect(eng.run(c.fix![k], sheet(lang)).kind).toBe("value");
        });
      }
    });
  }
  it("chaque fonction liée existe", () => {
    for (const err of ERRORS) for (const en of err.fns) expect(BY_EN[en], `${err.id} : ${en}`).toBeDefined();
  });
});

describe("décodeur", () => {
  const ids = (q: string, lang: Lang = "fr") => diagnose(q, lang).errors;
  const kinds = (q: string, lang: Lang = "fr") => diagnose(q, lang).findings.map((f) => f.kind);
  it("reconnaît les codes, en français ou en anglais, avec ou sans #", () => {
    expect(ids("#N/A")).toEqual(["na"]);
    expect(ids("n/a")).toEqual(["na"]);
    expect(ids("#VALUE!")).toEqual(["value"]);
    expect(ids("#valeur")).toEqual(["value"]);
    expect(ids("Ma cellule affiche #NOM?")).toEqual(["name"]);
    expect(ids("div/0")).toEqual(["div0"]);
    expect(ids("#SPILL!")).toEqual(["spill"]);
    expect(ids("########")).toEqual(["hash"]);
    expect(ids("bonjour")).toEqual([]);
  });
  it("ne prend pas un texte entre guillemets pour une erreur", () => expect(ids('=SI(A1="N/A";0;1)')).toEqual([]));
  it("signale RECHERCHEV sans FAUX et EQUIV sans 0", () => {
    expect(kinds("=RECHERCHEV(A2;Produits!A:C;3)")).toEqual(["vlookupExact"]);
    expect(kinds("=RECHERCHEV(A2;Produits!A:C;3;FAUX)")).toEqual([]);
    expect(kinds("=MATCH(A2,B:B)", "en")).toEqual(["matchExact"]);
  });
  it("signale une fonction écrite dans l'autre langue", () => {
    const d = diagnose("=SUM(B2:B10)", "fr");
    expect(d.findings).toEqual([{ kind: "otherLang", raw: "SUM", right: "SOMME" }]);
    expect(d.errors).toEqual(["name"]);
    expect(diagnose("=SOMME(B2:B10)", "en").findings).toEqual([{ kind: "otherLang", raw: "SOMME", right: "SUM" }]);
    expect(kinds("=TRIM(B2:B6;0,05;0,08)")).toEqual([]); // TRIM est aussi un vrai nom français (MIRR)
  });
  it("signale le texte sans guillemets et les fautes de frappe", () => {
    expect(kinds("=NB.SI(A2:A9;Paris)")).toEqual(["name"]);
    expect(diagnose("=SOMM(A1:A3)", "fr").findings[0]).toMatchObject({ kind: "name", msg: expect.stringMatching(/SOMME \?/) });
  });
  it("signale une syntaxe fausse, mais pas une formule en cours de frappe", () => {
    expect(kinds("=SOMME(A1,A2)")).toEqual(["syntax"]);
    expect(kinds("=SOMME(A1;")).toEqual([]);
  });
  it("liste les fonctions de la formule", () =>
    expect(diagnose('=SIERREUR(RECHERCHEV(A2;B:C;2;FAUX);"")', "fr").functions).toEqual(["IFERROR", "VLOOKUP"]));
});

describe("références d'un vrai classeur", () => {
  it("retire les noms de feuille et ramène les colonnes entières à une plage", async () => {
    const { localizeRefs } = await import("../lib/decode");
    expect(localizeRefs("=RECHERCHEV(A2;Produits!A:C;3)")).toBe("=RECHERCHEV(A2;A1:C2;3)");
    expect(localizeRefs("=SOMME('Ventes 2024'!$B:$B)")).toBe("=SOMME(B1:B2)");
    expect(localizeRefs('=NB.SI(Feuil1!A2:A9;"Feuil1!A:B")')).toBe('=NB.SI(A2:A9;"Feuil1!A:B")');
    expect(localizeRefs("=SOMME(A2:B5)")).toBe("=SOMME(A2:B5)");
    expect(localizeRefs("=SI(ESTERREUR(A1);#VALEUR!;A1)")).toBe("=SI(ESTERREUR(A1);#VALEUR!;A1)");
  });
});

describe("traduction des nouveaux codes d'erreur", () => {
  it("#PROPAGATION! ↔ #SPILL!", () => {
    expect(translateFormula("=SIERREUR(A1;#PROPAGATION!)", "fr").text).toBe("=IFERROR(A1,#SPILL!)");
    expect(translateFormula("=IFERROR(A1,#SPILL!)", "en").text).toBe("=SIERREUR(A1;#PROPAGATION!)");
  });
});
