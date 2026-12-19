import { describe, expect, it } from "vitest";
import { isoSerial } from "../engine/dates";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { cellKey, parseRef } from "../engine/refs";
import { merge, parseFile, toFile } from "../lib/progressFile";
import { isPracticed } from "../playground/progress";
import { FINALS, finalKey } from "./finals";
import { TRACKS } from "./tracks";
import type { CellInit, Lang } from "./types";

/* Les défis finaux des parcours : mêmes règles que les bacs à sable. */

function sheetOf(id: string, lang: Lang, over: Record<string, CellInit> = {}): SheetCtx {
  const f = FINALS[id], res = parseRef(f.result)!;
  const val = (v: CellInit | undefined): Scalar => {
    const x = (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar;
    return typeof x === "string" ? (isoSerial(x) ?? x) : x;
  };
  return {
    get: (c, r) => {
      if (c === res.c && r === res.r) return null;
      const k = cellKey(c, r);
      return val(k in over ? over[k] : f.rows[r - 1]?.[c - 1]);
    },
    isSelf: (c1, r1, c2, r2) => res.c >= c1 && res.c <= c2 && res.r >= r1 && res.r <= r2,
  };
}
const value = (id: string, f: string, lang: Lang, over?: Record<string, CellInit>) => {
  const out = createEngine(lang).run(f, sheetOf(id, lang, over));
  return out.kind === "value" ? out.v : out.kind === "error" ? `#${out.err.code}` : out.kind;
};
/** La formule donne-t-elle le même résultat que la solution, sur la feuille et sur chaque contrôle ? */
const passes = (id: string, i: number, f: string) => {
  const ch = FINALS[id].challenges[i];
  return [{}, ...(ch.probes ?? [])].every((o) => value(id, f, "fr", o) === value(id, ch.solution[0], "fr", o));
};

describe("défis finaux", () => {
  it("chaque parcours a le sien", () => {
    expect(Object.keys(FINALS).sort()).toEqual(TRACKS.map((t) => t.id).sort());
  });

  for (const [id, f] of Object.entries(FINALS)) {
    f.challenges.forEach((ch, i) => {
      it(`${id} défi ${i + 1} : la solution se calcule dans les deux langues`, () => {
        for (const over of [{}, ...(ch.probes ?? [])]) {
          const fr = value(id, ch.solution[0], "fr", over), en = value(id, ch.solution[1], "en", over);
          expect(fr).not.toBe("syntax");
          expect(typeof en).toBe(typeof fr);
          if (typeof fr === "number" || String(fr).startsWith("#")) expect(en).toBe(fr);
          if (Object.keys(over).length === 0) expect(String(fr)).not.toMatch(/^#/);
        }
      });
    });
    // Un défi final mélange les fonctions : au moins deux défis principaux, et pas tous avec la même.
    it(`${id} : au moins 3 défis principaux`, () => expect(f.challenges.filter((c) => !c.bonus).length).toBeGreaterThanOrEqual(3));
  }

  const d = (iso: string) => isoSerial(iso);
  const sol = (id: string) => FINALS[id].challenges.map((c) => value(id, c.solution[0], "fr"));
  it("résultats attendus", () => {
    expect(sol("conditions")).toEqual([121000, 2, "Objectif atteint", 33200]);
    expect(sol("texte")).toEqual(["Aminata Diop", 2026, "771234567", "Aminata"]);
    expect(sol("recherches")).toEqual([6500, "P-105", "Stylo bleu", 78000]);
    expect(sol("erreurs")).toEqual(["Pas d'objectif", 95, "À saisir"]);
    expect(sol("dates")).toEqual([7, d("2026-12-31"), 13, 28]);
  });

  it("les contrôles attrapent les raccourcis", () => {
    expect(passes("conditions", 0, '=SOMME.SI(B2:B9;"Dakar";D2:D9)')).toBe(false);
    expect(passes("conditions", 2, '=SI(SOMME.SI(A2:A9;"Awa Diop";D2:D9)>120000;"Objectif atteint";"À encourager")')).toBe(false);
    expect(passes("texte", 1, "=CNUM(STXT(B2;5;4))")).toBe(false);
    expect(passes("texte", 0, "=NOMPROPRE(A2)")).toBe(false);
    expect(passes("recherches", 0, "=6500")).toBe(false);
    // Une autre bonne méthode passe aussi.
    expect(passes("recherches", 0, "=RECHERCHEV(F2;A2:D7;3;FAUX)")).toBe(true);
    expect(passes("recherches", 1, "=RECHERCHEX(F3;B2:B7;A2:A7)")).toBe(true);
    // SIERREUR cache le #DIV/0! d'un objectif effacé : ESTNUM le laisse voir.
    expect(passes("erreurs", 2, '=SIERREUR(C4/B4;"À saisir")')).toBe(false);
    expect(passes("dates", 0, "=ENT((DATE(2026;12;31)-C2)/365)")).toBe(false);
    expect(passes("dates", 2, "=NB.JOURS.OUVRES(C3;FIN.MOIS(C3;0))")).toBe(false);
  });

  it("la progression d'un défi final compte et survit à l'export", () => {
    const key = finalKey("erreurs");
    expect(isPracticed(key, { [key]: [0, 1] })).toBe(false);
    expect(isPracticed(key, { [key]: [0, 1, 2] })).toBe(true);
    const back = parseFile(toFile({ favs: [], seen: [], solved: { [key]: [0, 2, 99] } }))!;
    expect(back.solved[key]).toEqual([0, 2]);
    expect(merge({ favs: [], seen: [], solved: {} }, back).solved[key]).toEqual([0, 2]);
  });
});
