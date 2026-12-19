import { Link } from "react-router";
import type { Track } from "../data/types";
import { useT } from "../i18n";
import { nextTrack } from "../lib/dashboard";
import { paths } from "../lib/routes";
import { useTrackStatuses } from "../lib/tracks";
import { btnPrimary } from "./ui";

/* Le chemin conseillé entre les parcours pratiques (l'ordre de TRACKS). */

/** Les parcours dans l'ordre conseillé, avec leur état : fini, en cours, à faire. */
export function RouteStrip() {
  const { t, pick } = useT();
  const { all, current } = useTrackStatuses();
  return (
    <section aria-labelledby="route-title" className="mb-7 rounded-2xl border border-line bg-white px-6 py-6 shadow-card md:px-7">
      <h2 id="route-title" className="mb-1 text-[19px] font-extrabold tracking-[-.01em]">🗺️ {t("route_title")}</h2>
      <p className="mb-5 max-w-[720px] text-sm leading-[1.55] text-muted">{t("route_sub")}</p>
      <ol className="grid gap-2.5 lg:grid-cols-5">
        {all.map((s, i) => {
          const finished = s.next < 0, now = s.track.id === current;
          return (
            <li key={s.track.id} className="relative">
              <Link to={paths.track(s.track.id)} aria-current={now ? "step" : undefined}
                className={`flex h-full items-center gap-3 rounded-xl border px-3.5 py-3 transition hover:border-[#BFD3C4] lg:flex-col lg:items-start lg:gap-2 ${
                  now ? "border-2 bg-white" : "border-line bg-[#FBFCF8]"}`}
                style={now ? { borderColor: s.track.color } : undefined}>
                <span className={`flex size-8 flex-none items-center justify-center rounded-full text-[13px] font-extrabold ${
                  finished ? "bg-brand text-white" : now ? "text-white" : "border-2 border-line bg-white text-faint"}`}
                  style={now && !finished ? { background: s.track.color } : undefined}>
                  {finished ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-snug font-extrabold">{s.track.icon} {pick(s.track.title)}</span>
                  <span className="mt-0.5 block text-xs font-bold" style={{ color: finished ? undefined : s.track.color }}>
                    {finished ? <span className="text-brand">✓ {t("route_done")}</span>
                      : (now ? t(s.started ? "tr_statusNow" : "route_upNext") + " · " : "") + t("route_steps", { d: s.done, n: s.total })}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** « Parcours 2 sur 5 » : la place d'un parcours dans le chemin. */
export function RoutePos({ track, color }: { track: Track; color?: string }) {
  const { t } = useT();
  const { all } = useTrackStatuses();
  const i = all.findIndex((s) => s.track.id === track.id);
  return (
    <div className="mb-1 text-[11px] font-extrabold tracking-[.1em] uppercase" style={{ color: color ?? track.color }}>
      {t("route_pos", { i: i + 1, n: all.length })}
    </div>
  );
}

/** En bas d'un parcours : le suivant sur le chemin (rien quand tout est fini). */
export function NextTrack({ track }: { track: Track }) {
  const { t, pick } = useT();
  const { all } = useTrackStatuses();
  const nx = nextTrack(all, track.id);
  if (!nx) return null;
  const tr = nx.track;
  return (
    <section aria-labelledby="next-track" className="mb-[18px] rounded-card border-2 bg-white px-6 py-6 shadow-card md:px-7" style={{ borderColor: tr.bg }}>
      <div className="mb-3 text-[11px] font-extrabold tracking-[.12em] text-faint uppercase">{t("route_next")}</div>
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex size-[50px] flex-none items-center justify-center rounded-[13px] text-[23px]" style={{ background: tr.bg }}>{tr.icon}</div>
        <div className="min-w-[200px] flex-1">
          <h2 id="next-track" className="mb-1 text-[19px] font-extrabold">{t("route_nextTitle", { t: pick(tr.title) })}</h2>
          <p className="mb-4 max-w-[600px] text-sm leading-[1.55] text-muted">{pick(tr.desc)}</p>
          <Link to={paths.track(tr.id)} className={btnPrimary}>{t(nx.started ? "route_resume" : "route_start")} →</Link>
        </div>
      </div>
    </section>
  );
}
