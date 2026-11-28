"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { useWebGL } from "@/lib/three/webgl";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Product3D } from "@/components/three/Product3D";
import type { BackdropState } from "@/components/three/CausticBackdrop";

const CausticBackdrop = dynamic(() => import("@/components/three/CausticBackdrop"), { ssr: false });

const WORD = "Naturelle".split("");

/**
 * A01 — Au cœur de la source.
 * On est sous l'eau, dans la source : la lumière filtrée par la surface danse en caustiques,
 * des rais de soleil descendent, des bulles montent et s'écartent au passage du curseur.
 * Le mot « Naturelle » en lettres géantes, et devant lui la vraie bouteille 1,5 L en 3D
 * (géométrie de son détourage, étiquette = photo officielle).
 * Tout le contenu est rendu côté serveur et visible sans JavaScript ; rien ne bloque la page.
 */
export function SceneAwakening() {
  const root = useRef<HTMLElement>(null);
  const backdrop = useRef<BackdropState>({ intro: 0, dive: 0 });
  const rotation = useRef({ y: -0.35, x: 0 });
  const visible = useInView(root, "0px");
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const use3D = webgl && !reduced;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Ouverture : la lumière se lève, les lettres sortent de l'eau, la bouteille monte.
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(backdrop.current, { intro: 1, duration: 2.4, ease: "power2.out" }, 0)
          .from(".a01-letter", { yPercent: 115, rotate: 6, duration: 1.5, stagger: 0.055 }, 0.15)
          .from(".a01-sub", { opacity: 0, y: 16, duration: 1.1 }, 0.9)
          .from(".a01-bottle", { yPercent: 22, opacity: 0, scale: 0.9, duration: 2 }, 0.35)
          .from(".a01-reveal", { y: 22, opacity: 0, duration: 1, stagger: 0.08 }, 1.1);

        // Sortie : les lettres s'écartent, la bouteille avance et pivote, la lumière s'intensifie.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
            defaults: { ease: "none" },
          })
          .to(backdrop.current, { dive: 1 }, 0)
          .to(rotation.current, { y: 0.75 }, 0)
          .to(".a01-letter", { xPercent: (i) => (i - (WORD.length - 1) / 2) * 38, opacity: 0, stagger: 0 }, 0)
          .to(".a01-sub", { opacity: 0 }, 0)
          .to(".a01-bottle", { scale: 1.18, yPercent: -8 }, 0)
          .to(".a01-copy", { yPercent: -40, opacity: 0 }, 0)
          .to(".a01-veil", { opacity: 1 }, 0.55);

        // Le mot suit le curseur à contre-sens : profondeur entre le fond, le mot et la bouteille.
        const qx = gsap.quickTo(".a01-word", "x", { duration: 1.2, ease: "power3.out" });
        const qy = gsap.quickTo(".a01-word", "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          qx(-(e.clientX / window.innerWidth - 0.5) * 34);
          qy(-(e.clientY / window.innerHeight - 0.5) * 18);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        backdrop.current.intro = 1;
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-svh min-h-[580px] overflow-hidden bg-foret-900 text-ecume"
      data-nav-theme="dark"
      aria-labelledby="a01-title"
    >
      {/* Fond sans WebGL (et pendant le chargement) : lumière de surface en dégradés. */}
      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-1000 ${use3D && ready ? "opacity-0" : "opacity-100"}`}
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, rgba(158,209,182,0.35), transparent 60%), repeating-linear-gradient(105deg, rgba(158,209,182,0.06) 0 2px, transparent 2px 70px), linear-gradient(#05391d, #03240f 55%, #021a0b)",
        }}
      />
      {use3D && (
        <div aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <CausticBackdrop state={backdrop} active={visible} onReady={onReady} />
        </div>
      )}

      {/* Le mot géant, derrière la bouteille */}
      <div className="pointer-events-none absolute inset-x-0 top-[20svh] flex justify-center sm:top-[24%]">
        <h1 id="a01-title" className="a01-word relative text-center">
          <span className="sr-only">La Casamançaise, eau minérale naturelle de Casamance. </span>
          <span aria-hidden className="block pb-[0.06em] [clip-path:inset(-0.3em_-100vw_0_-100vw)] font-extrabold leading-[0.82] tracking-[-0.02em] [font-stretch:75%] text-[clamp(4rem,21vw,21rem)]">
            {WORD.map((l, i) => (
              <span key={i} className="a01-letter inline-block">
                {l}
              </span>
            ))}
          </span>
          <span className="sr-only">Naturelle comme j&apos;aime.</span>
          <span aria-hidden className="a01-sub mt-1 block text-right text-[clamp(1.25rem,2.6vw,2.4rem)] font-semibold text-bulle">
            comme j&apos;aime.
          </span>
        </h1>
      </div>

      {/* La vraie bouteille, devant le mot */}
      <div className="a01-bottle pointer-events-none absolute inset-x-0 bottom-[23svh] top-[31svh] sm:bottom-[16svh] sm:top-[12svh]">
        <Product3D
          model={{ kind: "bottle", which: "eau-1-5l" }}
          rotation={rotation}
          followPointer
          fallback={{ src: "/assets/products/eau-1-5l.webp", alt: "Bouteille La Casamançaise 1,5 L", w: 335, h: 987 }}
          className="h-full w-full"
          fallbackClassName="h-[88%]"
          cameraZ={6.6}
          shadow={false}
        />
      </div>

      {/* Texte et actions */}
      <div className="a01-copy absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-5 pb-[max(28px,4.5svh)] text-center">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[150%] bg-gradient-to-t from-[#021a0b] via-[#021a0b]/70 to-transparent" />
        <p className="a01-reveal max-w-[38ch] text-[clamp(1.02rem,1.35vw,1.25rem)] font-medium leading-snug text-ecume/90">
          Eau minérale naturelle puisée au cœur de la Casamance, à Boucotte Diembéring.
        </p>
        <div className="a01-reveal mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link href="/nos-produits" className="btn btn-primary">
            Découvrir nos produits
          </Link>
          <button
            type="button"
            onClick={() => {
              const t = document.getElementById("la-source");
              if (t) scrollToTarget(t);
            }}
            className="btn btn-ghost border-ecume/50 text-ecume"
          >
            <ArrowDown aria-hidden size={18} strokeWidth={2.2} />
            Descendre à la source
          </button>
        </div>
      </div>

      <div className="a01-veil pointer-events-none absolute inset-0 z-20 bg-[#010a05] opacity-0" aria-hidden />
    </section>
  );
}
