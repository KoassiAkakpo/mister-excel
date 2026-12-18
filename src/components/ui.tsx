import type { ReactNode } from "react";
import { useT } from "../i18n";

/* Petites briques partagées par plusieurs pages. */

export function PageHeader({ title, sub }: { title: string; sub: string }) {
  const { t } = useT();
  return (
    <>
      <div className="mb-2.5 text-[11.5px] font-extrabold tracking-[.1em] text-brand">{t("eyebrow")}</div>
      <h1 className="mb-2.5 text-[29px] font-extrabold tracking-[-.025em] md:text-[38px]">{title}</h1>
      <p className="mb-[26px] text-[16.5px] text-muted">{sub}</p>
    </>
  );
}

export function EmptyState({ icon, title, children }: { icon: string; title: string; children?: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-[#CBD5C6] bg-white px-[30px] py-14 text-center text-muted">
      <div className="mb-3.5 text-[40px]">{icon}</div>
      <h3 className="mb-2 text-[19px] font-bold text-ink">{title}</h3>
      <div className="mx-auto max-w-[420px] text-[14.5px] leading-relaxed">{children}</div>
    </div>
  );
}

/** Bloc blanc à bords arrondis des fiches. */
export function Section({ title, children, className = "", id }: { title?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`mb-[18px] rounded-card border border-line bg-white px-7 py-[26px] shadow-card ${className}`}>
      {title && <h3 className="mb-4 text-[19px] font-extrabold tracking-[-.01em]">{title}</h3>}
      {children}
    </section>
  );
}

export const btnPrimary = "inline-flex items-center gap-[9px] rounded-[11px] bg-brand px-[22px] py-3 text-sm font-extrabold text-white hover:bg-brand-deep disabled:bg-[#C9D4C9]";
