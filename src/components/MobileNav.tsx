import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { useT } from "../i18n";
import { useUi } from "../store";
import { Logo, SidebarBody } from "./Sidebar";
import { LangSwitch } from "./Topbar";

/* Sur mobile : une barre collée en haut (logo + bouton menu) et un tiroir qui reprend
   le contenu du menu latéral. Masquée à partir de md, où le menu latéral est toujours visible. */
export default function MobileNav() {
  const { t } = useT();
  const open = useUi((s) => s.menuOpen);
  const setOpen = useUi((s) => s.setMenuOpen);
  const { pathname, search } = useLocation();
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // On ferme le tiroir dès qu'on change de page.
  useEffect(() => { setOpen(false); }, [pathname, search, setOpen]);

  useEffect(() => {
    if (!open) return;
    const body = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // la page derrière ne défile plus
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    const btn = openBtn.current;
    return () => {
      document.body.style.overflow = body;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      btn?.focus({ preventScroll: true });
    };
  }, [open, setOpen]);

  return (
    <>
      <div inert={open} className="sticky top-0 z-30 flex h-[60px] items-center justify-between border-b border-line bg-white/95 px-[18px] backdrop-blur md:hidden">
        <Logo small />
        <div className="flex items-center gap-3.5">
          <LangSwitch className="flex" />
          <button ref={openBtn} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t("menuOpen")}
            className="flex size-10 items-center justify-center rounded-[10px] border border-line text-ink transition hover:bg-hover">
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 5.5h14M3 10h14M3 14.5h14" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 z-40 md:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} aria-hidden
          className={`absolute inset-0 bg-[#0F2A1C]/40 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`} />
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t("menuTitle")} inert={!open}
          // Un lien choisi ferme le tiroir, même s'il mène à la page déjà ouverte.
          onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}
          className={`absolute inset-y-0 left-0 flex w-[300px] max-w-[86vw] flex-col gap-1.5 overflow-y-auto bg-white px-[18px] pt-3 pb-[22px] shadow-[8px_0_30px_rgba(15,42,28,.18)] transition-transform duration-200 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="mb-2 flex h-12 items-center justify-between">
            <Logo small />
            <button ref={closeBtn} onClick={() => setOpen(false)} aria-label={t("menuClose")}
              className="flex size-10 items-center justify-center rounded-[10px] text-muted transition hover:bg-hover hover:text-ink">
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 4l10 10M14 4L4 14" />
              </svg>
            </button>
          </div>
          <SidebarBody />
        </div>
      </div>
    </>
  );
}
