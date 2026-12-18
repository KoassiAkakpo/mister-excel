import FunctionCard from "../components/FunctionCard";
import { EmptyState, PageHeader } from "../components/ui";
import { useT } from "../i18n";
import { ENTRIES } from "../lib/functions";
import { useApp } from "../store";

export default function FavoritesPage() {
  const { t } = useT();
  const favs = useApp((s) => s.favs);
  const list = ENTRIES.filter((e) => favs.includes(e.en));
  return (
    <>
      <PageHeader title={t("favTitle")} sub={t("favSub")} />
      {list.length === 0 ? (
        <EmptyState icon="🔖" title={t("favEmptyT")}><p>{t("favEmptyP")}</p></EmptyState>
      ) : (
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-3">
          {list.map((e) => <FunctionCard key={e.en} e={e} />)}
        </div>
      )}
    </>
  );
}
