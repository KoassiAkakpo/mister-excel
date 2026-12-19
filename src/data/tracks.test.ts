import { describe, expect, it } from "vitest";
import { BY_EN } from "../lib/functions";
import { challengeProgress, isPracticed } from "../playground/progress";
import { PLAYGROUNDS } from "./playgrounds";
import { TRACKS, trackStep } from "./tracks";

describe("parcours pratiques", () => {
  it("ont des identifiants uniques", () => {
    expect(new Set(TRACKS.map((t) => t.id)).size).toBe(TRACKS.length);
  });

  for (const tr of TRACKS) {
    it(`${tr.id} : chaque étape a une fiche et un bac à sable`, () => {
      for (const st of tr.steps) {
        expect(BY_EN[st.fn], st.fn).toBeDefined();
        expect(PLAYGROUNDS[st.fn], st.fn).toBeDefined();
        expect(st.learn.length).toBeGreaterThan(0);
      }
      expect(new Set(tr.steps.map((s) => s.fn)).size).toBe(tr.steps.length);
    });

    if (tr.compare) {
      it(`${tr.id} : le bilan a une case par colonne`, () => {
        for (const r of tr.compare!.rows) expect(r.cells.length).toBe(tr.compare!.cols.length);
      });
    }
  }

  it("retrouvent l'étape d'une fonction", () => {
    expect(trackStep("recherches", "MATCH")).toMatchObject({ index: 1 });
    expect(trackStep("recherches", "SUM")).toBeNull();
    expect(trackStep("inconnu", "MATCH")).toBeNull();
    expect(trackStep(null, "MATCH")).toBeNull();
  });

  it("comptent les défis sans le bonus", () => {
    const def = PLAYGROUNDS.XLOOKUP;
    const main = def.challenges.map((c, i) => (c.bonus ? -1 : i)).filter((i) => i >= 0);
    expect(challengeProgress("XLOOKUP", {})).toEqual({ done: 0, total: main.length });
    expect(challengeProgress("XLOOKUP", { XLOOKUP: main })).toEqual({ done: main.length, total: main.length });
    expect(isPracticed("XLOOKUP", { XLOOKUP: main })).toBe(true);
  });
});
