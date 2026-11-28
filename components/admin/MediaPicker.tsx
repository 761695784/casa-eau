"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Search, Upload } from "lucide-react";
import type { Media } from "@/data/news";
import { siteLibrary } from "@/lib/admin/library";
import { fileToDataUrl } from "@/lib/admin/images";
import { useAdminState } from "@/lib/admin/store";
import { CloseButton, useToast } from "./ui";

/** Importe des fichiers image : redimensionnés dans le navigateur, jamais envoyés. */
export async function importFiles(files: FileList | File[]): Promise<Media[]> {
  const out: Media[] = [];
  for (const file of Array.from(files)) {
    if (!file.type.startsWith("image/")) continue;
    const { src, width, height } = await fileToDataUrl(file, 1400, 0.78);
    out.push({ src, width, height, alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") });
  }
  return out;
}

/** Bouton d'import (fichiers de l'ordinateur ou du téléphone). */
export function ImportButton({ onImported, multiple = false, label = "Importer" }: { onImported: (m: Media[]) => void; multiple?: boolean; label?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  return (
    <>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="sr-only"
        tabIndex={-1}
        onChange={async (e) => {
          if (!e.target.files?.length) return;
          setBusy(true);
          try {
            onImported(await importFiles(e.target.files));
          } catch {
            toast("Image illisible.", "error");
          } finally {
            setBusy(false);
            e.target.value = "";
          }
        }}
      />
      <button type="button" onClick={() => input.current?.click()} className="adm-btn adm-btn-ghost" disabled={busy}>
        <Upload aria-hidden size={17} /> {busy ? "Préparation…" : label}
      </button>
    </>
  );
}

/** Choix d'images dans la médiathèque (photos du site + imports de la démonstration). */
export function MediaPicker({ open, multiple = false, onClose, onPick }: { open: boolean; multiple?: boolean; onClose: () => void; onPick: (m: Media[]) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const s = useAdminState();
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const library = useMemo(
    () => [...s.uploads.map((u) => ({ src: u.src, width: u.width, height: u.height, alt: u.name, from: "Import" })), ...siteLibrary()],
    [s.uploads],
  );
  const shown = library.filter((m) => `${m.alt} ${m.from}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);

  const close = () => {
    setPicked([]);
    setQ("");
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="m-auto h-[min(760px,92svh)] w-[min(1040px,94vw)] rounded-[22px] bg-[#f6faf7] p-0 text-foret shadow-[0_30px_80px_rgba(1,20,8,0.35)] backdrop:bg-foret-900/60"
      aria-label="Médiathèque"
    >
      {open && (
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 border-b border-foret/10 p-4">
            <p className="t-title flex-1 text-[1.4rem]">Médiathèque</p>
            <label className="relative w-[min(280px,50vw)]">
              <span className="sr-only">Rechercher une image</span>
              <Search aria-hidden size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foret/50" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher" className="adm-input !py-2 !pl-9" />
            </label>
            <CloseButton onClick={close} />
          </div>
          <ul className="grid flex-1 grid-cols-2 content-start gap-3 overflow-y-auto p-4 sm:grid-cols-3 lg:grid-cols-5">
            {shown.map((m) => {
              const on = picked.includes(m.src);
              return (
                <li key={m.src}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked((p) => (on ? p.filter((x) => x !== m.src) : multiple ? [...p, m.src] : [m.src]))}
                    className={`group relative block aspect-square w-full overflow-hidden rounded-xl ring-offset-2 transition ${on ? "ring-[3px] ring-casa" : "hover:ring-2 hover:ring-foret/30"}`}
                  >
                    <Image src={m.src} alt={m.alt} fill sizes="200px" className="object-cover" />
                    <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-foret-900/85 to-transparent px-2 pb-1.5 pt-6 text-left text-[0.75rem] text-ecume">{m.from}</span>
                    {on && (
                      <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-casa text-ecume">
                        <Check aria-hidden size={16} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between gap-3 border-t border-foret/10 p-4">
            <span className="text-[0.9rem] text-foret/65">{picked.length ? `${picked.length} sélectionnée${picked.length > 1 ? "s" : ""}` : `${shown.length} images`}</span>
            <div className="flex gap-2">
              <button type="button" onClick={close} className="adm-btn adm-btn-ghost">Annuler</button>
              <button
                type="button"
                disabled={!picked.length}
                onClick={() => {
                  onPick(library.filter((m) => picked.includes(m.src)).map(({ src, width, height, alt }) => ({ src, width, height, alt })));
                  close();
                }}
                className="adm-btn adm-btn-primary"
              >
                Insérer
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
