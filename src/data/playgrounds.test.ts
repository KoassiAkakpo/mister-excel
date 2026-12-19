import { describe, expect, it } from "vitest";
import { createEngine, type Scalar, type SheetCtx } from "../engine/engine";
import { isoSerial } from "../engine/dates";
import { cellKey, parseRef } from "../engine/refs";
import { PLAYGROUND_IDS } from "./playgroundIds";
import { PLAYGROUNDS } from "./playgrounds";
import type { CellInit, Lang } from "./types";

/** La feuille d'un bac à sable, avec éventuellement des cellules remplacées (comme les contrôles d'un défi). */
function sheetOf(en: string, lang: Lang, over: Record<string, CellInit> = {}): SheetCtx {
  const pg = PLAYGROUNDS[en], res = parseRef(pg.result)!;
  const val = (v: CellInit | undefined): Scalar => {
    const x = (Array.isArray(v) ? v[lang === "fr" ? 0 : 1] : (v ?? null)) as Scalar;
    return typeof x === "string" ? (isoSerial(x) ?? x) : x;
  };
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
  return out.kind === "value" ? out.v : out.kind === "error" ? `#${out.err.code}` : out.kind;
};

const noProbe: Record<string, CellInit> = {};

describe("chaque défi a une solution qui se calcule, dans les deux langues", () => {
  for (const [en, pg] of Object.entries(PLAYGROUNDS)) {
    pg.challenges.forEach((ch, i) => {
      it(`${en} défi ${i + 1}`, () => {
        for (const over of [noProbe, ...(ch.probes ?? [])]) {
          const fr = value(en, ch.solution[0], "fr", over), enV = value(en, ch.solution[1], "en", over);
          expect(["string", "number"]).toContain(typeof fr);
          expect(fr).not.toBe("syntax");
          expect(typeof enV).toBe(typeof fr);
          if (typeof fr === "number" || String(fr).startsWith("#")) expect(enV).toBe(fr);
          // Hors contrôles, la solution doit donner une vraie valeur, pas une erreur.
          if (over === noProbe) expect(String(fr)).not.toMatch(/^#/);
        }
      });
    });
  }
});

describe("résultats attendus", () => {
  const sol = (en: string) => PLAYGROUNDS[en].challenges.map((c) => value(en, c.solution[0], "fr"));
  it("NB.SI", () => expect(sol("COUNTIF")).toEqual([3, 4, 8, 4, 5]));
  it("SI", () => expect(sol("IF")).toEqual(["Admis", 12, "Bien", "Admis", "RAS"]));
  it("SOMME.SI.ENS", () => expect(sol("SUMIFS")).toEqual([2230, 4450, 3760, 2510, 3150]));
  it("RECHERCHEV", () => expect(sol("VLOOKUP")).toEqual([12.9, 18, "Calculatrice", "Calculatrice"]));
  it("EQUIV", () => expect(sol("MATCH")).toEqual([5, 6, 3, "Oui"]));
  it("INDEX", () => expect(sol("INDEX")).toEqual([60, 85, 95, 95, "Eau"]));
  it("RECHERCHEX", () => expect(sol("XLOOKUP")).toEqual([108, "1002", "Finances", "Ibrahima Sow", 112]));
  it("NB.SI.ENS", () => expect(sol("COUNTIFS")).toEqual([3, 5, 4, 6, 3]));
  it("MOYENNE.SI", () => expect(sol("AVERAGEIF")).toEqual([12, 13.6, 12, "Aucune note"]));
  it("SIERREUR", () => expect(sol("IFERROR")).toEqual([0, "À fixer", 1500, 1.25]));
  it("SUPPRESPACE", () => expect(sol("TRIM")).toEqual(["Awa Diop", 3, "À nettoyer", "Cheikh Ba"]));
  it("NOMPROPRE", () => expect(sol("PROPER")).toEqual(["Aminata", "Aminata Diop", "Aminata DIOP", "Fatou Sall"]));
  it("GAUCHE", () => expect(sol("LEFT")).toEqual(["DKR", "0142", "DKR", 142]));
  it("STXT", () => expect(sol("MID")).toEqual(["DKR", "exemple.sn", "diop", "diop"]));
  it("SUBSTITUE", () => expect(sol("SUBSTITUTE")).toEqual(["771234567", "+221 76 555 12 34", 3, 1250]));
  it("SI.NON.DISP", () => expect(sol("IFNA")).toEqual([12.5, 37.5, "Calculatrice", 12.5]));
  it("ESTNUM", () => expect(sol("ISNUMBER")).toEqual(["Nombre", "À corriger", "Oui", "Vide"]));
  // Les dates sont des numéros de série, comme dans Excel.
  const d = (iso: string) => isoSerial(iso);
  it("DATE", () => expect(sol("DATE")).toEqual([d("2008-03-14"), 9, d("2027-02-20"), d("2026-10-01")]));
  // L'âge (défi 3) dépend du jour où le test tourne.
  it("DATEDIF", () => expect(sol("DATEDIF")).toEqual([11, 42, expect.any(Number), "7 ans et 11 mois"]));
  it("FIN.MOIS", () => expect(sol("EOMONTH")).toEqual([d("2026-11-30"), d("2027-01-31"), 13, d("2027-02-28")]));
  it("NB.JOURS.OUVRES", () => expect(sol("NETWORKDAYS")).toEqual([14, 18, d("2027-02-01"), 4]));
  it("NB.JOURS.OUVRES.INTL", () => expect(sol("NETWORKDAYS.INTL")).toEqual([13, 26, 14, d("2027-01-17")]));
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

describe("les contrôles des recherches", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("RECHERCHEV sans FAUX renvoie un code voisin au lieu de #N/A", () => {
    expect(value("VLOOKUP", "=RECHERCHEV(F2;A2:D9;3)", "fr")).toBe(12.9);
    expect(passes("VLOOKUP", 0, "=RECHERCHEV(F2;A2:D9;3)")).toBe(false);
    expect(passes("VLOOKUP", 0, "=RECHERCHEV(F2;A2:D9;3;0)")).toBe(true);
  });
  it("une valeur écrite en dur au lieu de F2", () => expect(passes("VLOOKUP", 0, '=RECHERCHEV("P-104";A2:D9;3;FAUX)')).toBe(false));
  it("RECHERCHEX sur la ligne du nom écrit en dur", () => expect(passes("XLOOKUP", 0, '=RECHERCHEX("Kofi Mensah";B2:B8;D2:D8)')).toBe(false));
  it("une borne exclue au lieu d'incluse", () =>
    expect(passes("SUMIFS", 3, '=SOMME.SI.ENS(D2:D11;B2:B11;"Café";D2:D11;">500";D2:D11;"<1000")')).toBe(false));
});

describe("les contrôles d'EQUIV et INDEX", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("EQUIV sans le 0 final", () => expect(passes("MATCH", 0, "=EQUIV(D2;A2:A9)")).toBe(false));
  it("double entrée avec le mois écrit en dur", () =>
    expect(passes("INDEX", 3, '=INDEX(B2:D7;EQUIV(E2;A2:A7;0);2)')).toBe(false));
  it("SIERREUR accepté pour « Oui / Non »", () =>
    expect(passes("MATCH", 3, '=SIERREUR(SI(EQUIV(D2;A2:A9;0);"Oui");"Non")')).toBe(true));
});

describe("les contrôles de NB.SI.ENS, MOYENNE.SI et SIERREUR", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("NB.SI sur la ville seule ne suffit pas", () =>
    expect(passes("COUNTIFS", 0, '=NB.SI(A2:A11;"Dakar")')).toBe(false));
  it("« <=30 » au lieu de « <30 »", () =>
    expect(passes("COUNTIFS", 2, '=NB.SI.ENS(B2:B11;"Excel";C2:C11;"<=30")')).toBe(false));
  it("« >=F2 » sans & cherche le texte F2", () => {
    expect(value("COUNTIFS", '=NB.SI.ENS(C2:C11;">=F2")', "fr")).toBe(0);
    expect(passes("COUNTIFS", 3, '=NB.SI.ENS(C2:C11;">=F2")')).toBe(false);
    expect(passes("COUNTIFS", 3, '=NB.SI.ENS(C2:C11;">=30")')).toBe(false);
  });
  it("« >10 » au lieu de « au moins 10 »", () =>
    expect(passes("AVERAGEIF", 1, '=MOYENNE.SI(C2:C9;">10")')).toBe(false));
  it("« >0 » accepté pour écarter les zéros", () =>
    expect(passes("AVERAGEIF", 2, '=MOYENNE.SI(C2:C9;">0")')).toBe(true));
  it("SIERREUR autour d'un 0 écrit en dur", () =>
    expect(passes("IFERROR", 0, "=SIERREUR(0;0)")).toBe(false));
  it("le nom écrit en dur au lieu de E2", () =>
    expect(passes("IFERROR", 2, '=SIERREUR(RECHERCHEV("Fatou";A2:C7;2;FAUX);"Inconnu")')).toBe(false));
  it("SI.NON.DISP n'attrape pas le #DIV/0! de l'objectif manquant", () =>
    expect(passes("IFERROR", 3, "=SI.NON.DISP(RECHERCHEV(E2;A2:C7;2;FAUX)/RECHERCHEV(E2;A2:C7;3;FAUX);0)")).toBe(false));
});

describe("les contrôles des fonctions de texte", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("le nom propre écrit en dur", () => expect(passes("TRIM", 0, '=SUPPRESPACE("Awa Diop")')).toBe(false));
  it("SUPPRESPACE seul laisse les espaces insécables", () => {
    expect(value("TRIM", "=SUPPRESPACE(A5)", "fr")).toBe("Cheikh\u00A0\u00A0Ba");
    expect(passes("TRIM", 3, "=SUPPRESPACE(A5)")).toBe(false);
  });
  it("GAUCHE(A2;3) casse sur un préfixe de 2 lettres", () => expect(passes("LEFT", 2, "=GAUCHE(A2;3)")).toBe(false));
  it("STXT à position fixe casse sur un autre e-mail", () => expect(passes("MID", 2, "=STXT(B2;5;4)")).toBe(false));
  it("TEXTE.APRES seul ne s'arrête pas au @", () => expect(passes("MID", 3, '=TEXTE.APRES(B2;".")')).toBe(false));
  it("compter les espaces : un nombre écrit en dur", () => expect(passes("SUBSTITUTE", 2, "=3+0*NBCAR(SUBSTITUE(A2;\" \";\"\"))")).toBe(false));
  it("NOMPROPRE garde l'apostrophe et le tiret", () => {
    expect(value("PROPER", '=NOMPROPRE(B5)', "fr")).toBe("N'Diaye");
    expect(value("PROPER", '=NOMPROPRE(A3)', "fr")).toBe("Jean-Pierre");
  });
});

describe("les contrôles de SI.NON.DISP et ESTNUM", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("SIERREUR cache le #VALEUR! du prix « à définir »", () => {
    expect(value("IFNA", "=SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX)*F2;0)", "fr", { E2: "P-105" })).toBe("#VALUE");
    expect(passes("IFNA", 1, "=SIERREUR(RECHERCHEV(E2;A2:C7;3;FAUX)*F2;0)")).toBe(false);
  });
  it("la quantité écrite en dur", () => expect(passes("IFNA", 1, "=SI.NON.DISP(RECHERCHEV(E2;A2:C7;3;FAUX)*3;0)")).toBe(false));
  it("TROUVE au lieu de CHERCHE rate « URGENT »", () =>
    expect(passes("ISNUMBER", 2, '=SI(ESTNUM(TROUVE("urgent";B2));"Oui";"Non")')).toBe(false));
  it("SIERREUR accepté… mais sans ESTNUM le défi n'est pas validé", () =>
    expect(passes("ISNUMBER", 1, '=SIERREUR(A3*0,18;"À corriger")')).toBe(true));
});

describe("les contrôles des dates", () => {
  const passes = (en: string, i: number, f: string) => {
    const ch = PLAYGROUNDS[en].challenges[i];
    return [{}, ...(ch.probes ?? [])].every((o) => value(en, f, "fr", o) === value(en, ch.solution[0], "fr", o));
  };
  it("DATE avec le jour et le mois inversés", () => expect(passes("DATE", 0, "=DATE(D2;B2;C2)")).toBe(false));
  it("ajouter 90 jours au lieu de 3 mois", () => expect(passes("DATE", 2, "=E5+90")).toBe(false));
  it("les années divisées par 365", () => expect(passes("DATEDIF", 0, "=ENT((D2-C2)/365)")).toBe(false));
  it("l'âge par différence d'années, sans tenir compte de l'anniversaire", () =>
    expect(passes("DATEDIF", 2, "=ANNEE(AUJOURDHUI())-ANNEE(B2)")).toBe(false));
  it("dates inversées dans DATEDIF : #NOMBRE!", () => expect(value("DATEDIF", '=DATEDIF(D2;C2;"Y")', "fr")).toBe("#NUM"));
  it("30 jours au lieu de la fin du mois suivant", () => expect(passes("EOMONTH", 1, "=B3+30")).toBe(false));
  it("le 31 janvier + 1 mois tombe le 28 février", () => expect(passes("EOMONTH", 3, "=B4+30")).toBe(false));
  it("week-end vendredi-samedi : le code 7, pas le week-end par défaut", () => {
    expect(passes("NETWORKDAYS.INTL", 0, "=NB.JOURS.OUVRES(C2;D2)")).toBe(false);
    expect(passes("NETWORKDAYS.INTL", 0, "=NB.JOURS.OUVRES.INTL(C2;D2;6)")).toBe(false);
    // Le masque équivalent est une bonne réponse.
    expect(passes("NETWORKDAYS.INTL", 0, '=NB.JOURS.OUVRES.INTL(C2;D2;"0000110")')).toBe(true);
  });
  it("le masque sans guillemets devient le code 11", () =>
    expect(passes("NETWORKDAYS.INTL", 2, "=NB.JOURS.OUVRES.INTL(C4;D4;0001111)")).toBe(false));
  it("jours ouvrés : oublier les jours fériés", () => {
    expect(passes("NETWORKDAYS", 1, "=NB.JOURS.OUVRES(B3;C3)")).toBe(false);
    expect(passes("NETWORKDAYS", 2, "=SERIE.JOUR.OUVRE(B4;15)")).toBe(false);
  });
});

describe("liste des bacs à sable", () => {
  it("PLAYGROUND_IDS suit PLAYGROUNDS (badge « Interactif » des cartes)", () => {
    expect([...PLAYGROUND_IDS].sort()).toEqual(Object.keys(PLAYGROUNDS).sort());
  });
});
