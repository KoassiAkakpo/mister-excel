import { Fragment } from "react";
import { useLocation } from "react-router";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp, useUi } from "../store";

export default function Topbar() {
  const { t, lang } = useT();
  const pageCrumb = useUi((s) => s.crumb);
  const { pathname } = useLocation();

  const crumbs = [t("crumbLib")];
  if (pathname === paths.favorites) crumbs.push(t("crumbFav"));
  else if (pathname === paths.learning) crumbs.push(t("crumbPaths"));
  else if (pathname.startsWith(paths.learning + "/")) {
    crumbs.push(t("crumbPaths"));
    if (pageCrumb) crumbs.push(pageCrumb);
  }
  else if (pathname === paths.translator) crumbs.push(t("crumbTranslator"));
  else if (pathname === paths.errors()) crumbs.push(t("crumbErrors"));
  else if (pathname === paths.progress) crumbs.push(t("crumbProgress"));
  else {
    crumbs.push(t("crumbFns"));
    const e = BY_EN[decodeURIComponent(pathname.replace("/fonctions/", ""))];
    if (pathname.startsWith("/fonctions/") && e) crumbs.push(nameIn(e, lang));
  }

  return (
    <header className="mb-6 flex items-center justify-between gap-4 border-b border-line pt-4 pb-3.5 md:mb-7 md:pt-[18px] md:pb-4">
      <nav className="min-w-0 text-[13.5px] leading-relaxed text-muted [overflow-wrap:anywhere] md:text-[14.5px]">
        {crumbs.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="mx-2 text-[#B7C0B4]">/</span>}
            {i === 0 ? <b className="font-semibold text-ink">{c}</b> : c}
          </Fragment>
        ))}
      </nav>
      {/* Sur mobile, le choix de langue est dans la barre du haut (MobileNav). */}
      <LangSwitch className="hidden md:flex" />
    </header>
  );
}

/** Choix de la langue : FR / EN. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang } = useT();
  const setLang = useApp((s) => s.setLang);
  const btn = (l: "fr" | "en") => (
    <button onClick={() => setLang(l)} aria-pressed={lang === l}
      className={`p-0.5 text-sm font-bold ${lang === l ? "text-ink" : "text-faint hover:text-muted"}`}>
      {l.toUpperCase()}
    </button>
  );
  return <div className={`items-center gap-1.5 ${className}`}>{btn("fr")}<span className="text-[#C3CCC0]">/</span>{btn("en")}</div>;
}
