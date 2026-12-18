/* Références de cellules : "B3", "$A$2", plages "A2:C9". Colonnes et lignes comptées à partir de 1. */

export interface Cell { c: number; r: number }
export interface Area { c1: number; r1: number; c2: number; r2: number }

export const colNum = (s: string) =>
  s.toUpperCase().split("").reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);

export function colName(n: number): string {
  let s = "";
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

export const cellKey = (c: number, r: number) => colName(c) + r;

export function parseRef(s: string): Cell | null {
  const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(s);
  return m && +m[2] > 0 ? { c: colNum(m[1]), r: +m[2] } : null;
}

export function parseArea(s: string): Area | null {
  const [a, b] = s.split(":");
  const p = parseRef(a), q = b ? parseRef(b) : p;
  if (!p || !q) return null;
  return { c1: Math.min(p.c, q.c), r1: Math.min(p.r, q.r), c2: Math.max(p.c, q.c), r2: Math.max(p.r, q.r) };
}
