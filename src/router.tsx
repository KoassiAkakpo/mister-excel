import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import PageError from "./components/PageError";
import LibraryPage from "./pages/LibraryPage";
import { lazyPage, whenIdle } from "./lib/lazyPage";

/* L'accueil (la bibliothèque) est dans le paquet principal ; les autres pages
   sont chargées à la demande, puis préchargées quand le navigateur est libre. */
const pages = {
  fn: lazyPage(() => import("./pages/FunctionPage")),
  favorites: lazyPage(() => import("./pages/FavoritesPage")),
  paths: lazyPage(() => import("./pages/PathsPage")),
  track: lazyPage(() => import("./pages/TrackPage")),
  translator: lazyPage(() => import("./pages/TranslatorPage")),
  errors: lazyPage(() => import("./pages/ErrorsPage")),
  progress: lazyPage(() => import("./pages/ProgressPage")),
};

export function preloadPages() {
  whenIdle(() => Object.values(pages).forEach((p) => p.preload()));
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        // Route sans chemin : une erreur de page s'affiche dans le Layout, menu compris.
        errorElement: <PageError />,
        children: [
          { index: true, element: <LibraryPage /> },
          { path: "fonctions/:en", element: <pages.fn.Page /> },
          { path: "favoris", element: <pages.favorites.Page /> },
          { path: "parcours", element: <pages.paths.Page /> },
          { path: "parcours/:id", element: <pages.track.Page /> },
          { path: "traducteur", element: <pages.translator.Page /> },
          { path: "erreurs", element: <pages.errors.Page /> },
          { path: "progression", element: <pages.progress.Page /> },
          { path: "*", element: <Navigate to="/" replace /> },
        ],
      },
    ],
  },
]);
