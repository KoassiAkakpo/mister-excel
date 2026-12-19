import { describe, expect, it } from "vitest";
import { PLAYGROUNDS } from "../data/playgrounds";
import { TRACKS } from "../data/tracks";
import { currentTrack, nextTrack, openChallenge, practicedCount, trackStatuses } from "./dashboard";

/** Tous les défis non bonus d'une fonction : elle est « pratiquée ». */
const all = (en: string) => PLAYGROUNDS[en].challenges.map((c, i) => (c.bonus ? -1 : i)).filter((i) => i >= 0);

describe("tableau de bord de l'accueil", () => {
  it("sans progression : le premier parcours, à sa première étape", () => {
    const cur = currentTrack(trackStatuses({}))!;
    expect(cur.track.id).toBe(TRACKS[0].id);
    expect(cur.next).toBe(0);
    expect(cur.started).toBe(false);
  });

  it("reprend le parcours commencé, même s'il n'est pas le premier", () => {
    const cur = currentTrack(trackStatuses({ TRIM: all("TRIM"), PROPER: [0] }))!;
    expect(cur.track.id).toBe("texte");
    expect(cur.done).toBe(1);
    expect(cur.track.steps[cur.next].fn).toBe("PROPER");
  });

  it("préfère le parcours le plus avancé", () => {
    const cur = currentTrack(trackStatuses({ IF: [0], VLOOKUP: all("VLOOKUP"), MATCH: all("MATCH") }))!;
    expect(cur.track.id).toBe("recherches");
  });

  it("passe au parcours suivant quand l'un est fini", () => {
    const first = TRACKS[0];
    const solved = Object.fromEntries(first.steps.map((s) => [s.fn, all(s.fn)]));
    const cur = currentTrack(trackStatuses(solved))!;
    expect(cur.track.id).not.toBe(first.id);
  });

  it("rien à reprendre quand tout est fini", () => {
    const solved = Object.fromEntries(TRACKS.flatMap((t) => t.steps).map((s) => [s.fn, all(s.fn)]));
    expect(currentTrack(trackStatuses(solved))).toBeNull();
    expect(practicedCount(solved)).toBe(new Set(TRACKS.flatMap((t) => t.steps.map((s) => s.fn))).size);
  });

  it("le chemin conseillé : conditions, texte, recherches, erreurs, dates", () => {
    expect(TRACKS.map((t) => t.id)).toEqual(["conditions", "texte", "recherches", "erreurs", "dates"]);
  });

  it("propose le parcours suivant du chemin, en sautant ceux déjà finis", () => {
    expect(nextTrack(trackStatuses({}), "conditions")!.track.id).toBe("texte");
    const texteFini = Object.fromEntries(TRACKS[1].steps.map((s) => [s.fn, all(s.fn)]));
    expect(nextTrack(trackStatuses(texteFini), "conditions")!.track.id).toBe("recherches");
    // Après le dernier, on revient à un parcours pas fini plus haut.
    expect(nextTrack(trackStatuses({}), "dates")!.track.id).toBe("conditions");
    const toutFini = Object.fromEntries(TRACKS.flatMap((t) => t.steps).map((s) => [s.fn, all(s.fn)]));
    expect(nextTrack(trackStatuses(toutFini), "texte")).toBeNull();
  });

  it("signale un défi commencé ailleurs, mais pas celui de l'étape affichée", () => {
    expect(openChallenge({ COUNTIFS: [0, 1] })).toMatchObject({ en: "COUNTIFS", done: 2 });
    expect(openChallenge({ COUNTIFS: [0, 1] }, "COUNTIFS")).toBeNull();
    expect(openChallenge({ COUNTIFS: all("COUNTIFS") })).toBeNull();
    expect(openChallenge({ INCONNUE: [0] })).toBeNull();
  });
});
