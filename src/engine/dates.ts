/* Le calendrier d'Excel (système 1900) : une date est un nombre de jours, son « numéro de série ».
   1 = 01/01/1900, 46010 = 19/12/2026 ; l'heure est la partie décimale (0,5 = midi).
   Excel croit que 1900 était bissextile : le n° 60 est un 29/02/1900 qui n'a jamais existé.
   On reproduit ce décalage pour que les numéros soient ceux d'Excel. */

import type { Lang } from "../data/types";

const DAY = 86_400_000;
const EPOCH = Date.UTC(1899, 11, 30);

/** Numéro de série d'une date. Mois et jours peuvent déborder (mois 13 = janvier suivant), comme DATE. */
export function serialOf(y: number, m: number, d: number): number {
  const t = new Date(0);
  t.setUTCFullYear(y, m - 1, d);
  t.setUTCHours(0, 0, 0, 0);
  const s = Math.round((t.getTime() - EPOCH) / DAY);
  return s < 61 ? s - 1 : s;
}

/** Année, mois (1-12), jour d'un numéro de série (l'heure est ignorée). */
export function ymdOf(serial: number): { y: number; m: number; d: number } {
  const s = Math.floor(serial);
  if (s === 60) return { y: 1900, m: 2, d: 29 };
  const t = new Date(EPOCH + (s < 60 ? s + 1 : s) * DAY);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** Jour de la semaine : 0 = dimanche … 6 = samedi (celui d'Excel, même avant mars 1900). */
export const dayOfWeek = (serial: number) => (Math.floor(serial) % 7 + 7 - 1) % 7;

/** Date et heure de l'ordinateur, en numéro de série (AUJOURDHUI, MAINTENANT). */
export function nowSerial(): number {
  const n = new Date();
  return serialOf(n.getFullYear(), n.getMonth() + 1, n.getDate()) + (n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds()) / 86400;
}

const valid = (y: number, m: number, d: number) => y >= 1900 && y <= 9999 && m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
const time = (h?: string, mi?: string) => (h === undefined ? 0 : (+h * 60 + +(mi ?? 0)) / 1440);

/** "2026-12-19" ou "2026-12-19T14:35" (format des données du site) → numéro de série, sinon null. */
export function isoSerial(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/.exec(s);
  if (!m || !valid(+m[1], +m[2], +m[3])) return null;
  return serialOf(+m[1], +m[2], +m[3]) + time(m[4], m[5]);
}

/** Date tapée comme dans Excel : 19/12/2026 en français, 12/19/2026 en anglais (ou 2026-12-19).
    L'année est obligatoire ; sur deux chiffres, 00-29 → 2000-2029, 30-99 → 1930-1999. */
export function parseDate(s: string, lang: Lang): number | null {
  const t = s.trim();
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (iso) return valid(+iso[1], +iso[2], +iso[3]) ? serialOf(+iso[1], +iso[2], +iso[3]) : null;
  const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/.exec(t);
  if (!m) return null;
  const [a, b] = [+m[1], +m[2]];
  const [d, mo] = lang === "fr" ? [a, b] : [b, a];
  let y = +m[3];
  if (m[3].length === 2) y += y < 30 ? 2000 : 1900;
  return valid(y, mo, d) ? serialOf(y, mo, d) + time(m[4], m[5]) : null;
}

/** Affichage court d'une date : 19/12/2026 (fr), 12/19/2026 (en). */
export function formatDate(serial: number, lang: Lang): string {
  const { y, m, d } = ymdOf(serial);
  const p = (n: number) => String(n).padStart(2, "0");
  return lang === "fr" ? `${p(d)}/${p(m)}/${y}` : `${p(m)}/${p(d)}/${y}`;
}
