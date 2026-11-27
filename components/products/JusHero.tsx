"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/**
 * J01 — Tey mu neex.
 * Le soleil orangé de la campagne, le logo Le Jus et la vraie gamme de briques qui monte
 * de la page ; au scroll, la gamme s'éloigne et laisse place à la brique 3D.
 */
export function JusHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".j01-sun", { scale: 0.6, opacity: 0, duration: 1.6 }, 0)
          .from(".j01-logo", { y: 40, opacity: 0, rotate: -6, duration: 1.1 }, 0.15)
          .from(".j01-line", { yPercent: 110, stagger: 0.08, duration: 1.1 }, 0.25)
          .from(".j01-range", { yPercent: 30, opacity: 0, duration: 1.4 }, 0.35)
          .from(".j01-rest", { opacity: 0, y: 16, stagger: 0.08, duration: 0.8 }, 0.7);
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } })
          .to(".j01-range", { yPercent: -18, scale: 1.08 }, 0)
          .to(".j01-sun", { scale: 1.5 }, 0)
          .to(".j01-copy", { yPercent: -30, opacity: 0 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col overflow-hidden bg-[#FA9F01] text-foret"
      data-nav-theme="light"
      aria-labelledby="j01-title"
    >
      <div aria-hidden className="j01-sun pointer-events-none absolute left-1/2 top-[58%] aspect-square w-[min(150vw,1500px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#FFD95A_0%,#FEBE57_38%,rgba(250,159,1,0)_70%)]" />

      <div className="j01-copy shell relative z-10 pt-[calc(var(--header-h)+clamp(24px,5vh,56px))]">
        <Breadcrumbs items={[{ label: "Nos produits", href: "/nos-produits" }, { label: "Le Jus" }]} />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-end gap-5">
            <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} priority className="j01-logo h-auto w-[clamp(110px,13vw,190px)]" />
            <h1 id="j01-title" className="t-display text-[clamp(2.9rem,7.6vw,7.4rem)] leading-[0.86]">
              <span className="block overflow-hidden pb-[0.04em]"><span className="j01-line block">Le jus au goût</span></span>
              <span className="block overflow-hidden pb-[0.04em]"><span className="j01-line block">du terroir.</span></span>
            </h1>
          </div>
          <p className="j01-rest t-lead max-w-[34ch] text-[1.1rem] lg:mb-3">
            Huit saveurs nées des fruits de nos régions : maad, bissap, ditax, bouye, mangue. Tey mu neex.
          </p>
        </div>
      </div>

      <div className="j01-range relative z-0 mx-auto mt-auto w-[min(1180px,108vw)] translate-y-[6%]">
        <Image
          src="/assets/products/gamme-jus.webp"
          alt="La gamme Casamançaise Le Jus : sept briques avec paille et leurs fruits"
          width={1800}
          height={850}
          priority
          sizes="(min-width: 1180px) 1180px, 108vw"
          className="h-auto w-full drop-shadow-[0_40px_50px_rgba(120,60,0,0.28)]"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          const el = document.getElementById("j02");
          if (el) scrollToTarget(el);
        }}
        className="j01-rest btn btn-ghost absolute bottom-6 right-[var(--gutter)] z-10 hidden md:inline-flex"
      >
        <ArrowDown aria-hidden size={18} /> Voir de plus près
      </button>
    </section>
  );
}
