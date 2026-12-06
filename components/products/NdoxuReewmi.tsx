"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useInView } from "@/hooks/useInView";
import { senegalMap } from "@/data/senegal-map";

const TITLE = ["NDOXU", "REEWMI"];
const SOURCE = senegalMap.places.boucotte;
/** Villes reliées à la source : illustration de la distribution « partout au Sénégal » (aucun itinéraire réel). */
const STOPS = ["dakar", "thies", "saint-louis", "touba", "kaolack", "matam", "tambacounda", "kolda"] as const;
const arc = ([x1, y1]: [number, number], [x2, y2]: [number, number]) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.28;
  return `M${x1} ${y1} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`;
};

/**
 * Campagne « Ndoxu Reewmi » (#ndoxureewmi) : le visuel officiel recomposé en scène animée.
 * La carte du Sénégal se dessine, des routes partent de la source de Boucotte Diembéring,
 * le car rapide chargé de bouteilles entre en scène et s'arrête au cœur du pays.
 * Calques tirés du visuel fourni (car rapide détouré, éclaboussure jaune) ; titre en texte réel.
 */
export function NdoxuReewmi() {
  const root = useRef<HTMLElement>(null);
  const visible = useInView(root, "0px");
  const [driving, setDriving] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 62%", once: true },
        });
        tl.from(".nr-letter", { yPercent: 115, rotate: 6, duration: 1.1, stagger: 0.035 }, 0)
          .fromTo(".nr-underline", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.55)
          .from(".nr-copy", { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 0.5)
          .fromTo(".nr-map-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0.1)
          .from(".nr-map-fill", { opacity: 0, duration: 0.8, ease: "power1.out" }, 1.3)
          .from(".nr-source", { scale: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2.4)" }, 1.4)
          .fromTo(".nr-route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.1, ease: "power2.inOut" }, 1.6)
          .from(".nr-city", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.1, ease: "back.out(3)" }, 2.1)
          .from(
            ".nr-car",
            {
              xPercent: 135,
              duration: 2.2,
              ease: "power3.out",
              onStart: () => setDriving(true),
              onComplete: () => setDriving(false),
            },
            0.9,
          )
          .from(".nr-road", { opacity: 0, duration: 0.6 }, 0.9)
          .from(".nr-splash", { scale: 0, rotate: -20, transformOrigin: "85% 90%", duration: 0.9, ease: "back.out(2.2)" }, 2.6);

        // Léger travelling au scroll : la carte et le car ne bougent pas à la même vitesse.
        gsap.to(".nr-map", { yPercent: -5, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        gsap.to(".nr-car-track", { xPercent: -6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  const { w, h, d, places } = senegalMap;

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#0c612b] py-[clamp(80px,13vh,150px)] text-ecume"
      data-nav-theme="dark"
      aria-labelledby="nr-title"
    >
      {/* Traits de pinceau du visuel, en fond */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(118deg,transparent_0_46px,rgba(255,255,255,0.5)_46px_48px,transparent_48px_140px)]" />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="nr-title" className="t-display text-[clamp(3.6rem,9.5vw,8.4rem)] uppercase leading-[0.86]" style={{ fontVariationSettings: '"opsz" 96, "wdth" 100' }}>
            <span className="sr-only">Ndoxu Reewmi</span>
            {TITLE.map((word) => (
              <span key={word} aria-hidden className="block overflow-hidden pb-[0.04em]">
                {word.split("").map((c, i) => (
                  <span key={i} className="nr-letter inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <svg aria-hidden viewBox="0 0 600 40" className="mt-3 h-auto w-[min(78%,460px)] overflow-visible text-soleil">
            <path className="nr-underline" d="M4 30 L54 26" pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
            <path className="nr-underline" d="M92 26 C210 12 380 8 590 18" pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
          </svg>
          <p className="nr-copy t-display mt-8 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight text-soleil">L&apos;eau du pays.</p>
          <p className="nr-copy t-lead mt-4 max-w-[40ch] text-[1.1rem] text-ecume/85">
            Puisée à Boucotte Diembéring, en Casamance, la Casamançaise est distribuée partout au Sénégal. Dans le visuel de la campagne{" "}
            <span className="font-semibold text-ecume">#ndoxureewmi</span>, c&apos;est un car rapide qui l&apos;emporte à travers le pays.
          </p>
        </div>

        {/* Scène */}
        <div className="relative mx-auto aspect-[1000/820] w-full max-w-[760px]" role="img" aria-label="Carte du Sénégal : des routes partent de la source de Boucotte Diembéring vers tout le pays, un car rapide chargé de bouteilles La Casamançaise traverse la carte.">
          <svg className="nr-map absolute inset-x-0 top-[4%] h-auto w-full overflow-visible" viewBox={`-20 -20 ${w + 40} ${h + 40}`} aria-hidden>
            <path className="nr-map-fill" d={d} fill="#03491a" />
            <path className="nr-map-line" d={d} pathLength={1} strokeDasharray="1" fill="none" stroke="#023212" strokeWidth="7" strokeLinejoin="round" />
            <g fill="none" stroke="var(--color-soleil)" strokeWidth="3.5" strokeLinecap="round">
              {STOPS.map((k) => (
                <path key={k} className="nr-route" d={arc(SOURCE, places[k])} pathLength={1} strokeDasharray="1" opacity="0.85" />
              ))}
            </g>
            {STOPS.map((k) => (
              <circle key={k} className="nr-city" cx={places[k][0]} cy={places[k][1]} r="9" fill="var(--color-ecume)" stroke="var(--color-soleil)" strokeWidth="4" />
            ))}
            <g className="nr-source">
              <circle cx={SOURCE[0]} cy={SOURCE[1]} r="30" fill="var(--color-soleil)" opacity="0.25" className="nr-pulse" />
              <circle cx={SOURCE[0]} cy={SOURCE[1]} r="14" fill="var(--color-soleil)" />
            </g>
            <text x={SOURCE[0] - 30} y={SOURCE[1] + 62} fill="var(--color-ecume)" fontSize="30" fontWeight="700" className="nr-city">
              La source
            </text>
          </svg>

          <div aria-hidden className="nr-splash absolute left-[13%] top-[9%] w-[20%]">
            <Image src="/assets/images/ndoxu/splash.webp" alt="" width={185} height={253} className="h-auto w-full" />
          </div>

          {/* Route du car */}
          <svg aria-hidden className="nr-road absolute bottom-[1%] right-0 h-[3%] w-[62%]" viewBox="0 0 400 12" preserveAspectRatio="none">
            <path d="M0 6 H400" stroke="var(--color-soleil)" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 22" className={driving ? "nr-road-move" : ""} />
          </svg>

          <div className="nr-car-track absolute bottom-[2%] left-[40%] w-[44%]">
            <div className="nr-car">
              <div className={`nr-bump ${visible ? "" : "[animation-play-state:paused]"} ${driving ? "nr-bump-fast" : ""}`}>
                <Image
                  src="/assets/images/ndoxu/car-rapide.webp"
                  alt=""
                  width={437}
                  height={646}
                  sizes="(min-width: 1024px) 26vw, 44vw"
                  className="h-auto w-full drop-shadow-[0_24px_24px_rgba(0,0,0,0.35)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
