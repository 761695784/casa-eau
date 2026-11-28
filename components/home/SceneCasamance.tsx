"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Slide = { src: string; alt: string; title: string; text: string };

/** Photos de la campagne « de la Terre à l'Eau » (casamancaise.com) ; légendes éditoriales du concept. */
const slides: Slide[] = [
  {
    src: "/assets/images/casamance/chemin-ecole.webp",
    alt: "Deux écoliers main dans la main sur un chemin de terre rouge bordé de verdure",
    title: "De la Terre à l'Eau",
    text: "La campagne relie la terre, les femmes et les hommes qui l'habitent, et l'eau qu'elle nous offre.",
  },
  {
    src: "/assets/images/casamance/palmier-jaune.webp",
    alt: "Une femme en robe jaune appuyée sur un palmier penché au-dessus du bolong",
    title: "Un jardin luxuriant",
    text: "La Casamance, jardin luxuriant du Sénégal : le fleuve, les bolongs, les rôniers.",
  },
  {
    src: "/assets/images/casamance/regard.webp",
    alt: "Portrait d'une femme drapée de bleu, regard vers l'horizon",
    title: "Boucotte Diembéring",
    text: "C'est ici que l'eau est puisée et mise en bouteille.",
  },
  {
    src: "/assets/images/casamance/lumiere.webp",
    alt: "Une jeune femme, les yeux mi-clos, dans la lumière du soir",
    title: "Un retour aux racines",
    text: "Plus qu'une eau : la promesse d'un retour aux racines africaines.",
  },
  {
    src: "/assets/images/casamance/fromager.webp",
    alt: "Une femme en robe rouge assise sur les racines d'un fromager",
    title: "Ceux qui y vivent",
    text: "Avant d'être une bouteille, la Casamançaise est un paysage et ceux qui l'habitent.",
  },
  {
    src: "/assets/images/casamance/case.webp",
    alt: "Une personne en vert lève les mains vers le ciel devant une case au toit de chaume",
    title: "Naturelle comme j'aime",
    text: "Une eau qui porte le nom de sa région.",
  },
];

const N = slides.length;
const STEP = 360 / N;
const DELAY = 3.4; // secondes à l'écran avant de tourner
const indexOf = (v: number) => ((Math.round(-v / STEP) % N) + N) % N;

/**
 * A06 — Au cœur de la Casamance.
 * Un anneau 3D de six photos de la campagne : toutes les 3,4 s il tourne et amène
 * la photo suivante face au visiteur, sa légende se lève. Glisser pour tourner à la main,
 * flèches, points, clavier, pause. Mouvement réduit : pas de lecture automatique, bascule directe.
 */
export function SceneCasamance() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const rot = useRef({ v: 0 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false); // survol, focus ou glisser en cours
  const visible = useInView(root, "-10% 0px");
  const reduced = useReducedMotion();

  const render = useCallback(() => {
    if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${rot.current.v}deg)`;
  }, []);

  const goTo = useCallback(
    (target: number) => {
      // Chemin le plus court vers la cible.
      const cur = rot.current.v;
      const curIdx = Math.round(-cur / STEP);
      let delta = (((target - curIdx) % N) + N) % N;
      if (delta > N / 2) delta -= N;
      const to = -(curIdx + delta) * STEP;
      gsap.killTweensOf(rot.current);
      if (reduced) {
        rot.current.v = to;
        render();
      } else {
        gsap.to(rot.current, { v: to, duration: 1.5, ease: "power3.inOut", onUpdate: render });
      }
      setActive(indexOf(to));
    },
    [reduced, render],
  );

  // Lecture automatique : seulement visible, onglet actif, ni survol ni glisser, pas de mouvement réduit.
  const autoplay = playing && !hold && visible && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const call = gsap.delayedCall(DELAY, () => goTo(active + 1));
    return () => {
      call.kill();
    };
  }, [autoplay, active, goTo]);

  // Barre de progression du point actif, synchronisée avec la lecture.
  useGSAP(
    () => {
      const bar = root.current?.querySelector<HTMLElement>(`[data-dot="${active}"] .a06-fill`);
      gsap.set(".a06-fill", { scaleX: 0 });
      if (!bar) return;
      if (autoplay) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DELAY, ease: "none" });
      else gsap.set(bar, { scaleX: 1 });
    },
    { scope: root, dependencies: [active, autoplay] },
  );

  // Entrée : l'anneau se redresse et le titre se lève.
  useGSAP(
    () => {
      render();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".a06-heading-line", { yPercent: 110, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 75%" } });
        gsap.fromTo(
          ".a06-tilt",
          { rotateX: 14, yPercent: 8 },
          { rotateX: 0, yPercent: 0, ease: "none", scrollTrigger: { trigger: ".a06-stage", start: "top bottom", end: "center center", scrub: 0.6 } },
        );
      });
    },
    { scope: root },
  );

  // Glisser pour tourner.
  const drag = useRef<{ x: number; v: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gsap.killTweensOf(rot.current);
    drag.current = { x: e.clientX, v: rot.current.v, moved: false };
    setHold(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6 && !d.moved) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) {
      rot.current.v = d.v + (dx / window.innerWidth) * 140;
      render();
    }
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    setHold(false);
    if (d?.moved) goTo(indexOf(rot.current.v));
  };

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-foret py-[clamp(72px,12svh,140px)] text-ecume"
      data-nav-theme="dark"
      aria-labelledby="a06-title"
    >
      {/* Lumière d'ambiance : la photo active, très floue, colore toute la section. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {slides.map((s, i) => (
          <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1400ms] ${i === active ? "opacity-40" : "opacity-0"}`}>
            <Image src={s.src} alt="" fill sizes="25vw" className="scale-125 object-cover blur-3xl" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-foret via-foret/40 to-foret" />
      </div>

      <div className="shell relative grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <h2 id="a06-title" className="t-display fs-1">
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="a06-heading-line block">Au cœur</span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="a06-heading-line block text-soleil">de la Casamance</span>
          </span>
        </h2>
        <p className="t-lead fs-lead max-w-[34ch] text-ecume/85 lg:justify-self-end lg:pb-3">
          Avant d&apos;être une bouteille, la Casamançaise est un paysage : le fleuve, les bolongs, les rôniers et ceux qui y vivent.
        </p>
      </div>

      {/* L'anneau */}
      <div
        className="a06-stage relative mt-[clamp(28px,6svh,64px)] h-[calc(var(--w)/var(--ar)+40px)] select-none [--ar:1.08] [--r:calc(var(--w)*0.9)] [--w:80vw] [perspective:1500px] sm:[--ar:1.6] sm:[--w:min(70vw,980px)] lg:[--ar:2.15] lg:[--w:min(64vw,980px)] touch-pan-y cursor-grab active:cursor-grabbing"
        role="region"
        tabIndex={0}
        aria-roledescription="carrousel"
        aria-label="Photos de la campagne « de la Terre à l'Eau »"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => {
          if (!drag.current) setHold(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(active - 1);
          }
        }}
      >
        <div className="a06-tilt absolute inset-0 [transform-style:preserve-3d]">
          <div ref={ring} className="absolute left-1/2 top-5 h-[calc(var(--w)/var(--ar))] w-[var(--w)] -translate-x-1/2 [transform-style:preserve-3d] will-change-transform">
            {slides.map((s, i) => {
              const on = i === active;
              return (
                <figure
                  key={s.src}
                  role="group"
                  aria-roledescription="diapositive"
                  aria-label={`${i + 1} sur ${N} : ${s.title}`}
                  aria-hidden={!on}
                  className="absolute inset-0 overflow-hidden rounded-[20px] shadow-[0_30px_80px_-20px_rgba(1,20,8,0.75)] [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                >
                  <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 64vw, 80vw" draggable={false} className="object-cover" />
                  {/* Les photos de côté restent dans l'ombre */}
                  <div className={`absolute inset-0 bg-[#021a0b] transition-opacity duration-700 ${on ? "opacity-0" : "opacity-60"}`} />
                  <div className={`absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#021a0b]/85 via-[#021a0b]/30 to-transparent transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} />
                  <figcaption className="absolute inset-x-0 bottom-0 p-[clamp(18px,3vw,40px)]">
                    <span className="block overflow-hidden">
                      <span
                        className={`block t-title text-[clamp(1.5rem,3.2vw,3rem)] leading-[1] text-soleil transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "translate-y-0 delay-[650ms]" : "translate-y-[110%]"}`}
                      >
                        {s.title}
                      </span>
                    </span>
                    <span className="mt-2 block overflow-hidden">
                      <span
                        className={`block max-w-[44ch] text-[clamp(0.95rem,1.25vw,1.2rem)] leading-snug text-ecume/90 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "translate-y-0 delay-[780ms]" : "translate-y-[110%]"}`}
                      >
                        {s.text}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Commandes */}
      <div className="shell relative mt-[clamp(20px,4svh,40px)] flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={() => goTo(active - 1)} className="grid size-11 place-items-center rounded-full border border-ecume/30 text-ecume transition-colors hover:border-ecume" aria-label="Photo précédente">
          <ChevronLeft aria-hidden size={20} />
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choisir une photo">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-current={i === active ? "true" : undefined}
              aria-label={`${i + 1}. ${s.title}`}
              data-dot={i}
              onClick={() => goTo(i)}
              className={`relative h-1.5 overflow-hidden rounded-full bg-ecume/25 transition-[width] duration-500 ${i === active ? "w-12" : "w-4 hover:bg-ecume/50"}`}
            >
              <span className="a06-fill absolute inset-0 origin-left scale-x-0 rounded-full bg-soleil" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(active + 1)} className="grid size-11 place-items-center rounded-full border border-ecume/30 text-ecume transition-colors hover:border-ecume" aria-label="Photo suivante">
          <ChevronRight aria-hidden size={20} />
        </button>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid size-11 place-items-center rounded-full text-ecume/80 transition-colors hover:text-ecume"
            aria-label={playing ? "Mettre la rotation en pause" : "Relancer la rotation"}
          >
            {playing ? <Pause aria-hidden size={18} /> : <Play aria-hidden size={18} />}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
        {`Photo ${active + 1} sur ${N} : ${slides[active].title}`}
      </p>

      <p className="shell t-small relative mt-8 text-center text-ecume/55">
        Images issues de la campagne « de la Terre à l&apos;Eau » publiée sur casamancaise.com.
      </p>
    </section>
  );
}
