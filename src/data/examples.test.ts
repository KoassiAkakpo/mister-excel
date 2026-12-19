import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { isoSerial } from "../engine/dates";
import { parseArea, parseRef } from "../engine/refs";
import { CURATED } from "./curated";
import { GRIDS } from "./grids";
import type { CellInit, Example, ExampleGrid, Lang } from "./types";

/* Les mini-feuilles des exemples : chaque formule doit pointer vers ses données
   et, quand le moteur sait la calculer, donner le résultat affiché. */

/** Valeur d'une cellule pour le moteur : les dates "2026-12-19" deviennent des numéros de série, comme dans Excel. */
function pickCell(v: CellInit | undefined, lang: Lang): Scalar {
  const x = (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar;
  return typeof x === "string" ? (isoSerial(x) ?? x) : x;
}

function sheetOf(g: ExampleGrid, lang: Lang): SheetCtx {
  const at = parseRef(g.at)!;
  return {
    get: (c, r) => (c === at.c && r === at.r ? null : pickCell(g.rows[r - 1]?.[c - 1], lang)),
    isSelf: (c1, r1, c2, r2) => at.c >= c1 && at.c <= c2 && at.r >= r1 && at.r <= r2,
  };
}

const examplesOf = (en: string): Example[] => {
  const s = CURATED[en];
  return s ? [...s.examples, ...(s.advanced ? [s.advanced] : [])] : [];
};

const illustrated: [string, Example, ExampleGrid][] = Object.entries(GRIDS).flatMap(([en, gs]) =>
  examplesOf(en).map((x, i) => [`${en} exemple ${i + 1}`, x, gs[i]] as [string, Example, ExampleGrid]));

describe("mini-feuilles des exemples", () => {
  // Les grilles d'AUJOURDHUI et MAINTENANT ont été « calculées » le 19/12/2026 à 14:35.
  beforeAll(() => { vi.useFakeTimers({ toFake: ["Date"] }); vi.setSystemTime(new Date(2026, 11, 19, 14, 35)); });
  afterAll(() => { vi.useRealTimers(); });

  it("il y en a", () => expect(illustrated.length).toBeGreaterThan(0));

  // GRIDS suit l'ordre des exemples de CURATED : une grille en trop ou en moins décalerait tout.
  it("chaque exemple rédigé a exactement une grille", () => {
    for (const en of new Set([...Object.keys(CURATED), ...Object.keys(GRIDS)]))
      expect(GRIDS[en]?.length ?? 0, en).toBe(examplesOf(en).length);
  });

  for (const [name, x, g] of illustrated) {
    it(`${name} : le résultat a sa place`, () => {
      const at = parseRef(g.at)!;
      expect(at).not.toBeNull();
      expect(g.rows[0]?.length, "la ligne 1 porte les en-têtes").toBeGreaterThan(0);
      g.result.forEach((row, dr) => row.forEach((_, dc) => {
        const v = g.rows[at.r - 1 + dr]?.[at.c - 1 + dc];
        expect(v ?? null, `cellule déjà remplie sous le résultat (${dr}, ${dc})`).toBeNull();
      }));
      if (g.note) {
        // La note (environ 3 colonnes sur 2 lignes) ne doit cacher ni données ni résultat.
        const n = parseRef(g.noteAt ?? "")!;
        expect(n).not.toBeNull();
        for (let c = n.c; c < n.c + 3; c++) for (let r = n.r; r < n.r + 2; r++) {
          const inRes = c >= at.c && c < at.c + Math.max(...g.result.map((x) => x.length)) && r >= at.r && r < at.r + g.result.length;
          const v = g.rows[r - 1]?.[c - 1];
          expect(!inRes && (v === null || v === undefined), `la note recouvre ${String.fromCharCode(64 + c)}${r}`).toBe(true);
        }
      }
    });

    it(`${name} : chaque référence pointe vers des données`, () => {
      // Utile surtout quand le moteur ne calcule pas la fonction : une cellule décalée passerait inaperçue.
      for (const lang of ["fr", "en"] as const) {
        const f = x.formula[lang === "fr" ? 0 : 1].replace(/"[^"]*"/g, '""');
        for (const m of f.matchAll(/\$?([A-Z]{1,2})\$?(\d+)(?::\$?([A-Z]{1,2})\$?(\d+))?/g)) {
          const a = parseArea(m[0].replace(/\$/g, ""))!;
          let filled = false;
          for (let c = a.c1; c <= a.c2; c++) for (let r = a.r1; r <= a.r2; r++) {
            const v = g.rows[r - 1]?.[c - 1];
            if (v !== null && v !== undefined && v !== "") filled = true;
          }
          expect(filled, `${m[0]} est vide (${lang})`).toBe(true);
        }
      }
    });

    for (const lang of ["fr", "en"] as const) {
      it.skipIf(g.check === false)(`${name} (${lang}) : la formule se lit et donne le résultat affiché`, () => {
        const out = createEngine(lang).run(x.formula[lang === "fr" ? 0 : 1], sheetOf(g, lang));
        expect(out.kind, "erreur de syntaxe").not.toBe("syntax");
        if (out.kind === "error") {
          // SOON : fonction connue mais pas encore calculée par le moteur.
          expect(out.err.code, out.err.code === "NAME" ? "nom de fonction inconnu" : "la formule renvoie une erreur").toBe("SOON");
          return;
        }
        if (out.kind !== "value") return;
        expect(g.result.length === 1 && g.result[0].length === 1, "le moteur ne renvoie qu'une valeur").toBe(true);
        const want = pickCell(g.result[0][0], lang);
        if (typeof want === "number") expect(out.v).toBeCloseTo(want, 6);
        else expect(out.v).toBe(want);
      });
    }
  }
});
