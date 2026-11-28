"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Download, Megaphone, RotateCcw, ShieldCheck, X } from "lucide-react";
import { EMPTY, log, update, useAdminState } from "@/lib/admin/store";
import { Card, Field, PageHead, useConfirm, useToast } from "./ui";

const rights: [string, boolean, boolean][] = [
  ["Rédiger et enregistrer des brouillons", true, true],
  ["Importer des photos", true, true],
  ["Publier ou mettre à jour un article", true, false],
  ["Supprimer un article ou un message", true, false],
  ["Régler le bandeau d'information", true, false],
  ["Réinitialiser la démonstration", true, false],
];

export function SettingsView() {
  const s = useAdminState();
  const toast = useToast();
  const { ask, node } = useConfirm();
  const [text, setText] = useState(s.announcement.text);
  const [href, setHref] = useState(s.announcement.href);
  const [enabled, setEnabled] = useState(s.announcement.enabled);

  if (s.session?.role !== "admin") {
    return (
      <Card>
        <p className="t-title text-[1.3rem]">Accès réservé</p>
        <p className="mt-2 text-foret/70">Les paramètres du site sont réservés à l&apos;administrateur.</p>
      </Card>
    );
  }

  const saveAnnouncement = () => {
    update((st) => log({ ...st, announcement: { enabled, text: text.trim(), href: href.trim() } }, enabled ? "Bandeau d'information activé" : "Bandeau d'information désactivé"));
    toast(enabled ? "Bandeau publié sur le site" : "Bandeau désactivé");
  };

  const exportJson = () => {
    const payload = { exportedAt: new Date().toISOString(), articles: Object.values(s.articles), deleted: s.deleted };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "casamancaise-actualites-demo.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("Export téléchargé");
  };

  return (
    <div className="grid gap-6">
      {node}
      <PageHead title="Paramètres" intro="Réglages du site et de la démonstration." />

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="grid gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-menthe text-casa">
              <Megaphone aria-hidden size={19} />
            </span>
            <div>
              <h2 className="t-title text-[1.3rem]">Bandeau d&apos;information</h2>
              <p className="text-[0.9rem] text-foret/65">Un message court affiché en bas de toutes les pages du site.</p>
            </div>
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-[#f6faf7] px-4 py-3">
            <span className="font-semibold">Afficher le bandeau</span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              onClick={() => setEnabled((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${enabled ? "bg-casa" : "bg-foret/20"}`}
            >
              <span className={`absolute top-1 grid size-5 place-items-center rounded-full bg-white transition-[left] ${enabled ? "left-6" : "left-1"}`}>
                {enabled ? <Check aria-hidden size={12} className="text-casa" /> : <X aria-hidden size={12} className="text-foret/50" />}
              </span>
            </button>
          </label>
          <Field label="Message" htmlFor="ann-text" hint={`${text.length} / 120`}>
            <input id="ann-text" maxLength={120} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex. : Retrouvez-nous au SIAGRO, stand 12" className="adm-input" />
          </Field>
          <Field label="Lien (facultatif)" htmlFor="ann-href" hint="Une page du site, par exemple /actualites">
            <input id="ann-href" value={href} onChange={(e) => setHref(e.target.value)} placeholder="/actualites" className="adm-input" />
          </Field>
          {text.trim() && (
            <div className="flex items-center gap-3 rounded-full bg-foret px-5 py-3 text-ecume">
              <span aria-hidden className="size-2 rounded-full bg-soleil" />
              <span className="text-[0.92rem] font-semibold">{text}</span>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={saveAnnouncement} className="adm-btn adm-btn-primary" disabled={enabled && !text.trim()}>
              Enregistrer
            </button>
            <Link href="/" target="_blank" className="adm-btn adm-btn-ghost">
              Voir le site
            </Link>
          </div>
        </Card>

        <Card className="grid content-start gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-menthe text-casa">
              <ShieldCheck aria-hidden size={19} />
            </span>
            <h2 className="t-title text-[1.3rem]">Rôles et droits</h2>
          </div>
          <table className="w-full text-left text-[0.92rem]">
            <thead className="text-foret/60">
              <tr>
                <th className="py-2 font-semibold">Action</th>
                <th className="py-2 text-center font-semibold">Admin.</th>
                <th className="py-2 text-center font-semibold">Rédacteur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foret/8">
              {rights.map(([label, a, r]) => (
                <tr key={label}>
                  <td className="py-2.5">{label}</td>
                  {[a, r].map((ok, i) => (
                    <td key={i} className="py-2.5 text-center">
                      {ok ? <Check aria-label="Oui" size={17} className="inline text-casa" /> : <X aria-label="Non" size={17} className="inline text-foret/35" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="grid content-start gap-3">
          <h2 className="t-title text-[1.3rem]">Exporter les actualités</h2>
          <p className="text-foret/70">
            Télécharge, au format JSON, les articles créés ou modifiés dans cette démonstration : c&apos;est le format qu&apos;utilisera le futur back-office.
          </p>
          <button type="button" onClick={exportJson} className="adm-btn adm-btn-ghost w-fit" disabled={!Object.keys(s.articles).length && !s.deleted.length}>
            <Download aria-hidden size={17} /> Télécharger le JSON
          </button>
        </Card>

        <Card className="grid content-start gap-3 border-[#b3261e]/20">
          <h2 className="t-title text-[1.3rem]">Réinitialiser la démonstration</h2>
          <p className="text-foret/70">Efface articles créés ou modifiés, photos importées, messages, bandeau et journal d&apos;activité de ce navigateur.</p>
          <button
            type="button"
            className="adm-btn w-fit bg-[#b3261e] text-white hover:bg-[#8f1e18]"
            onClick={async () => {
              if (!(await ask("Tout réinitialiser ?", "Le site revient exactement à son état d'origine sur ce navigateur.", "Réinitialiser"))) return;
              update((st) => log({ ...EMPTY, session: st.session }, "Démonstration réinitialisée"));
              setText("");
              setHref("");
              setEnabled(false);
              toast("Démonstration réinitialisée");
            }}
          >
            <RotateCcw aria-hidden size={17} /> Réinitialiser
          </button>
        </Card>
      </div>
    </div>
  );
}
