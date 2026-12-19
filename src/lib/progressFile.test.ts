import { describe, expect, it } from "vitest";
import { fileName, fromLinkData, gain, isEmpty, linkDataIn, merge, parseFile, toFile, toLinkData, type ProgressData } from "./progressFile";

const sample: ProgressData = { favs: ["SUM", "XLOOKUP"], seen: ["SUM", "IF", "SUMIF"], solved: { SUMIF: [0, 1, 2], IF: [0] } };

describe("fichier de progression", () => {
  it("se relit à l'identique", () => expect(parseFile(toFile(sample))).toEqual(sample));

  it("porte la date dans son nom", () => expect(fileName(new Date("2026-12-19T10:00:00Z"))).toBe("misterexcel-progression-2026-12-19.json"));

  it("accepte la sauvegarde brute du navigateur", () => {
    const raw = JSON.stringify({ state: { lang: "fr", ...sample }, version: 1 });
    expect(parseFile(raw)).toEqual(sample);
  });

  it("refuse ce qui n'en est pas un", () => {
    expect(parseFile("pas du JSON")).toBeNull();
    expect(parseFile("[1, 2]")).toBeNull();
    expect(parseFile(JSON.stringify({ hello: "world" }))).toBeNull();
    expect(parseFile("null")).toBeNull();
  });

  it("écarte les fonctions inconnues et les défis qui n'existent pas", () => {
    const f = JSON.stringify({
      format: "misterexcel-progression", version: 1,
      favs: ["SUM", "PAS_UNE_FONCTION", 42], seen: ["IF", "IF"],
      solved: { SUMIF: [0, 99, -1, 1.5, "2"], SUM: [0], INCONNUE: [0] },
    });
    // SUM existe mais n'a pas de bac à sable : aucun défi à garder.
    expect(parseFile(f)).toEqual({ favs: ["SUM"], seen: ["IF"], solved: { SUMIF: [0] } });
  });
});

describe("fusion", () => {
  it("ajoute sans rien retirer", () => {
    const other: ProgressData = { favs: ["IF"], seen: ["IF", "VLOOKUP"], solved: { SUMIF: [3], VLOOKUP: [0] } };
    expect(merge(sample, other)).toEqual({
      favs: ["SUM", "XLOOKUP", "IF"],
      seen: ["SUM", "IF", "SUMIF", "VLOOKUP"],
      solved: { SUMIF: [0, 1, 2, 3], IF: [0], VLOOKUP: [0] },
    });
  });

  it("compte ce que l'import apporte vraiment", () => {
    expect(gain(sample, sample)).toEqual({ seen: 0, solved: 0, favs: 0 });
    expect(gain(sample, { favs: [], seen: ["VLOOKUP"], solved: { SUMIF: [2, 3] } })).toEqual({ seen: 1, solved: 1, favs: 0 });
  });

  it("reconnaît une progression vide", () => {
    expect(isEmpty({ favs: [], seen: [], solved: {} })).toBe(true);
    expect(isEmpty(sample)).toBe(false);
  });
});

describe("lien de transfert", () => {
  it("se relit à l'identique", () => expect(fromLinkData(toLinkData(sample))).toEqual(sample));

  it("ne contient que des caractères sûrs dans une URL", () => expect(toLinkData(sample)).toMatch(/^[A-Za-z0-9_-]+$/));

  it("se trouve dans le #", () => {
    const d = toLinkData(sample);
    expect(linkDataIn(`#importer=${d}`)).toBe(d);
    expect(linkDataIn("#autre=abc")).toBeNull();
    expect(linkDataIn("")).toBeNull();
  });

  it("refuse un lien abîmé", () => {
    expect(fromLinkData("@@@")).toBeNull();
    expect(fromLinkData(toLinkData(sample).slice(0, 10))).toBeNull();
  });
});
