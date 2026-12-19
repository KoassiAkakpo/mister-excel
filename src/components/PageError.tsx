import { useT } from "../i18n";
import { EmptyState } from "./ui";

/** Quand une page ne se charge pas (connexion coupée, nouvelle version en ligne…). */
export default function PageError() {
  const { t } = useT();
  return (
    <EmptyState icon="📡" title={t("pageErrorTitle")}>
      <p className="mb-4">{t("pageError")}</p>
      <button onClick={() => window.location.reload()}
        className="inline-flex items-center gap-2 rounded-[11px] bg-brand px-[22px] py-3 text-sm font-extrabold text-white hover:bg-brand-deep">
        ↻ {t("reload")}
      </button>
    </EmptyState>
  );
}
