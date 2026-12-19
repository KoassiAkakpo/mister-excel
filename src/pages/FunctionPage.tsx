import { useEffect, useRef, type ReactNode } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { CATS } from "../data/categories";
import { GRIDS } from "../data/grids";
import { PLAYGROUNDS } from "../data/playgrounds";
import { trackStep } from "../data/tracks";
import type { Example, ExampleGrid, FnEntry, Lang } from "../data/types";
import ExampleSheet from "../components/ExampleSheet";
import FavButton from "../components/FavButton";
import { TrackBanner, TrackNext } from "../components/TrackParts";
import { nextInTrack } from "../lib/tracks";
import { Section } from "../components/ui";
import { useT } from "../i18n";
import { BY_EN, ENTRIES, formulaOf, nameIn, sheetOf } from "../lib/functions";
import { levelName } from "../lib/levels";
import { paths } from "../lib/routes";
import { isPracticed } from "../playground/progress";
import Playground from "../playground/Playground";
import { useApp, useToast } from "../store";

export default function FunctionPage() {
  const { en = "" } = useParams();
  const e = BY_EN[en];
  if (!e) return <Navigate to={paths.library} replace />;
  // key : on repart d'un état propre quand on passe d'une fonction à l'autre.
  return <FunctionDetail key={e.en} e={e} />;
}

function FunctionDetail({ e }: { e: FnEntry }) {
  const { t, lang, pick } = useT();
  const navigate = useNavigate();
  const location = useLocation();
  const markSeen = useApp((s) => s.markSeen);
  const practiced = useApp((s) => isPracticed(e.en, s.solved));
  const toast = useToast((s) => s.show);
  const playgroundRef = useRef<HTMLElement>(null);
  const sheet = sheetOf(e);
  const pg = PLAYGROUNDS[e.en];
  // Fiche ouverte comme étape d'un parcours pratique (?parcours=recherches).
  const [params] = useSearchParams();
  const step = pg ? trackStep(params.get("parcours"), e.en) : null;
  const trackRef = useRef<HTMLElement>(null);

  useEffect(() => { markSeen(e.en); }, [e.en, markSeen]);

  // Le Layout remonte en haut à chaque page : on descend vers l'étape juste après.
  const inTrack = step !== null;
  useEffect(() => {
    if (!inTrack) return;
    const id = requestAnimationFrame(() => trackRef.current?.scrollIntoView({ behavior: "smooth" }));
    return () => cancelAnimationFrame(id);
  }, [inTrack]);

  let practicedLink: { to: string; label: string } | undefined;
  if (step) {
    const next = nextInTrack(step.track, step.index, lang);
    practicedLink = { to: next.to, label: next.name ? t("tr_nextStep", { n: next.name }) : t("tr_toTakeaway") };
  }

  const copy = (lg: Lang) => {
    const f = formulaOf(e, lg);
    navigator.clipboard?.writeText(f).catch(() => undefined);
    toast(t("copied"));
  };
  // Retour : on revient à la liste telle qu'on l'a laissée (filtres, page) si on vient de l'app.
  const back = () => (location.key !== "default" ? navigate(-1) : navigate(paths.library));

  const idx = ENTRIES.indexOf(e);
  const prev = ENTRIES[(idx - 1 + ENTRIES.length) % ENTRIES.length];
  const next = ENTRIES[(idx + 1) % ENTRIES.length];
  const chip = "rounded-full bg-white/15 px-[11px] py-1 text-xs font-bold text-white";

  return (
    <>
      <button onClick={back} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-brand transition-[gap] hover:gap-3">← {t("back")}</button>

      <section className="mb-[26px] rounded-[18px] bg-forest-gradient px-[22px] py-[26px] text-white shadow-card md:px-[38px] md:py-[34px]">
        <div className="mb-2 flex flex-wrap items-baseline gap-[18px]">
          <h1 className="min-w-0 text-[32px] font-extrabold tracking-[-.02em] [overflow-wrap:anywhere] md:text-[42px]"><Breakable name={nameIn(e, lang)} /></h1>
          <span className="min-w-0 text-[17px] font-bold text-[#9FC3B2] [overflow-wrap:anywhere]"><Breakable name={nameIn(e, lang === "fr" ? "en" : "fr")} /></span>
        </div>
        <p className="mb-5 max-w-[640px] text-base leading-relaxed text-[#BFD8CC]">{pick(sheet.desc)}</p>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={chip}>{pick(CATS[e.cat].name)}</span>
          <span className={chip}>{levelName(e.level, lang)}</span>
          {practiced && <span className={`${chip} bg-brand-ok`}>✓ {t("pg_practiced")}</span>}
          <span className="ml-auto flex flex-wrap gap-2.5">
            {pg && (
              <button onClick={() => playgroundRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-[10px] bg-sun px-[18px] py-2.5 text-[13.5px] font-extrabold text-sun-ink hover:bg-[#F1DF68]">▶ {t("pg_train")}</button>
            )}
            <button onClick={() => copy(lang)} className="inline-flex items-center gap-2 rounded-[10px] bg-white px-[18px] py-2.5 text-[13.5px] font-bold text-forest hover:bg-mint">⧉ {t("copy")}</button>
            <FavButton en={e.en} />
          </span>
        </div>
      </section>

      <div className="mb-[26px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
        {(["fr", "en"] as const).map((lg) => (
          <div key={lg} className="rounded-card border border-line bg-white px-[22px] py-5 shadow-card">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-extrabold tracking-[.12em] text-brand">
              {t(lg === "fr" ? "synFr" : "synEn")}
              <button onClick={() => copy(lg)} className="text-xs font-bold tracking-normal text-faint hover:text-brand">⧉ {t("copy")}</button>
            </div>
            <div className="font-mono text-[15px] leading-normal break-all text-[#24402F]">{formulaOf(e, lg)}</div>
          </div>
        ))}
      </div>

      {step && <TrackBanner track={step.track} index={step.index} ref={trackRef} />}
      {pg && <Playground id={e.en} name={nameIn(e, lang)} def={pg} ref={playgroundRef} practicedLink={practicedLink} />}
      {step && <TrackNext track={step.track} index={step.index} />}

      {sheet.args.length > 0 && (
        <Section title={t("arguments")}>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-line text-left text-[11px] tracking-[.1em] text-faint">
                <th className="px-3 py-2">{t("arg").toUpperCase()}</th><th className="px-3 py-2">{t("desc").toUpperCase()}</th>
              </tr>
            </thead>
            <tbody>
              {sheet.args.map((a, i) => (
                <tr key={i} className="border-b border-[#EEF1E9] last:border-0">
                  <td className="px-3 py-[11px] align-top font-mono font-bold text-brand">
                    {/* La pastille passe sous le nom sur un écran étroit ; un nom très long se coupe en dernier recours. */}
                    <span className="mr-2 [overflow-wrap:anywhere]">{pick(a.name)}</span>
                    <span className={`inline-block rounded-full px-2 py-0.5 align-middle font-sans whitespace-nowrap text-[10.5px] font-extrabold ${a.required ? "bg-mint text-brand" : "bg-[#F0EDE9] text-[#78716C]"}`}>
                      {a.required ? t("req") : t("opt")}
                    </span>
                  </td>
                  <td className="px-3 py-[11px] align-top leading-normal break-words">{pick(a.role)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      <Section title={t("examples")}>
        <div className="flex flex-col gap-3.5">
          {sheet.examples.map((x, i) => <ExampleBox key={i} x={x} grid={GRIDS[e.en]?.[i]} />)}
          {sheet.advanced && <ExampleBox x={sheet.advanced} grid={GRIDS[e.en]?.[sheet.examples.length]} advanced />}
        </div>
      </Section>

      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
        <Section title={`💡 ${t("tips")}`}>
          <BulletList items={sheet.tips.map(pick)} mark="✓" />
        </Section>
        <Section title={`⚠️ ${t("pitfalls")}`}>
          <BulletList items={sheet.pitfalls.map(pick)} mark="⚠" />
        </Section>
      </div>

      <div className="mt-2 flex justify-between gap-4">
        <SiblingLink e={prev}>← <Breakable name={nameIn(prev, lang)} /></SiblingLink>
        <SiblingLink e={next} end><Breakable name={nameIn(next, lang)} /> →</SiblingLink>
      </div>
    </>
  );
}

function SiblingLink({ e, end = false, children }: { e: FnEntry; end?: boolean; children: ReactNode }) {
  return (
    <Link to={paths.fn(e.en)}
      className={`block min-w-0 rounded-xl border border-line bg-white px-5 py-[15px] text-sm font-bold shadow-card transition [overflow-wrap:anywhere] hover:border-[#BFD3C4] hover:text-brand ${end ? "text-right" : ""}`}>
      {children}
    </Link>
  );
}

function ExampleBox({ x, grid, advanced = false }: { x: Example; grid?: ExampleGrid; advanced?: boolean }) {
  const { t, pick } = useT();
  return (
    <div className={`rounded-xl border px-5 py-[18px] ${advanced ? "border-[#CBE3CE] bg-[#EFF7EE]" : "border-line bg-[#FBFCF8]"}`}>
      {advanced && <span className="mb-3 inline-block rounded-full bg-sun px-[9px] py-[3px] text-[10px] font-extrabold tracking-[.1em] text-sun-ink">{t("advanced")}</span>}
      <div className="mb-[9px] text-sm font-extrabold">{pick(x.title)}</div>
      {grid ? (
        <>
          <p className="mb-3 text-sm leading-relaxed text-muted">{pick(x.explanation)}</p>
          <ExampleSheet grid={grid} formula={pick(x.formula)} />
        </>
      ) : (
        <>
          <div className={`mb-2.5 inline-block rounded-lg px-3.5 py-[9px] font-mono text-[13.5px] break-all ${advanced ? "bg-brand text-white" : "bg-forest text-[#DFF2E4]"}`}>{pick(x.formula)}</div>
          <p className="text-sm leading-relaxed text-muted">{pick(x.explanation)}</p>
        </>
      )}
    </div>
  );
}

function BulletList({ items, mark }: { items: string[]; mark: string }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((s, i) => (
        <li key={i} className="relative pl-[26px] text-sm leading-relaxed text-soft [overflow-wrap:anywhere]">
          <span className={`absolute left-0 ${mark === "✓" ? "font-extrabold text-brand" : "top-0.5 text-xs"}`}>{mark}</span>{s}
        </li>
      ))}
    </ul>
  );
}

/** Nom long (NB.JOURS.OUVRES.INTL) : il peut passer à la ligne après chaque point, sur mobile. */
function Breakable({ name }: { name: string }) {
  const parts = name.split(".");
  return <>{parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 && <>.<wbr /></>}</span>)}</>;
}
