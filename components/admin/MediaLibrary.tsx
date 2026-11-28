"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Check, Copy, HardDrive, ImageIcon, Search, Trash2, Upload } from "lucide-react";
import { siteLibrary } from "@/lib/admin/library";
import { formatBytes } from "@/lib/admin/images";
import { STORAGE_BUDGET, StorageFullError, log, now, storageUsed, uid, update, useAdminState } from "@/lib/admin/store";
import { importFiles } from "./MediaPicker";
import { Card, CloseButton, PageHead, Pill, useConfirm, useToast } from "./ui";

type Item = { key: string; src: string; width: number; height: number; alt: string; from: string; upload?: string; bytes?: number };

/** Médiathèque : photos du site (lecture seule) et imports de la démonstration (dans le navigateur). */
export function MediaLibrary() {
  const s = useAdminState();
  const toast = useToast();
  const { ask, node } = useConfirm();
  const [tab, setTab] = useState<"tout" | "imports" | "site">("tout");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Item | null>(null);
  const [drag, setDrag] = useState(false);
  const [copied, setCopied] = useState(false);

  const items: Item[] = useMemo(
    () => [
      ...s.uploads.map((u) => ({ key: u.id, src: u.src, width: u.width, height: u.height, alt: u.name, from: "Import de la démonstration", upload: u.id, bytes: u.bytes })),
      ...siteLibrary().map((m) => ({ key: m.src, ...m })),
    ],
    [s.uploads],
  );
  const shown = items.filter((i) => (tab === "imports" ? i.upload : tab === "site" ? !i.upload : true) && `${i.alt} ${i.from}`.toLowerCase().includes(q.toLowerCase()));
  // Lecture du stockage seulement côté client (ce composant n'est rendu qu'après montage).
  const used = useMemo(() => (s ? storageUsed() : 0), [s]);

  const add = async (files: FileList | File[]) => {
    try {
      const media = await importFiles(files);
      if (!media.length) return;
      update((st) =>
        log(
          { ...st, uploads: [...media.map((m) => ({ id: uid(), name: m.alt, src: m.src, width: m.width, height: m.height, bytes: Math.round((m.src.length * 3) / 4), addedAt: now() })), ...st.uploads] },
          `${media.length} photo${media.length > 1 ? "s" : ""} importée${media.length > 1 ? "s" : ""}`,
        ),
      );
      toast(`${media.length} photo${media.length > 1 ? "s" : ""} ajoutée${media.length > 1 ? "s" : ""}`);
    } catch (e) {
      toast(e instanceof StorageFullError ? "Espace de démonstration plein." : "Import impossible.", "error");
    }
  };

  return (
    <div className="grid gap-6">
      {node}
      <PageHead title="Médiathèque" intro="Les photos du site et celles que vous importez. Les imports sont redimensionnés et restent dans ce navigateur." />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            add(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-dashed px-6 py-10 text-center transition-colors ${drag ? "border-casa bg-menthe" : "border-foret/20 bg-white hover:border-casa"}`}
        >
          <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => e.target.files && add(e.target.files).finally(() => (e.target.value = ""))} />
          <span className="grid size-12 place-items-center rounded-full bg-menthe text-casa">
            <Upload aria-hidden size={22} />
          </span>
          <span className="font-semibold">Glissez vos photos ici ou cliquez pour choisir</span>
          <span className="text-[0.88rem] text-foret/60">JPEG, PNG ou WebP — redimensionnées à 1 400 px</span>
        </label>
        <Card className="grid content-center gap-3">
          <p className="flex items-center gap-2 font-semibold">
            <HardDrive aria-hidden size={18} className="text-casa" /> Espace de démonstration
          </p>
          <div className="h-2.5 overflow-hidden rounded-full bg-foret/8">
            <div className="h-full rounded-full bg-casa transition-[width]" style={{ width: `${Math.min(100, (used / STORAGE_BUDGET) * 100)}%` }} />
          </div>
          <p className="text-[0.88rem] text-foret/65">
            {formatBytes(used)} utilisés sur environ {formatBytes(STORAGE_BUDGET)} (limite du navigateur). En production, les fichiers iraient sur le serveur.
          </p>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filtrer" className="flex gap-1 rounded-2xl bg-white p-1 shadow-[inset_0_0_0_1px_rgba(3,36,15,0.08)]">
          {(
            [
              ["tout", "Tout", items.length],
              ["imports", "Mes imports", s.uploads.length],
              ["site", "Photos du site", items.length - s.uploads.length],
            ] as const
          ).map(([k, label, n]) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-9 rounded-xl px-3 text-[0.9rem] font-semibold ${tab === k ? "bg-foret text-ecume" : "text-foret/75 hover:bg-foret/5"}`}>
              {label} <span className="opacity-60">{n}</span>
            </button>
          ))}
        </div>
        <label className="relative ml-auto block min-w-[220px] flex-1 sm:flex-none">
          <span className="sr-only">Rechercher</span>
          <Search aria-hidden size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foret/50" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une photo" className="adm-input !pl-9" />
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-foret/65">{tab === "imports" ? "Aucun import pour l'instant : déposez une photo ci-dessus." : "Aucune photo ne correspond."}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {shown.map((i) => (
            <li key={i.key}>
              <button type="button" onClick={() => setSelected(i)} className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-menthe ring-casa ring-offset-2 hover:ring-2">
                <Image src={i.src} alt={i.alt} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                {i.upload && <span className="absolute left-2 top-2 rounded-full bg-soleil px-2 py-0.5 text-[0.72rem] font-bold text-foret">Import</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-foret-900/60 p-4" role="dialog" aria-modal="true" aria-label="Détails de la photo" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <div className="grid max-h-[92svh] w-[min(980px,100%)] overflow-hidden rounded-[22px] bg-white text-foret md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="relative min-h-[280px] bg-foret-900">
              <Image src={selected.src} alt={selected.alt} fill sizes="600px" className="object-contain" />
            </div>
            <div className="grid content-start gap-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="t-title text-[1.3rem] leading-tight">{selected.alt || "Sans description"}</p>
                <CloseButton onClick={() => setSelected(null)} />
              </div>
              <dl className="grid gap-2 text-[0.92rem]">
                <div className="flex justify-between gap-3"><dt className="text-foret/60">Origine</dt><dd className="text-right font-semibold">{selected.from}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-foret/60">Dimensions</dt><dd className="font-semibold">{selected.width} × {selected.height} px</dd></div>
                {selected.bytes && <div className="flex justify-between gap-3"><dt className="text-foret/60">Poids</dt><dd className="font-semibold">{formatBytes(selected.bytes)}</dd></div>}
                <div className="flex justify-between gap-3"><dt className="text-foret/60">Statut</dt><dd>{selected.upload ? <Pill tone="sun">Démonstration</Pill> : <Pill tone="green">Sur le site</Pill>}</dd></div>
              </dl>
              {!selected.upload && (
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(selected.src);
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1800);
                    } catch {}
                  }}
                >
                  {copied ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />} {copied ? "Chemin copié" : "Copier le chemin"}
                </button>
              )}
              {selected.upload && (
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost text-[#b3261e]"
                  onClick={async () => {
                    if (!(await ask("Supprimer cette photo ?", "Elle disparaît de la médiathèque. Les articles qui l'utilisent la conservent."))) return;
                    update((st) => log({ ...st, uploads: st.uploads.filter((u) => u.id !== selected.upload) }, "Photo supprimée de la médiathèque"));
                    setSelected(null);
                    toast("Photo supprimée");
                  }}
                >
                  <Trash2 aria-hidden size={16} /> Supprimer
                </button>
              )}
              <p className="flex items-start gap-2 text-[0.82rem] text-foret/55">
                <ImageIcon aria-hidden size={15} className="mt-0.5 shrink-0" /> Pour l&apos;utiliser, ouvrez un article et choisissez « Médiathèque ».
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
