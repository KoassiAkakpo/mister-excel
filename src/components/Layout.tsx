import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useT } from "../i18n";
import { BY_EN } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp, useUi } from "../store";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";
import Toast from "./Toast";
import Topbar from "./Topbar";

export default function Layout() {
  const lang = useApp((s) => s.lang);
  const requestSearchFocus = useUi((s) => s.requestSearchFocus);
  const menuOpen = useUi((s) => s.menuOpen);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  // Anciennes URL du site statique : #/SUMIF, #/fav, #/paths.
  useEffect(() => {
    const h = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
    if (!h) return;
    if (h === "fav") navigate(paths.favorites, { replace: true });
    else if (h === "paths") navigate(paths.learning, { replace: true });
    else if (BY_EN[h]) navigate(paths.fn(h), { replace: true });
  }, [navigate]);

  // Ctrl/⌘ + K : aller à la recherche.
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        if (window.location.pathname !== paths.library) navigate(paths.library);
        requestSearchFocus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [navigate, requestSearchFocus]);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <MobileNav />
      <Sidebar />
      <main inert={menuOpen} className="min-w-0 flex-1 px-[18px] pb-14 md:px-10">
        <Topbar />
        <Suspense fallback={<PageLoading />}><Outlet /></Suspense>
      </main>
      <Toast />
    </div>
  );
}

/** Pendant le premier chargement d'une page (les suivants gardent l'ancienne page affichée). */
function PageLoading() {
  const { t } = useT();
  return (
    <div role="status" className="flex items-center gap-3 py-16 text-sm font-bold text-muted">
      <span aria-hidden className="size-5 animate-spin rounded-full border-2 border-line border-t-brand" />
      {t("loading")}
    </div>
  );
}
