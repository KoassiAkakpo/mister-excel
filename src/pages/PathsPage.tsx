import { Link } from "react-router";
import { PATHS } from "../data/paths";
import { btnPrimary, PageHeader } from "../components/ui";
import { useT } from "../i18n";
import { BY_EN, nameIn } from "../lib/functions";
import { paths } from "../lib/routes";
import { useApp } from "../store";

export default function PathsPage() {
  const { t, lang, pick } = useT();
  const seen = useApp((s) => s.seen);
  return (
    <>
      <PageHeader title={t("pathsTitle")} sub={t("pathsSub")} />
      {PATHS.map((p) => {
        const done = p.functions.filter((k) => seen.includes(k)).length;
        const pct = Math.round((done / p.functions.length) * 100);
        const nextFn = p.functions.find((k) => !seen.includes(k));
        return (
          <section key={p.id} className="mb-5 rounded-2xl border border-line bg-white p-7 shadow-card">
            <div className="mb-[18px] flex flex-wrap items-start gap-[18px]">
              <div className="flex size-[50px] flex-none items-center justify-center rounded-[13px] text-[23px]" style={{ background: p.bg }}>{p.icon}</div>
              <div>
                <h3 className="mb-1 text-[21px] font-extrabold">{pick(p.title)}</h3>
                <p className="max-w-[520px] text-sm leading-[1.55] text-muted">{pick(p.desc)}</p>
              </div>
              <div className="ml-auto min-w-[150px] text-right">
                <div className="text-2xl font-extrabold" style={{ color: p.color }}>{pct}%</div>
                <div className="text-xs text-muted">{done} {t("on")} {p.functions.length} {t("discovered")}</div>
              </div>
            </div>
            <div className="mb-[18px] h-1.5 overflow-hidden rounded-full bg-[#EEF1E9]">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${pct}%`, background: p.color }} />
            </div>
            <div className="flex flex-wrap gap-[9px]">
              {p.functions.map((k) => {
                const ok = seen.includes(k);
                return (
                  <Link key={k} to={paths.fn(k)}
                    className={`inline-flex items-center gap-[7px] rounded-full border px-[15px] py-2 text-[13px] font-bold transition ${
                      ok ? "border-[#BFE0CD] bg-mint text-brand" : "border-line bg-[#FBFCF8] hover:border-brand hover:text-brand"}`}>
                    {ok && <span className="text-[11px]">✓</span>}{nameIn(BY_EN[k], lang)}
                  </Link>
                );
              })}
            </div>
            {nextFn ? (
              <Link to={paths.fn(nextFn)} className={`${btnPrimary} mt-5`}>{done ? t("continuePath") : t("startPath")} →</Link>
            ) : (
              <button disabled className={`${btnPrimary} mt-5`}>✓ {t("pathDone")}</button>
            )}
          </section>
        );
      })}
    </>
  );
}
