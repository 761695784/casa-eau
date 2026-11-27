"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { GoldStroke } from "@/components/immersive/GoldStroke";

/** Hauteurs relatives approximatives des vrais formats (10 L > 1,5 L > 750 ml > brique 1 L). */
const lineup = [
  { src: "/assets/products/jus-ditax.webp", w: 363, h: 1079, alt: "Le Jus Ditax", height: 0.65, tilt: -6 },
  { src: "/assets/products/jus-orange.webp", w: 355, h: 1079, alt: "Le Jus Orange", height: 0.67, tilt: -3 },
  { src: "/assets/products/eau-10l.webp", w: 511, h: 991, alt: "La Casamançaise 10 L", height: 1, tilt: 0 },
  { src: "/assets/products/eau-1-5l.webp", w: 335, h: 987, alt: "La Casamançaise 1,5 L", height: 0.91, tilt: 0 },
  { src: "/assets/products/gazeuse-750ml.webp", w: 232, h: 917, alt: "La Casamançaise La Gazeuse", height: 0.85, tilt: 0 },
  { src: "/assets/products/jus-maad-mangue.webp", w: 365, h: 1081, alt: "Le Jus Maad-Mangue", height: 0.67, tilt: 3 },
  { src: "/assets/products/jus-tropical.webp", w: 363, h: 1079, alt: "Le Jus Tropical", height: 0.65, tilt: 6 },
];

/**
 * A11 — Final : les trois univers réunis, uniquement avec les produits authentiques.
 * Les produits montent au rythme du scroll, puis la signature et les appels à l'action.
 */
export function SceneFinale() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".a11-product", {
          yPercent: (i) => 70 + Math.abs(i - 3) * 18,
          rotate: (i) => (i - 3) * 4,
          opacity: 0,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: ".a11-stage", start: "top 95%", end: "bottom 75%", scrub: 0.7 },
        });
        gsap.from(".a11-title-line", { yPercent: 110, stagger: 0.1, duration: 1.2, scrollTrigger: { trigger: ".a11-title", start: "top 85%" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-foret pb-[clamp(160px,22vh,240px)] pt-[clamp(90px,14vh,170px)] text-ecume" data-nav-theme="dark" aria-labelledby="a11-title">
      <div className="shell relative text-center">
        <h2 id="a11-title" className="a11-title t-display fs-hero mx-auto max-w-[12ch]">
          <span className="block overflow-hidden pb-[0.05em]"><span className="a11-title-line block">Naturelle</span></span>
          <span className="block overflow-hidden pb-[0.05em]"><span className="a11-title-line block">comme j&apos;aime.</span></span>
        </h2>
        <GoldStroke variant="underline" className="mx-auto -mt-2 w-[min(560px,70vw)]" start="top 90%" end="top 50%" />
      </div>

      <div className="a11-stage shell mt-12 flex items-end justify-center gap-[1.2vw] sm:gap-[2vw]">
        {lineup.map((p, i) => (
          <div
            key={p.src}
            className={`a11-product relative shrink-0 ${i === 0 || i === lineup.length - 1 ? "hidden sm:block" : ""}`}
            style={{ aspectRatio: `${p.w} / ${p.h}`, height: `min(${p.height * 46}svh, ${p.height * 58}vw)`, transform: `rotate(${p.tilt}deg)` }}
          >
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 12vw, 22vw" className="object-contain object-bottom drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)]" />
          </div>
        ))}
      </div>

      <div className="shell mt-16 flex flex-col items-center gap-6 text-center">
        <p className="t-lead fs-lead max-w-[40ch] text-ecume/85">Eau minérale, eau gazeuse et Le Jus : la Casamance en bouteille, partout au Sénégal.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/nos-produits" className="btn btn-sun">Découvrir nos produits</Link>
          <Link href="/contact" className="btn btn-ghost">Nous contacter</Link>
        </div>
      </div>
    </section>
  );
}
