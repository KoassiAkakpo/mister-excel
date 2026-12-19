import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { PLAYGROUNDS } from "../data/playgrounds";
import { TRACKS } from "../data/tracks";
import { btnPrimary, PageHeader, Section } from "../components/ui";
import { useT } from "../i18n";
import { ENTRIES } from "../lib/functions";
import {
  fileName, fromLinkData, gain, isEmpty, LINK_KEY, linkDataIn, merge, parseFile, toFile, toLinkData, type ProgressData,
} from "../lib/progressFile";
import { paths } from "../lib/routes";
import { isPracticed } from "../playground/progress";
import { useApp, useToast } from "../store";

const btnAlt = "inline-flex items-center gap-2 rounded-[11px] border border-line bg-white px-[18px] py-3 text-sm font-bold transition hover:border-[#BFD3C4] hover:text-brand disabled:opacity-45 disabled:hover:border-line disabled:hover:text-inherit";

export default function ProgressPage() {
  const { t } = useT();
  const favs = useApp((s) => s.favs);
  const seen = useApp((s) => s.seen);
  const solved = useApp((s) => s.solved);
  const setProgress = useApp((s) => s.setProgress);
  const toast = useToast((s) => s.show);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [fromFile, setFromFile] = useState<ProgressData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const mine: ProgressData = useMemo(() => ({ favs, seen, solved }), [favs, seen, solved]);
  const stats = useMemo(() => ({
    seen: seen.length,
    practiced: Object.keys(PLAYGROUNDS).filter((en) => isPracticed(en, solved)).length,
    solved: Object.values(solved).reduce((k, l) => k + l.length, 0),
    tracks: TRACKS.filter((tr) => tr.steps.every((st) => isPracticed(st.fn, solved))).length,
  }), [seen, solved]);

  // Une progression qui arrive par le lien (#importer=…) ou par un fichier.
  const linkData = linkDataIn(hash);
  const fromLink = useMemo(() => (linkData ? fromLinkData(linkData) : null), [linkData]);
  const incoming = fromFile ?? fromLink;
  const badLink = linkData !== null && fromLink === null;
  const clearIncoming = () => {
    setFromFile(null);
    if (hash) navigate(paths.progress, { replace: true });
  };
  const accept = () => {
    if (!incoming) return;
    setProgress(merge(mine, incoming));
    clearIncoming();
    toast(t("pr_merged"));
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([toFile(mine)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: fileName() });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const link = `${window.location.origin}${paths.progress}#${LINK_KEY}=${toLinkData(mine)}`;
  const copyLink = () => {
    navigator.clipboard?.writeText(link).then(() => toast(t("pr_linkCopied")), () => undefined);
  };
  const canShare = typeof navigator.share === "function";
  const share = () => { navigator.share?.({ title: "MisterExcel", url: link }).catch(() => undefined); };

  const onFile = async (ev: ChangeEvent<HTMLInputElement>) => {
    const f = ev.target.files?.[0];
    ev.target.value = ""; // pour pouvoir choisir à nouveau le même fichier
    if (!f) return;
    const d = parseFile(await f.text());
    setError(d ? null : t("pr_badFile"));
    setFromFile(d);
    if (d) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const empty = isEmpty(mine);
  const tile = (n: number, label: string, of?: number) => (
    <div className="rounded-xl border border-line bg-white px-5 py-4 shadow-card">
      <div className="text-[26px] font-extrabold text-brand">{n}{of !== undefined && <span className="text-[15px] font-bold text-faint"> / {of}</span>}</div>
      <div className="text-[13px] font-semibold text-muted">{label}</div>
    </div>
  );

  return (
    <>
      <PageHeader title={t("pr_title")} sub={t("pr_sub")} />

      {badLink && (
        <div role="alert" className="mb-5 rounded-card border border-[#F5C2C0] bg-[#FDECEC] px-5 py-4 text-sm font-semibold text-[#8A1C14]">
          {t("pr_badLink")}
          <button onClick={clearIncoming} className="ml-3 underline">{t("pr_close")}</button>
        </div>
      )}
      {incoming && <Incoming data={incoming} mine={mine} viaLink={!fromFile} onAccept={accept} onCancel={clearIncoming} />}

      <div className="mb-[18px] grid grid-cols-2 gap-3 md:grid-cols-4">
        {tile(stats.seen, t("pr_seen"), ENTRIES.length)}
        {tile(stats.practiced, t("pr_practiced"), Object.keys(PLAYGROUNDS).length)}
        {tile(stats.solved, t("pr_solved"))}
        {tile(stats.tracks, t("pr_tracks"), TRACKS.length)}
      </div>
      <p className="mb-7 rounded-xl bg-[#F2F6EC] px-5 py-4 text-sm leading-relaxed text-soft">🔒 {t("pr_local")}</p>

      <Section title={t("pr_takeTitle")}>
        {empty && <p className="mb-4 text-sm text-muted">{t("pr_nothing")}</p>}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="mb-1.5 font-extrabold">🔗 {t("pr_linkTitle")}</h4>
            <p className="mb-3.5 text-sm leading-relaxed text-muted">{t("pr_linkText")}</p>
            <div className="flex flex-wrap gap-2.5">
              <button onClick={copyLink} disabled={empty} className={btnPrimary}>{t("pr_copyLink")}</button>
              {canShare && <button onClick={share} disabled={empty} className={btnAlt}>{t("pr_share")}</button>}
            </div>
          </div>
          <div>
            <h4 className="mb-1.5 font-extrabold">💾 {t("pr_fileTitle")}</h4>
            <p className="mb-3.5 text-sm leading-relaxed text-muted">{t("pr_fileText")}</p>
            <div className="flex flex-wrap gap-2.5">
              <button onClick={download} disabled={empty} className={btnAlt}>{t("pr_download")}</button>
              <button onClick={() => fileInput.current?.click()} className={btnAlt}>{t("pr_import")}</button>
              <input ref={fileInput} type="file" accept="application/json,.json" onChange={onFile} className="hidden" />
            </div>
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-[#8A1C14]">{error}</p>}
          </div>
        </div>
      </Section>

      <Section title={t("pr_resetTitle")}>
        <p className="mb-3.5 text-sm leading-relaxed text-muted">{t("pr_resetText")}</p>
        {!confirmReset ? (
          <button onClick={() => setConfirmReset(true)} disabled={empty} className={btnAlt}>{t("pr_reset")}</button>
        ) : (
          <div className="rounded-xl border border-[#F5C2C0] bg-[#FDECEC] px-5 py-4">
            <p className="mb-3 text-sm font-semibold text-[#8A1C14]">{t("pr_resetConfirm")}</p>
            <div className="flex flex-wrap gap-2.5">
              <button onClick={() => { setProgress({ favs: [], seen: [], solved: {} }); setConfirmReset(false); toast(t("pr_resetDone")); }}
                className="inline-flex items-center rounded-[11px] bg-[#B42318] px-[18px] py-3 text-sm font-extrabold text-white hover:bg-[#912018]">{t("pr_resetYes")}</button>
              <button onClick={() => setConfirmReset(false)} className={btnAlt}>{t("pr_cancel")}</button>
            </div>
          </div>
        )}
      </Section>
    </>
  );
}

/** Aperçu d'une progression qui arrive, avant de l'ajouter. */
function Incoming({ data, mine, viaLink, onAccept, onCancel }: {
  data: ProgressData; mine: ProgressData; viaLink: boolean; onAccept: () => void; onCancel: () => void;
}) {
  const { t } = useT();
  const plus = gain(mine, data);
  const nothingNew = !plus.seen && !plus.solved && !plus.favs;
  const count = { seen: data.seen.length, solved: Object.values(data.solved).reduce((k, l) => k + l.length, 0), favs: data.favs.length };
  return (
    <section role="status" className="mb-6 rounded-card border-2 border-brand bg-mint px-6 py-5">
      <h2 className="mb-1.5 text-[18px] font-extrabold text-forest">📥 {viaLink ? t("pr_fromLink") : t("pr_fromFile")}</h2>
      <p className="mb-1 text-sm text-soft">{t("pr_contains", count)}</p>
      <p className="mb-4 text-sm font-semibold text-forest">{nothingNew ? t("pr_nothingNew") : t("pr_adds", plus)}</p>
      <div className="flex flex-wrap gap-2.5">
        {!nothingNew && <button onClick={onAccept} className={btnPrimary}>{t("pr_merge")}</button>}
        <button onClick={onCancel} className={btnAlt}>{nothingNew ? t("pr_close") : t("pr_cancel")}</button>
      </div>
    </section>
  );
}
