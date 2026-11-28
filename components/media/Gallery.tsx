"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { lockScroll } from "@/lib/animations/lenis-store";

export interface Photo {
  src: string;
  alt: string;
  w: number;
  h: number;
}

/** Galerie en colonnes, ouverture en plein écran (dialog natif, flèches clavier). */
export function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    lockScroll(true);
  };
  const step = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length);
  const p = photos[index];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {photos.map((ph, i) => (
          <li key={ph.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button type="button" onClick={() => open(i)} className="group block w-full overflow-hidden rounded-[20px_30px_22px_28px]" aria-label={`Agrandir : ${ph.alt}`}>
              <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Photo agrandie"
        onClose={() => lockScroll(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[94svh] w-[min(1200px,94vw)] bg-transparent p-0 backdrop:bg-foret-900/92"
      >
        <figure className="relative">
          <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="94vw" className="mx-auto h-auto max-h-[82svh] w-auto rounded-[16px] object-contain" />
          <figcaption className="mt-3 text-center text-ecume/85">{p.alt}</figcaption>
        </figure>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="Photo précédente" className="grid h-11 w-11 place-items-center rounded-full bg-ecume text-foret"><ChevronLeft aria-hidden size={20} /></button>
          <form method="dialog"><button aria-label="Fermer" className="grid h-11 w-11 place-items-center rounded-full bg-soleil text-foret"><X aria-hidden size={20} /></button></form>
          <button type="button" onClick={() => step(1)} aria-label="Photo suivante" className="grid h-11 w-11 place-items-center rounded-full bg-ecume text-foret"><ChevronRight aria-hidden size={20} /></button>
        </div>
      </dialog>
    </>
  );
}
