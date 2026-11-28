"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { Product3D } from "@/components/three/Product3D";

const palms = [
  { cls: "left-[-60vw] top-[-22vh] w-[130vw] sm:left-[-30vw] sm:top-[-44vh] sm:w-[66vw]", depth: 0.6 },
  { cls: "right-[-62vw] top-[-24vh] w-[130vw] sm:right-[-32vw] sm:top-[-48vh] sm:w-[68vw] -scale-x-100", depth: 0.7 },
  { cls: "left-[-70vw] bottom-[-34vh] w-[120vw] sm:left-[-30vw] sm:bottom-[-60vh] sm:w-[56vw] rotate-[150deg] blur-[3px]", depth: 1.2 },
];


/**
 * A01 — L'éveil de la nature.
 * Sous la canopée, la vraie bouteille 1,5 L en 3D (géométrie tirée de son détourage,
 * étiquette = photo officielle) flotte et suit le regard.
 * Au scroll, elle pivote, la canopée s'ouvre et l'on plonge vers la source (A02).
 */
export function SceneAwakening() {
  const root = useRef<HTMLElement>(null);
  const rotation = useRef({ y: -0.25, x: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(".a01-sky", { scale: 1.15, duration: 2.4 }, 0)
          // Échelle décroissante (et non un déplacement) : la surface visible ne grandit pas, le LCP reste au premier rendu.
          .from(".a01-palm", { opacity: 0.6, scale: 1.12, rotate: (i) => (i % 2 ? 5 : -5), duration: 2, stagger: 0.1 }, 0)
          .fromTo(".a01-signature", { clipPath: "inset(0% 58% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.out" }, 0)
          .from(".a01-bottle", { yPercent: 18, opacity: 0, scale: 0.92, duration: 1.8 }, 0.25)
          .from(".a01-reveal", { y: 26, opacity: 0, duration: 1, stagger: 0.08 }, 0.9);

        const exit = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
          defaults: { ease: "none" },
        });
        exit
          .to(rotation.current, { y: 0.7 }, 0)
          .to(".a01-sky", { scale: 1.22, yPercent: 8 }, 0)
          .to(".a01-palm", { scale: (i) => 1 + palms[i].depth * 0.9, xPercent: (i) => (i % 2 ? 24 : -24) * palms[i].depth }, 0)
          .to(".a01-bottle", { yPercent: -14, scale: 1.12 }, 0)
          .to(".a01-copy", { yPercent: -25, opacity: 0 }, 0)
          .to(".a01-veil", { opacity: 1 }, 0.45);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative min-h-svh overflow-hidden bg-ciel" data-nav-theme="light" aria-labelledby="a01-title">
      <div className="a01-sky absolute inset-0 will-change-transform">
        <Image src="/assets/images/casamance/ciel.webp" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ciel/80" aria-hidden />
      </div>

      {palms.map((p, i) => (
        <div key={i} aria-hidden className={`a01-palm pointer-events-none absolute aspect-square ${p.cls}`}>
          <Image src="/assets/images/textures/palmes.webp" alt="" fill priority sizes="70vw" className="object-cover [mask-image:radial-gradient(closest-side,#000_55%,transparent)]" />
        </div>
      ))}

      <div className="shell relative z-10 flex min-h-svh flex-col items-center pb-[max(64px,6svh)] sm:pb-[max(28px,4svh)] pt-[calc(var(--header-h)+1svh)] text-center">
        <h1 id="a01-title" className="a01-copy relative z-0">
          <span className="sr-only">La Casamançaise, eau minérale naturelle de Casamance — </span>
          <Image
            src="/assets/branding/naturelle-comme-jaime.webp"
            alt="Naturelle comme j'aime"
            width={1400}
            height={986}
            priority
            sizes="(min-width: 1024px) 440px, 72vw"
            className="a01-signature mx-auto h-auto w-[min(440px,72vw,38svh*1.42)]"
          />
        </h1>

        <div className="a01-bottle relative z-10 -mt-[6svh] w-full flex-1 min-h-[34svh]">
          <div className="absolute inset-0">
            <Product3D
              model={{ kind: "bottle", which: "eau-1-5l" }}
              rotation={rotation}
              fallback={{ src: "/assets/products/eau-1-5l.webp", alt: "Bouteille La Casamançaise 1,5 L", w: 335, h: 987 }}
              className="h-full w-full"
              fallbackClassName="h-[86%]"
              cameraZ={6}
            />
          </div>
        </div>

        <div className="a01-copy relative z-20 mt-2 flex flex-col items-center">
          {/* Halo clair : le texte reste lisible quelle que soit la palme derrière. */}
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[180%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(243,248,245,0.95),rgba(243,248,245,0.75)_55%,rgba(243,248,245,0))]" />
          <p className="a01-reveal max-w-[34ch] text-[clamp(1.1rem,1.5vw,1.35rem)] font-medium leading-snug text-foret">
            Eau minérale naturelle puisée au cœur de la Casamance, à Boucotte Diembéring.
          </p>
          <div className="a01-reveal mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link href="/nos-produits" className="btn btn-primary">Découvrir nos produits</Link>
            <button
              type="button"
              onClick={() => {
                const t = document.getElementById("la-source");
                if (t) scrollToTarget(t);
              }}
              className="btn btn-ghost bg-ecume/70 text-foret"
            >
              <ArrowDown aria-hidden size={18} strokeWidth={2.2} />
              Descendre à la source
            </button>
          </div>
        </div>
      </div>

      <div className="a01-veil pointer-events-none absolute inset-0 z-20 bg-[#010a05] opacity-0" aria-hidden />
    </section>
  );
}
