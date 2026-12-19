import { Fragment } from "react";
import { useLocation } from "react-router";
import { TRACK_BY_ID } from "../data/tracks";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp } from "../store";

export default function Topbar() {
  const { t, lang, pick } = useT();
  const setLang = useApp((s) => s.setLang);
  const { pathname } = useLocation();

  const crumbs = [t("crumbLib")];
  if (pathname === paths.favorites) crumbs.push(t("crumbFav"));
  else if (pathname === paths.learning) crumbs.push(t("crumbPaths"));
  else if (pathname.startsWith(paths.learning + "/")) {
    crumbs.push(t("crumbPaths"));
    const tr = TRACK_BY_ID[pathname.slice(paths.learning.length + 1)];
    if (tr) crumbs.push(pick(tr.title));
  }
  else if (pathname === paths.translator) crumbs.push(t("crumbTranslator"));
  else if (pathname === paths.errors()) crumbs.push(t("crumbErrors"));
  else {
    crumbs.push(t("crumbFns"));
    const e = BY_EN[decodeURIComponent(pathname.replace("/fonctions/", ""))];
    if (pathname.startsWith("/fonctions/") && e) crumbs.push(nameIn(e, lang));
  }

  const langBtn = (l: "fr" | "en") => (
    <button onClick={() => setLang(l)} aria-pressed={lang === l}
      className={`p-0.5 text-sm font-bold ${lang === l ? "text-ink" : "text-faint hover:text-muted"}`}>
      {l.toUpperCase()}
    </button>
  );

  return (
    <header className="mb-7 flex items-center justify-between border-b border-line pt-[18px] pb-4">
      <nav className="text-[14.5px] text-muted">
        {crumbs.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="mx-2 text-[#B7C0B4]">/</span>}
            {i === 0 ? <b className="font-semibold text-ink">{c}</b> : c}
          </Fragment>
        ))}
      </nav>
      <div className="flex items-center gap-1.5">{langBtn("fr")}<span className="text-[#C3CCC0]">/</span>{langBtn("en")}</div>
    </header>
  );
}
