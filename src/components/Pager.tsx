import { useT } from "../i18n";

const btn = "flex h-10 min-w-10 items-center justify-center rounded-[10px] border px-3 text-sm font-bold transition";

export default function Pager({ page, pages, start, shown, total, onPage }: {
  page: number; pages: number; start: number; shown: number; total: number; onPage: (n: number) => void;
}) {
  const { t, lang } = useT();
  const nums = [...new Set([1, 2, 3, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return (
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
      <div className="text-[13.5px] text-muted">
        {t("showing")} {start + 1} {t("of")} {start + shown} · {total} {lang === "fr" ? "fonctions" : "functions"}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {nums.map((n, i) => (
          <span key={n} className="contents">
            {i > 0 && n - nums[i - 1] > 1 && <span className="px-0.5 text-faint">…</span>}
            <button onClick={() => onPage(n)} aria-current={n === page ? "page" : undefined}
              className={`${btn} ${n === page ? "border-brand bg-brand text-white" : "border-line bg-white text-soft hover:border-[#BFD3C4]"}`}>{n}</button>
          </span>
        ))}
        <button onClick={() => onPage(page + 1)} disabled={page >= pages}
          className={`${btn} gap-2 border-line bg-white px-[18px] text-soft hover:border-[#BFD3C4] disabled:opacity-45`}>{t("next")} →</button>
      </div>
    </div>
  );
}
