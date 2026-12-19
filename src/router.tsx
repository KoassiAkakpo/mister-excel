import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import FavoritesPage from "./pages/FavoritesPage";
import FunctionPage from "./pages/FunctionPage";
import LibraryPage from "./pages/LibraryPage";
import PathsPage from "./pages/PathsPage";
import ErrorsPage from "./pages/ErrorsPage";
import TrackPage from "./pages/TrackPage";
import TranslatorPage from "./pages/TranslatorPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <LibraryPage /> },
      { path: "fonctions/:en", element: <FunctionPage /> },
      { path: "favoris", element: <FavoritesPage /> },
      { path: "parcours", element: <PathsPage /> },
      { path: "parcours/:id", element: <TrackPage /> },
      { path: "traducteur", element: <TranslatorPage /> },
      { path: "erreurs", element: <ErrorsPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
