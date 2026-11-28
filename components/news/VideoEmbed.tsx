"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Media, Video } from "@/data/news";

/**
 * Vidéo YouTube en « façade » : rien n'est chargé depuis YouTube avant le clic
 * (ni lecteur, ni cookies, ni miniature). Au clic, lecteur youtube-nocookie en lecture automatique.
 */
export function VideoEmbed({ video, poster }: { video: Video; poster?: Media }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[22px_34px_24px_30px] bg-foret-900">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block text-left text-ecume" aria-label={`Lire la vidéo : ${video.title}`}>
          {poster ? (
            <Image src={poster.src} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-[1.03]" />
          ) : (
            <span aria-hidden className="absolute inset-0 bg-[url('/assets/images/textures/palmes.webp')] bg-[length:60%] bg-right-top bg-no-repeat opacity-20" />
          )}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-foret-900/90 via-foret-900/30 to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-soleil text-foret shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 sm:size-24">
              <Play aria-hidden size={34} className="translate-x-0.5" fill="currentColor" />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <span className="block text-[0.85rem] text-ecume/75">Vidéo · YouTube</span>
            <span className="t-title mt-1 block text-[clamp(1.2rem,2.2vw,1.8rem)]">{video.title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
