import { PLAYGROUNDS } from "../data/playgrounds";
import { BY_EN } from "./functions";

/* Export / import de la progression : un fichier .json, ou un lien de transfert
   dont les données sont dans le # (jamais envoyé au serveur). L'import fusionne :
   il ajoute à la progression existante et n'efface jamais rien. */

export interface ProgressData {
  favs: string[];
  seen: string[];
  solved: Record<string, number[]>;
}

export const FORMAT = "misterexcel-progression";
const VERSION = 1;

/** Contenu du fichier téléchargé. */
export function toFile(d: ProgressData, now = new Date()): string {
  return JSON.stringify({ format: FORMAT, version: VERSION, exportedAt: now.toISOString(), ...d }, null, 2);
}

export const fileName = (now = new Date()) => `misterexcel-progression-${now.toISOString().slice(0, 10)}.json`;

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** Garde ce qui a un sens dans l'application : fonctions connues, numéros de défis existants. */
function clean(favs: unknown, seen: unknown, solved: unknown): ProgressData {
  const known = (xs: string[]) => [...new Set(xs.filter((x) => BY_EN[x]))];
  const out: Record<string, number[]> = {};
  if (solved && typeof solved === "object" && !Array.isArray(solved)) {
    for (const [en, list] of Object.entries(solved as Record<string, unknown>)) {
      const n = PLAYGROUNDS[en]?.challenges.length ?? 0;
      const ok = Array.isArray(list) ? [...new Set(list.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < n))] : [];
      if (ok.length) out[en] = ok.sort((a, b) => a - b);
    }
  }
  return { favs: known(strings(favs)), seen: known(strings(seen)), solved: out };
}

/** Lit un fichier exporté. Accepte aussi la sauvegarde brute du navigateur ({ state: … }). null si illisible. */
export function parseFile(text: string): ProgressData | null {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return null; }
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const src = (o.format === FORMAT ? o : o.state && typeof o.state === "object" ? o.state : null) as Record<string, unknown> | null;
  if (!src) return null;
  return clean(src.favs, src.seen, src.solved);
}

/** Ajoute b à a, sans rien retirer. */
export function merge(a: ProgressData, b: ProgressData): ProgressData {
  const solved: Record<string, number[]> = { ...a.solved };
  for (const [en, list] of Object.entries(b.solved)) solved[en] = [...new Set([...(solved[en] ?? []), ...list])].sort((x, y) => x - y);
  return {
    favs: [...new Set([...a.favs, ...b.favs])],
    seen: [...new Set([...a.seen, ...b.seen])],
    solved,
  };
}

/** Ce que l'import ajouterait vraiment (pour l'aperçu). */
export function gain(cur: ProgressData, add: ProgressData) {
  const m = merge(cur, add);
  const count = (d: ProgressData) => Object.values(d.solved).reduce((k, l) => k + l.length, 0);
  return { seen: m.seen.length - cur.seen.length, solved: count(m) - count(cur), favs: m.favs.length - cur.favs.length };
}

export const isEmpty = (d: ProgressData) => !d.favs.length && !d.seen.length && !Object.keys(d.solved).length;

/* ---------- Lien de transfert : /progression#importer=<base64url> ---------- */
export const LINK_KEY = "importer";

const b64url = (s: string) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64url = (s: string) => atob(s.replace(/-/g, "+").replace(/_/g, "/"));

/** Les noms anglais des fonctions sont en ASCII : base64 direct, sans conversion. */
export function toLinkData(d: ProgressData): string {
  return b64url(JSON.stringify({ f: d.favs, s: d.seen, o: d.solved }));
}

export function fromLinkData(data: string): ProgressData | null {
  try {
    const o = JSON.parse(unb64url(data)) as Record<string, unknown>;
    return o && typeof o === "object" ? clean(o.f, o.s, o.o) : null;
  } catch { return null; }
}

/** Les données du lien, si le # en contient. */
export function linkDataIn(hash: string): string | null {
  const m = new RegExp(`^#${LINK_KEY}=([A-Za-z0-9_-]+)$`).exec(hash);
  return m ? m[1] : null;
}
