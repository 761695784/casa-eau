"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Product3D } from "@/components/three/Product3D";
import { ParticleCanvas } from "@/components/immersive/ParticleCanvas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/** E01 — La goutte quitte la feuille ; la vraie bouteille 1,5 L tourne lentement sous la pluie. */
export function EauHero() {
  const root = useRef<HTMLElement>(null);
  const rotation = useRef({ y: -0.35, x: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".e01-bg", { scale: 1.2, opacity: 0, duration: 2 }, 0)
          .from(".e01-line", { yPercent: 115, stagger: 0.09, duration: 1.2 }, 0.2)
          .from(".e01-bottle", { yPercent: 14, opacity: 0, duration: 1.6 }, 0.3)
          .from(".e01-rest", { opacity: 0, y: 16, stagger: 0.08, duration: 0.8 }, 0.7);
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } })
          .to(rotation.current, { y: 0.7 }, 0)
          .to(".e01-bg", { yPercent: 12, scale: 1.08 }, 0)
          .to(".e01-copy", { yPercent: -25, opacity: 0 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh items-center overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark" aria-labelledby="e01-title">
      <div className="e01-bg absolute inset-0">
        <Image src="/assets/images/casamance/goutte.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_80%_at_70%_50%,rgba(3,36,15,0)_0%,rgba(3,36,15,0.85)_100%)]" />
      <ParticleCanvas mode="rain" density={45} color="211,235,221" className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="shell relative z-10 grid w-full items-center gap-6 pt-[calc(var(--header-h)+24px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="e01-copy order-2 pb-12 lg:order-1 lg:pb-0">
          <div className="e01-rest">
            <Breadcrumbs dark items={[{ label: "Nos produits", href: "/nos-produits" }, { label: "Eau minérale" }]} />
          </div>
          <h1 id="e01-title" className="t-display mt-6 max-w-[12ch] text-[clamp(3rem,7.2vw,7.4rem)] leading-[0.88]">
            <span className="block overflow-hidden pb-[0.04em]"><span className="e01-line block">Puisée au cœur</span></span>
            <span className="block overflow-hidden pb-[0.04em]"><span className="e01-line block">de la Casamance.</span></span>
          </h1>
          <p className="e01-rest t-lead fs-lead mt-6 max-w-[38ch] text-ecume/90">
            L&apos;eau minérale naturelle La Casamançaise, puisée à Boucotte Diembéring et naturellement filtrée par plusieurs couches de sable fin.
          </p>
        </div>
        <div className="e01-bottle relative order-1 h-[46svh] lg:order-2 lg:h-[84svh]">
          <Product3D
            model={{ kind: "bottle", which: "eau-1-5l" }}
            rotation={rotation}
            fallback={{ src: "/assets/products/eau-1-5l.webp", alt: "Bouteille La Casamançaise 1,5 L", w: 335, h: 987 }}
            className="h-full w-full"
            cameraZ={6.3}
          />
        </div>
      </div>
    </section>
  );
}
