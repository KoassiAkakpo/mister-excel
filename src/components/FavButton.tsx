import { useT } from "../i18n";
import { useApp } from "../store";

/** Signet favori : petit (cartes) ou bouton complet (fiche). */
export default function FavButton({ en, compact = false }: { en: string; compact?: boolean }) {
  const { t } = useT();
  const on = useApp((s) => s.favs.includes(en));
  const toggle = useApp((s) => s.toggleFav);
  const label = on ? t("favRemove") : t("favAdd");
  if (compact) {
    return (
      <button onClick={() => toggle(en)} title={label} aria-label={label} aria-pressed={on}
        className={`relative z-10 flex size-[30px] flex-none items-center justify-center rounded-lg text-base transition hover:bg-hover ${
          on ? "opacity-100" : "opacity-45 grayscale hover:opacity-80"}`}>🔖</button>
    );
  }
  return (
    <button onClick={() => toggle(en)} aria-pressed={on}
      className={`rounded-[10px] px-[18px] py-2.5 text-[13.5px] font-bold ${on ? "bg-sun text-sun-ink" : "bg-white/15 text-white hover:bg-white/25"}`}>
      🔖 {label}
    </button>
  );
}
