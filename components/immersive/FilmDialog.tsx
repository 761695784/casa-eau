"use client";

import { useRef } from "react";
import { lockScroll } from "@/lib/animations/lenis-store";

interface Props {
  src: string;
  poster: string;
  title: string;
  label: string;
  className?: string;
  /** « card » : vignette cliquable avec l'affiche du film (médiathèque). */
  variant?: "button" | "card";
  /** Format de la vidéo, pour la boîte de dialogue. */
  square?: boolean;
}

/** Bouton + boîte de dialogue native : le film (avec son) n'est chargé qu'à l'ouverture. */
export function FilmDialog({ src, poster, title, label, className = "", variant = "button", square = false }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (!d || !v) return;
    if (!v.src) v.src = src;
    d.showModal();
    lockScroll(true);
    v.play().catch(() => undefined);
  };

  const onClose = () => {
    videoRef.current?.pause();
    lockScroll(false);
  };

  return (
    <>
      {variant === "card" ? (
        <button type="button" onClick={open} className={`group relative block w-full overflow-hidden rounded-[22px_34px_24px_30px] bg-foret text-left text-ecume ${className}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0)_45%,rgba(3,36,15,0.85)_100%)]" />
          <span className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-soleil text-foret transition-transform duration-300 group-hover:scale-110">
              <svg width="14" height="16" viewBox="0 0 14 16"><path d="M1 1.8v12.4a.8.8 0 0 0 1.2.7l10.4-6.2a.8.8 0 0 0 0-1.4L2.2 1.1A.8.8 0 0 0 1 1.8Z" fill="currentColor" /></svg>
            </span>
            <span className="font-semibold leading-tight">{label}</span>
          </span>
        </button>
      ) : (
        <button type="button" onClick={open} className={`btn btn-ghost ${className}`}>
          <svg aria-hidden width="14" height="16" viewBox="0 0 14 16">
            <path d="M1 1.8v12.4a.8.8 0 0 0 1.2.7l10.4-6.2a.8.8 0 0 0 0-1.4L2.2 1.1A.8.8 0 0 0 1 1.8Z" fill="currentColor" />
          </svg>
          {label}
        </button>
      )}
      <dialog
        ref={dialogRef}
        onClose={onClose}
        aria-label={title}
        className={`m-auto bg-transparent ${square ? "w-[min(720px,94vw)]" : "w-[min(1100px,94vw)]"} p-0 backdrop:bg-foret-900/90`}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      >
        <div className="relative overflow-hidden rounded-[20px] bg-black">
          <video ref={videoRef} poster={poster} controls playsInline preload="none" className={`w-full ${square ? "aspect-square" : "aspect-video"}`} />
          <form method="dialog" className="absolute right-3 top-3">
            <button className="flex h-11 items-center rounded-full bg-ecume px-4 text-sm font-semibold text-foret">Fermer</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
