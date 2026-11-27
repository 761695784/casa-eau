"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowDown, Citrus, Droplets, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { Product3D } from "@/components/three/Product3D";

const palms = [
  { cls: "left-[-60vw] top-[-22vh] w-[130vw] sm:left-[-30vw] sm:top-[-44vh] sm:w-[66vw]", depth: 0.6 },
  { cls: "right-[-62vw] top-[-24vh] w-[130vw] sm:right-[-32vw] sm:top-[-48vh] sm:w-[68vw] -scale-x-100", depth: 0.7 },
  { cls: "left-[-70vw] bottom-[-34vh] w-[120vw] sm:left-[-30vw] sm:bottom-[-60vh] sm:w-[56vw] rotate-[150deg] blur-[3px]", depth: 1.2 },
];

const universes = [
  { href: "/eau-minerale", label: "Eau minérale", Icon: Droplets },
  { href: "/eau-gazeuse", label: "Eau gazeuse", Icon: Sparkles },
  { href: "/le-jus", label: "Le Jus", Icon: Citrus },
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
          .from(".a01-palm", { opacity: 0.55, xPercent: (i) => (i % 2 ? 16 : -16), yPercent: -10, duration: 2, stagger: 0.1 }, 0)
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

      <div className="shell relative z-10 grid min-h-svh grid-rows-[auto_1fr] items-center gap-4 pb-8 pt-[calc(var(--header-h)+2svh)] lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-1 lg:gap-8 lg:pb-[13svh]">
        <div className="a01-bottle relative order-1 h-[44svh] lg:order-2 lg:h-[82svh]">
          <Product3D
            model={{ kind: "bottle", which: "eau-1-5l" }}
            rotation={rotation}
            fallback={{ src: "/assets/products/eau-1-5l.webp", alt: "Bouteille La Casamançaise 1,5 L", w: 335, h: 987 }}
            className="h-full w-full"
            cameraZ={6.4}
          />
        </div>

        <div className="a01-copy order-2 lg:order-1 lg:self-end">
          <h1 id="a01-title">
            <span className="sr-only">La Casamançaise, eau minérale naturelle de Casamance — </span>
            <Image
              src="/assets/branding/naturelle-comme-jaime.webp"
              alt="Naturelle comme j'aime"
              width={1400}
              height={986}
              priority
              sizes="(min-width: 1024px) 560px, 80vw"
              className="a01-signature -ml-[3%] h-auto w-[min(560px,80vw)]"
            />
          </h1>
          <p className="a01-reveal t-lead fs-lead mt-4 max-w-[30ch] text-foret">
            Eau minérale naturelle puisée au cœur de la Casamance, à Boucotte Diembéring.
          </p>
          <div className="a01-reveal mt-7 flex flex-wrap items-center gap-3">
            <Link href="/nos-produits" className="btn btn-primary">Découvrir nos produits</Link>
            <button
              type="button"
              onClick={() => {
                const t = document.getElementById("la-source");
                if (t) scrollToTarget(t);
              }}
              className="btn btn-ghost text-foret"
            >
              <ArrowDown aria-hidden size={18} strokeWidth={2.2} />
              Descendre à la source
            </button>
          </div>
        </div>
      </div>

      <nav aria-label="Nos univers" className="a01-reveal absolute inset-x-0 bottom-0 z-10 hidden border-t border-foret/10 bg-ecume/55 backdrop-blur-md lg:block">
        <ul className="shell grid grid-cols-3">
          {universes.map(({ href, label, Icon }, i) => (
            <li key={href} className={i ? "border-l border-foret/10" : ""}>
              <Link href={href} className="group flex h-[9svh] min-h-16 items-center gap-4 px-6 text-foret">
                <Icon aria-hidden size={22} strokeWidth={1.8} className="text-casa" />
                <span className="t-title text-[1.35rem]">{label}</span>
                <span aria-hidden className="ml-auto h-[2px] w-8 origin-left scale-x-50 bg-soleil transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="a01-veil pointer-events-none absolute inset-0 z-20 bg-[#010a05] opacity-0" aria-hidden />
    </section>
  );
}
