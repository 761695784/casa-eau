"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BrickCarousel3D } from "@/components/three/BrickCarousel3D";
import type { CarouselState } from "@/components/three/BrickCarouselStage";
import { flavours } from "@/data/products";

const order = ["mangue", "orange", "maad-mangue", "ditax", "ananas", "tropical"];
const packs = order.map((s) => flavours.find((f) => f.slug === s)!).map((f) => ({ src: f.pack!, side: f.brickSide }));

const floaters = [
  { src: "/assets/sprites/deco-a.webp", w: 230, h: 248, cls: "left-[6%] top-[22%] w-[clamp(60px,8vw,130px)]", d: 1.4 },
  { src: "/assets/sprites/deco-b.webp", w: 191, h: 130, cls: "right-[8%] top-[16%] w-[clamp(60px,7vw,120px)]", d: -1.1 },
  { src: "/assets/sprites/deco-d.webp", w: 152, h: 150, cls: "right-[14%] top-[52%] w-[clamp(50px,6vw,100px)]", d: 1.8 },
  { src: "/assets/sprites/deco-c.webp", w: 189, h: 129, cls: "left-[16%] top-[56%] w-[clamp(50px,6vw,100px)]", d: -1.6 },
];

/**
 * J01 — Tey mu neex.
 * Les six vraies briques Le Jus en éventail 3D sous un soleil orangé, le mot de la marque en fond ;
 * les fruits de la charte flottent, l'éventail s'ouvre à l'arrivée puis s'écarte au scroll.
 * Sans WebGL : la photo officielle de la gamme.
 */
export function JusHero() {
  const root = useRef<HTMLElement>(null);
  const state = useRef<CarouselState>({ t: 0, bg: "#FA9F01", spread: 0.2 });
  const [ready3d, setReady3d] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".j01-sun", { scale: 0.5, opacity: 0, duration: 1.8 }, 0)
          .from(".j01-word", { yPercent: 40, opacity: 0, duration: 1.6 }, 0.1)
          .to(state.current, { spread: 1, duration: 2.2, ease: "elastic.out(1, 0.6)" }, 0.3)
          .from(".j01-range", { yPercent: 25, opacity: 0, duration: 1.4 }, 0.3)
          .from(".j01-float", { scale: 0, rotate: -60, duration: 1.2, stagger: 0.08, ease: "back.out(1.7)" }, 0.6)
          .from(".j01-line", { yPercent: 110, stagger: 0.08, duration: 1.1 }, 0.4)
          .from(".j01-rest", { opacity: 0, y: 16, stagger: 0.08, duration: 0.8 }, 0.8);
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } })
          .to(state.current, { spread: 1.6 }, 0)
          .to(".j01-sun", { scale: 1.5 }, 0)
          .to(".j01-word", { xPercent: -12 }, 0)
          .to(".j01-float", { yPercent: (i) => -80 * floaters[i].d, rotate: (i) => 40 * floaters[i].d }, 0)
          .to(".j01-copy", { yPercent: -30, opacity: 0 }, 0);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        state.current.spread = 1;
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh flex-col overflow-hidden bg-[#FA9F01] text-foret" data-nav-theme="light" aria-labelledby="j01-title">
      <div aria-hidden className="j01-sun pointer-events-none absolute left-1/2 top-[40%] aspect-square w-[min(160vw,1600px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#FFE27A_0%,#FEBE57_34%,rgba(250,159,1,0)_68%)]" />
      <p aria-hidden className="j01-word t-display pointer-events-none absolute left-0 top-[34%] -translate-y-1/2 whitespace-nowrap pl-[4vw] text-[clamp(7rem,27vw,30rem)] leading-none text-[#FFD23F]/70">
        Tey mu neex · Tey mu neex
      </p>

      {floaters.map((f) => (
        <div key={f.cls} aria-hidden className={`j01-float pointer-events-none absolute z-10 ${f.cls}`}>
          <Image src={f.src} alt="" width={f.w} height={f.h} sizes="130px" className="h-auto w-full drop-shadow-[0_16px_20px_rgba(120,60,0,0.25)]" />
        </div>
      ))}

      {/* Repli : photo officielle de la gamme */}
      <div className={`j01-range pointer-events-none absolute inset-x-0 top-[12%] mx-auto w-[min(1000px,104vw)] transition-opacity duration-700 ${ready3d ? "opacity-0" : "opacity-100"}`}>
        <Image src="/assets/products/gamme-jus.webp" alt="La gamme Casamançaise Le Jus et ses fruits" width={1800} height={850} priority sizes="(min-width: 1000px) 1000px, 104vw" className="h-auto w-full" />
      </div>
      <BrickCarousel3D packs={packs} state={state} layout="fan" className="absolute inset-0 z-[5]" onReady={setReady3d} />

      <div className="j01-copy shell relative z-20 mt-auto pb-[max(56px,7svh)] pt-[calc(var(--header-h)+20px)]">
        <div className="j01-rest">
          <Breadcrumbs items={[{ label: "Nos produits", href: "/nos-produits" }, { label: "Le Jus" }]} />
        </div>
        <div className="mt-4 grid items-end gap-6 lg:grid-cols-[auto_1fr]">
          <div className="flex items-end gap-4">
            <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} priority className="j01-rest h-auto w-[clamp(90px,10vw,150px)]" />
            <h1 id="j01-title" className="t-display text-[clamp(2.8rem,7vw,7rem)] leading-[0.86]">
              <span className="block overflow-hidden pb-[0.04em]"><span className="j01-line block">Le jus au goût</span></span>
              <span className="block overflow-hidden pb-[0.04em]"><span className="j01-line block">du terroir.</span></span>
            </h1>
          </div>
          <div className="j01-rest flex flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="t-lead max-w-[34ch] text-[1.1rem]">Huit saveurs nées des fruits de nos régions : maad, bissap, ditax, bouye, mangue.</p>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("explorer-title");
                if (el) scrollToTarget(el, -90);
              }}
              className="btn btn-primary"
            >
              <ArrowDown aria-hidden size={18} /> Choisir sa saveur
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
