import { lazy, type ComponentType } from "react";

/* Pages chargées à la demande. Netlify ne garde que les fichiers du dernier
   déploiement : un onglet ouvert avant un déploiement peut demander un morceau
   qui n'existe plus. On recharge alors la page une fois, pour prendre la
   nouvelle version, au lieu d'afficher une erreur. */
const RELOAD_KEY = "misterexcel-reload";

type Loader<P> = () => Promise<{ default: ComponentType<P> }>;

/** Sert aussi pour un gros morceau de page, comme le tableau de bord de l'accueil. */
export function lazyPage<P = {}>(load: Loader<P>) {
  const Page = lazy(() =>
    load().then(
      (m) => { sessionStorage.removeItem(RELOAD_KEY); return m; },
      (err: unknown) => {
        if (!sessionStorage.getItem(RELOAD_KEY)) {
          sessionStorage.setItem(RELOAD_KEY, "1");
          window.location.reload();
          return new Promise<never>(() => {});
        }
        throw err;
      },
    ),
  );
  return { Page, preload: () => { load().catch(() => undefined); } };
}

/** Lance une tâche quand le navigateur n'a rien de mieux à faire. */
export function whenIdle(task: () => void) {
  if ("requestIdleCallback" in window) window.requestIdleCallback(task, { timeout: 4000 });
  else setTimeout(task, 1500);
}
