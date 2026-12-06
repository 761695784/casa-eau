"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { voicesIntro } from "@/data/people";

const FILM = {
  /** Même film que l'épisode d'ouverture de « La voix de l'eau », hébergé sur casamancaise.com. */
  src: voicesIntro.video,
  poster: "/assets/images/photos/presentation-poster.webp",
  duration: "2 min 55",
};

/** Ce que l'on voit dans le film, dans l'ordre (repères visuels, sans minutage). */
const CHAPTERS = ["L'histoire commence en Casamance, en 2016", "De la Terre à l'Eau", "Sur le terrain, avec les équipes", "Une bouteille pour chaque occasion", "Les voix de l'équipe"];

/**
 * « Notre histoire » en film : le film de présentation de la marque, placé juste après l'en-tête.
 * Au défilement, le cadre s'ouvre comme un rideau de cinéma ; le film ne se charge qu'au clic.
 */
export function HistoireFilm() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hf-frame",
          { clipPath: "inset(9% 12% 9% 12% round 48px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: ".hf-frame", start: "top 90%", end: "center 55%", scrub: 0.6 } },
        );
        gsap.fromTo(".hf-poster", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hf-frame", start: "top bottom", end: "bottom top", scrub: 0.6 } });
        gsap.from(".hf-line", { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
        gsap.from(".hf-fade", { y: 24, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      });
    },
    { scope: root },
  );

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => video.current?.play().catch(() => undefined));
  };

  return (
    <section ref={root} className="relative bg-foret-900 py-[clamp(80px,13vh,150px)] text-ecume" data-nav-theme="dark" aria-labelledby="hf-title">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
          <h2 id="hf-title" className="t-display fs-1">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hf-line block">Notre histoire,</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hf-line block text-soleil">de la Terre à l&apos;Eau.</span>
            </span>
          </h2>
          <div className="lg:pb-3">
            <p className="hf-fade t-lead max-w-[44ch] text-[1.12rem] text-ecume/85">
              Le film de présentation de la Casamançaise : une source en Casamance, des formats pour chaque occasion et les femmes et les hommes de la SODECA.
            </p>
            <p className="hf-fade mt-4 text-[0.95rem] text-ecume/60">Film · {FILM.duration}</p>
          </div>
        </div>

        <div className="hf-frame relative mt-12 aspect-video w-full overflow-hidden rounded-[28px] bg-black shadow-[0_50px_140px_-40px_rgba(98,168,71,0.55)]">
          {playing && !failed ? (
            <video
              ref={video}
              src={FILM.src}
              poster={FILM.poster}
              controls
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full bg-black object-contain"
              onError={() => setFailed(true)}
            >
              <track kind="captions" />
            </video>
          ) : (
            <button type="button" onClick={play} className="group absolute inset-0 block text-left" aria-label={`Lire le film « Notre histoire, de la Terre à l'Eau » (${FILM.duration})`}>
              <span className="hf-poster absolute inset-0 block">
                <Image src={FILM.poster} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
              </span>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-foret-900/90 via-foret-900/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(18px,3vw,40px)]">
                <span className="flex items-center gap-[clamp(14px,2vw,24px)]">
                  <span aria-hidden className="relative grid size-[clamp(64px,7vw,104px)] shrink-0 place-items-center rounded-full bg-soleil text-foret transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                    <span className="hf-ring absolute inset-0 rounded-full border-2 border-soleil" />
                    <Play size={34} fill="currentColor" className="translate-x-0.5" />
                  </span>
                  <span>
                    <span className="t-display block text-[clamp(1.5rem,3vw,2.8rem)] leading-none">Voir le film</span>
                    <span className="mt-1 block text-[clamp(0.9rem,1.2vw,1.05rem)] text-ecume/80">Notre histoire, de la Terre à l&apos;Eau</span>
                  </span>
                </span>
                <span className="hidden rounded-full bg-foret-900/70 px-4 py-2 text-[0.95rem] backdrop-blur sm:block">{FILM.duration}</span>
              </span>
            </button>
          )}
          {failed && (
            <p role="alert" className="absolute inset-0 grid place-items-center p-6 text-center">
              Le film ne se charge pas. Vérifiez votre connexion puis réessayez.
            </p>
          )}
        </div>

        <ol className="mt-8 grid gap-x-8 gap-y-3 text-[0.98rem] text-ecume/75 sm:grid-cols-2 lg:grid-cols-5">
          {CHAPTERS.map((c, i) => (
            <li key={c} className="hf-fade flex items-baseline gap-3 border-t border-ecume/15 pt-3">
              <span className="t-display text-[1.4rem] leading-none text-soleil">{i + 1}</span>
              {c}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
