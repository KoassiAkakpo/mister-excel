import { create } from "zustand";
import type { Lang } from "../data/types";
import type { Scalar } from "../engine/engine";

export interface Feedback { type: "ok" | "warn" | "err" | "info"; title?: string; body: string; next?: boolean; link?: { to: string; label: string } }

/** État de travail d'un bac à sable, gardé pendant la visite (pas sauvegardé). */
export interface Session {
  challenge: number;
  formula: string;
  /** Cellules modifiées par l'apprenant, par référence ("C2"). */
  edits: Record<string, Scalar>;
  hint: boolean;
  feedback: Feedback | null;
  /** Langue de la formule en cours : si elle change, on repart d'une barre vide. */
  lang: Lang;
}

interface SessionStore {
  sessions: Record<string, Session>;
  patch: (en: string, p: Partial<Session>) => void;
}

export const useSessions = create<SessionStore>()((set) => ({
  sessions: {},
  patch: (en, p) => set((s) => ({ sessions: { ...s.sessions, [en]: { ...s.sessions[en], ...p } } })),
}));
