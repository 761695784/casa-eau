"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { ParticleCanvas } from "@/components/immersive/ParticleCanvas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/** G01 — Les bulles du film officiel remplissent l'écran, le titre remonte avec elles. */
export function GazeuseHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".g01-video", { scale: 1.25, duration: 2.2 }, 0)
          .from(".g01-line", { yPercent: 120, stagger: 0.1, duration: 1.2 }, 0.2)
          .from(".g01-rest", { opacity: 0, y: 18, stagger: 0.1, duration: 0.9 }, 0.7);
        gsap.to(".g01-copy", {
          yPercent: -40,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh items-end overflow-hidden bg-verre text-ecume" data-nav-theme="dark" aria-labelledby="g01-title">
      <div className="g01-video absolute inset-0">
        <AutoVideo
          src="/assets/videos/gazeuse-bulles.mp4"
          poster="/assets/videos/gazeuse-bulles-poster.webp"
          alt="Extrait du film officiel La Gazeuse : des bulles montent dans l'eau verte"
          className="h-full w-full object-cover"
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,57,29,0.15)_0%,rgba(5,57,29,0.15)_45%,rgba(3,36,15,0.88)_100%)]" />
      <ParticleCanvas mode="bubbles" density={40} color="243,248,245" className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="g01-copy shell relative z-10 w-full pb-[clamp(56px,11vh,120px)] pt-[calc(var(--header-h)+40px)]">
        <div className="g01-rest">
          <Breadcrumbs dark items={[{ label: "Nos produits", href: "/nos-produits" }, { label: "Eau gazeuse" }]} />
        </div>
        <h1 id="g01-title" className="t-display mt-6 text-[clamp(2.7rem,8.6vw,8.8rem)] leading-[0.88]">
          <span className="block overflow-hidden pb-[0.04em]"><span className="g01-line block">Sénégalaisement</span></span>
          <span className="block overflow-hidden pb-[0.04em]"><span className="g01-line block text-soleil">pétillante.</span></span>
        </h1>
        <p className="g01-rest t-lead fs-lead mt-6 max-w-[36ch] text-ecume/90">
          La Gazeuse de la Casamançaise : l&apos;eau de Casamance, avec des bulles bien de chez nous.
        </p>
      </div>
    </section>
  );
}
