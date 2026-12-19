import { describe, expect, it } from "vitest";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { cellKey, parseRef } from "../engine/refs";
import { PLAYGROUNDS } from "./playgrounds";
import type { CellInit, Lang } from "./types";

/** La feuille d'un bac à sable, avec éventuellement des cellules remplacées (comme les contrôles d'un défi). */
function sheetOf(en: string, lang: Lang, over: Record<string, CellInit> = {}): SheetCtx {
  const pg = PLAYGROUNDS[en], res = parseRef(pg.result)!;
  const val = (v: CellInit | undefined): Scalar => (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar;
  return {
    get: (c, r) => {
      if (c === res.c && r === res.r) return null;
      const k = cellKey(c, r);
      return val(k in over ? over[k] : pg.rows[r - 1]?.[c - 1]);
    },
    isSelf: (c1, r1, c2, r2) => res.c >= c1 && res.c <= c2 && res.r >= r1 && res.r <= r2,
  };
}
const value = (en: string, f: string, lang: Lang, over?: Record<string, CellInit>) => {
  const out = createEngine(lang).run(f, sheetOf(en, lang, over));
  return out.kind === "value" ? out.v : out.kind;
};

describe("chaque défi a une solution qui se calcule, dans les deux langues", () => {
  for (const [en, pg] of Object.entries(PLAYGROUNDS)) {
    pg.challenges.forEach((ch, i) => {
      it(`${en} défi ${i + 1}`, () => {
        for (const over of [{}, ...(ch.probes ?? [])]) {
          const fr = value(en, ch.solution[0], "fr", over), enV = value(en, ch.solution[1], "en", over);
          expect(["string", "number"]).toContain(typeof fr);
          expect(typeof enV).toBe(typeof fr);
          if (typeof fr === "number") expect(enV).toBe(fr);
        }
      });
    });
  }
});

describe("résultats attendus", () => {
  const sol = (en: string) => PLAYGROUNDS[en].challenges.map((c) => value(en, c.solution[0], "fr"));
  it("NB.SI", () => expect(sol("COUNTIF")).toEqual([3, 4, 8, 4, 5]));
  it("SI", () => expect(sol("IF")).toEqual(["Admis", 12, "Bien", "Admis", "RAS"]));
});

describe("les contrôles attrapent les conditions fausses qui tombent juste", () => {
  /** Vrai si la formule donne le même résultat que la solution sur la feuille ET sur chaque contrôle. */
  const passes = (i: number, f: string) => {
    const ch = PLAYGROUNDS.IF.challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value("IF", f, "fr", o) === value("IF", ch.solution[0], "fr", o));
  };
  it("seuil strict au lieu de « au moins »", () => {
    expect(value("IF", '=SI(B2>10;"Admis";"Refusé")', "fr")).toBe("Admis");
    expect(passes(0, '=SI(B2>10;"Admis";"Refusé")')).toBe(false);
    expect(passes(0, '=SI(B2<10;"Refusé";"Admis")')).toBe(true);
  });
  it("réponse écrite en dur", () => expect(passes(0, '=SI(VRAI;"Admis";"Refusé")')).toBe(false));
  it("SI imbriqués dans le mauvais ordre", () =>
    expect(passes(2, '=SI(B2>=12;"Bien";SI(B2>=16;"Très bien";"Passable"))')).toBe(false));
  it("OU au lieu de ET", () => expect(passes(3, '=SI(OU(B2>=10;C2<=3);"Admis";"Refusé")')).toBe(false));
  it("une autre écriture juste est acceptée", () => expect(passes(1, "=B2+SI(B2<10;1;0)")).toBe(true));
});
