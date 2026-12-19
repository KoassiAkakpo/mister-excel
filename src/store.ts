import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Lang } from "./data/types";

/* ---------- Préférences et progression (sauvegardées dans le navigateur) ---------- */
interface AppState {
  lang: Lang;
  /** Noms anglais des fonctions en favoris. */
  favs: string[];
  /** Fonctions dont la fiche a été ouverte (progression des parcours). */
  seen: string[];
  /** Défis réussis par fonction : { SUMIF: [0, 1, 3] }. */
  solved: Record<string, number[]>;
  setLang: (lang: Lang) => void;
  toggleFav: (en: string) => void;
  markSeen: (en: string) => void;
  markSolved: (en: string, challenge: number) => void;
  /** Remplace la progression (après une fusion faite par lib/progressFile, ou pour tout effacer). */
  setProgress: (d: Pick<AppState, "favs" | "seen" | "solved">) => void;
}

export const useApp = create<AppState>()(persist((set) => ({
  lang: "fr",
  favs: [],
  seen: [],
  solved: {},
  setLang: (lang) => set({ lang }),
  toggleFav: (en) => set((s) => ({ favs: s.favs.includes(en) ? s.favs.filter((x) => x !== en) : [...s.favs, en] })),
  markSeen: (en) => set((s) => (s.seen.includes(en) ? s : { seen: [...s.seen, en] })),
  markSolved: (en, i) => set((s) => {
    const cur = s.solved[en] ?? [];
    return cur.includes(i) ? s : { solved: { ...s.solved, [en]: [...cur, i].sort((a, b) => a - b) } };
  }),
  setProgress: ({ favs, seen, solved }) => set({ favs, seen, solved }),
}), { name: "misterexcel", version: 1 }));

/* ---------- Notifications éphémères ---------- */
interface ToastState { msg: string; visible: boolean; show: (msg: string) => void }
let toastTimer: ReturnType<typeof setTimeout> | undefined;
export const useToast = create<ToastState>()((set) => ({
  msg: "", visible: false,
  show: (msg) => {
    clearTimeout(toastTimer);
    set({ msg, visible: true });
    toastTimer = setTimeout(() => set({ visible: false }), 1800);
  },
}));

/* ---------- Événements d'interface ---------- */
interface UiState {
  focusSearch: number; requestSearchFocus: () => void;
  /** Dernier maillon du fil d'Ariane fourni par la page affichée (ex. le titre d'un parcours). */
  crumb: string | null; setCrumb: (crumb: string | null) => void;
  /** Tiroir du menu mobile ouvert. */
  menuOpen: boolean; setMenuOpen: (open: boolean) => void;
}
export const useUi = create<UiState>()((set) => ({
  crumb: null,
  setCrumb: (crumb) => set({ crumb }),
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  focusSearch: 0,
  requestSearchFocus: () => set((s) => ({ focusSearch: s.focusSearch + 1 })),
}));
