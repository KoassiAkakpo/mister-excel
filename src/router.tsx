import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import FavoritesPage from "./pages/FavoritesPage";
import FunctionPage from "./pages/FunctionPage";
import LibraryPage from "./pages/LibraryPage";
import PathsPage from "./pages/PathsPage";
import TranslatorPage from "./pages/TranslatorPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <LibraryPage /> },
      { path: "fonctions/:en", element: <FunctionPage /> },
      { path: "favoris", element: <FavoritesPage /> },
      { path: "parcours", element: <PathsPage /> },
      { path: "traducteur", element: <TranslatorPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
