import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router";
import { CATS } from "../data/categories";
import { PATHS } from "../data/paths";
import type { CatKey } from "../data/types";
import { useT } from "../i18n";
import { ENTRIES } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp } from "../store";

const COUNTS = ENTRIES.reduce<Partial<Record<CatKey, number>>>((acc, e) => ({ ...acc, [e.cat]: (acc[e.cat] ?? 0) + 1 }), {});
const CAT_KEYS = (Object.keys(CATS) as CatKey[]).filter((c) => COUNTS[c]);
const DAILY = PATHS[0].functions.slice(0, 5);

const navClass = (active: boolean) =>
  `flex w-full items-center gap-[11px] rounded-[10px] px-3 py-[11px] text-left text-[14.5px] font-semibold transition ${
    active ? "bg-mint text-brand" : "text-soft hover:bg-hover"}`;

export default function Sidebar() {
  const { t, pick } = useT();
  const favs = useApp((s) => s.favs);
  const seen = useApp((s) => s.seen);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const onLibrary = pathname === paths.library;
  const done = DAILY.filter((k) => seen.includes(k)).length;

  const nextDaily = () => {
    const next = DAILY.find((k) => !seen.includes(k)) ?? PATHS[0].functions.find((k) => !seen.includes(k)) ?? DAILY[0];
    navigate(paths.fn(next));
  };
  const label = "px-2.5 pt-3.5 pb-2 text-[10.5px] font-bold tracking-[.12em] text-faint";

  return (
    <aside className="flex w-full flex-col gap-1.5 border-b border-line bg-white px-[18px] py-[22px] md:sticky md:top-0 md:h-screen md:w-[268px] md:flex-none md:overflow-y-auto md:border-r md:border-b-0">
      <Link to={paths.library} className="flex items-center gap-3 px-1 pt-0.5 pb-5">
        <div className="flex size-[46px] flex-none items-center justify-center rounded-[10px] bg-brand text-[22px] font-bold text-white italic">ƒx</div>
        <div>
          <div className="text-[21px] leading-[1.05] font-extrabold tracking-[-.02em]">MisterExcel</div>
          <div className="mt-[3px] text-[8px] font-bold tracking-[.1em] whitespace-nowrap text-muted">L'ATELIER DES FONCTIONS EXCEL</div>
        </div>
      </Link>

      <div className={label}>{t("yourspace")}</div>
      <nav className="flex flex-col gap-0.5">
        <NavLink to={paths.library} className={({ isActive }) => navClass(isActive || pathname.startsWith("/fonctions/"))} end>
          <span className="w-5 text-center text-[15px]">📖</span>{t("navFunctions")}
          <span className="ml-auto text-[12.5px] font-bold text-brand">{ENTRIES.length}</span>
        </NavLink>
        <NavLink to={paths.favorites} className={({ isActive }) => navClass(isActive)}>
          <span className="w-5 text-center text-[15px]">🔖</span>{t("navFav")}
          <span className="ml-auto text-[12.5px] font-bold text-brand">{favs.length}</span>
        </NavLink>
        <NavLink to={paths.learning} className={({ isActive }) => navClass(isActive)}>
          <span className="w-5 text-center text-[15px]">🧭</span>{t("navPaths")}
        </NavLink>
        <NavLink to={paths.translator} className={({ isActive }) => navClass(isActive)}>
          <span className="w-5 text-center text-[15px]">🔁</span>{t("navTranslator")}
        </NavLink>
        <NavLink to={paths.errors()} className={({ isActive }) => navClass(isActive)}>
          <span className="w-5 text-center text-[15px]">🩺</span>{t("navErrors")}
        </NavLink>
      </nav>

      <div className={label}>{t("byCat")}</div>
      <nav className="flex flex-row flex-wrap md:flex-col">
        {CAT_KEYS.map((c) => {
          const active = onLibrary && params.get("cat") === c;
          return (
            <Link key={c} to={`${paths.library}?cat=${c}`}
              className={`flex items-center gap-[11px] rounded-[9px] px-3 py-2 text-left text-sm transition md:w-full ${
                active ? "bg-mint font-bold text-brand" : "text-soft hover:bg-hover"}`}>
              <span className="size-[7px] flex-none rounded-full" style={{ background: CATS[c].color }} />
              {pick(CATS[c].name)}
              <span className="ml-auto pl-2 text-[11.5px] font-semibold text-faint">{COUNTS[c]}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-[22px] hidden rounded-[14px] bg-[#F2F6EC] p-[18px] md:block">
        <div className="mb-2 text-[16.5px] font-extrabold">{t("dailyTitle")}</div>
        <p className="mb-3.5 text-[13px] leading-normal text-muted">{t("dailyText")}</p>
        <div className="mb-2.5 h-[5px] overflow-hidden rounded-full bg-[#DCE8D8]">
          <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${(done / 5) * 100}%` }} />
        </div>
        <div className="mb-3 text-xs text-muted">{done} {t("oneOf")}</div>
        <button onClick={nextDaily} className="flex items-center gap-2 text-sm font-extrabold text-brand transition-[gap] hover:gap-3">
          {t("continue")} →
        </button>
      </div>

      <div className="mt-auto hidden px-2.5 pt-4 pb-1 text-[12.5px] leading-relaxed text-faint md:block">
        {t("foot1")}<br /><strong className="text-brand">{t("foot2")}</strong>
      </div>
    </aside>
  );
}
