import { Link } from "react-router";
import { CATS } from "../data/categories";
import { PLAYGROUND_IDS } from "../data/playgroundIds";
import type { FnEntry } from "../data/types";
import { useT } from "../i18n";
import { formulaOf, nameIn } from "../lib/functions";
import { levelName } from "../lib/levels";
import { paths } from "../lib/routes";
import { useApp } from "../store";
import FavButton from "./FavButton";

export default function FunctionCard({ e }: { e: FnEntry }) {
  const { t, lang, pick } = useT();
  const seen = useApp((s) => s.seen.includes(e.en));
  const cat = CATS[e.cat];
  return (
    <article className="group relative flex flex-col rounded-card border border-line bg-white p-[22px] shadow-card transition duration-200 hover:-translate-y-[3px] hover:border-[#C6D8C9] hover:shadow-lift">
      <div className="mb-3 flex items-baseline justify-between">
        <div className="flex min-w-0 items-baseline gap-2.5">
          {/* Le lien couvre toute la carte (::after), le bouton favori reste cliquable au-dessus. */}
          <Link to={paths.fn(e.en)} className="text-[19px] font-extrabold tracking-[-.01em] whitespace-nowrap after:absolute after:inset-0 after:content-['']">
            {nameIn(e, lang)}
          </Link>
          <span className="text-[11.5px] font-bold tracking-[.04em] text-faint">{nameIn(e, lang === "fr" ? "en" : "fr")}</span>
          {seen && <span className="inline-block size-[7px] rounded-full bg-brand" title="✓" />}
        </div>
        <FavButton en={e.en} compact />
      </div>
      <p className="mb-4 min-h-11 text-sm leading-[1.55] text-muted">{pick(e.curated?.desc ?? e.desc)}</p>
      <div className="mb-4 truncate rounded-[9px] bg-subtle px-3.5 py-[11px] font-mono text-[12.5px] text-[#33513F]">{formulaOf(e, lang)}</div>
      <div className="mt-auto flex flex-wrap items-center gap-2.5">
        <span className="rounded-full px-[11px] py-1 text-xs font-bold" style={{ background: cat.bg, color: cat.color }}>{pick(cat.name)}</span>
        <span className="text-[12.5px] font-semibold text-faint">{levelName(e.level, lang)}</span>
        {PLAYGROUND_IDS.has(e.en) && (
          <span className="rounded-full bg-sun-soft px-[9px] py-[3px] text-[11px] font-extrabold whitespace-nowrap text-[#8A6D00]">▶ {t("pg_interactive")}</span>
        )}
        <span className="ml-auto text-[17px] font-extrabold text-brand transition group-hover:translate-x-1">→</span>
      </div>
    </article>
  );
}
