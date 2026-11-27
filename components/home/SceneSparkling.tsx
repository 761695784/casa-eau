"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { ParticleCanvas } from "@/components/immersive/ParticleCanvas";
import { FilmDialog } from "@/components/immersive/FilmDialog";
import { sparklingWater } from "@/data/products";
import { Product3D } from "@/components/three/Product3D";

/**
 * A04 — Une nouvelle dimension de fraîcheur.
 * La lumière bascule du blanc d'écume au vert menthe de la bouteille ;
 * les bulles montent, la vraie bouteille de La Gazeuse s'élève devant le plan du service.
 */
export function SceneSparkling() {
  const root = useRef<HTMLElement>(null);
  const rotation = useRef({ y: -0.6, x: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".a04-light",
          { opacity: 1 },
          { opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true } },
        );
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
        })
          .fromTo(".a04-bottle", { yPercent: 18 }, { yPercent: -8 }, 0)
          .fromTo(rotation.current, { y: -0.6 }, { y: 0.6 }, 0)
          .fromTo(".a04-arch", { yPercent: 8 }, { yPercent: -6 }, 0)
          .fromTo(".a04-ghost", { xPercent: 6 }, { xPercent: -10 }, 0);
        gsap.from(".a04-title-line", {
          yPercent: 110,
          stagger: 0.08,
          duration: 1.1,
          scrollTrigger: { trigger: ".a04-title", start: "top 80%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-menthe py-[clamp(90px,14vh,160px)] text-foret" data-nav-theme="light" aria-labelledby="a04-title">
      <div aria-hidden className="a04-light pointer-events-none absolute inset-0 bg-ecume" />
      <ParticleCanvas mode="bubbles" density={55} color="45,86,70" className="pointer-events-none absolute inset-0 h-full w-full" />

      <p aria-hidden className="a04-ghost t-display pointer-events-none absolute -right-[4vw] top-[10%] select-none whitespace-nowrap text-[clamp(8rem,26vw,24rem)] text-bulle/45">
        750 ml
      </p>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative z-10 order-2 lg:order-1">
          <h2 id="a04-title" className="a04-title t-display fs-1 max-w-[11ch]">
            <span className="block overflow-hidden pb-[0.05em]"><span className="a04-title-line block">Des bulles</span></span>
            <span className="block overflow-hidden pb-[0.05em]"><span className="a04-title-line block">bien de chez nous.</span></span>
          </h2>
          <p className="t-lead fs-lead mt-8 max-w-[34ch] text-foret/85">
            La Gazeuse de la Casamançaise, sénégalaisement pétillante. Une bulle fine, servie bien fraîche avec une tranche de citron.
          </p>
          <p className="t-small mt-4 text-foret/70">Bouteille de {sparklingWater.capacity}.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/eau-gazeuse" className="btn btn-primary">Découvrir l&apos;eau gazeuse</Link>
            <FilmDialog
              src="/assets/videos/gazeuse-film.mp4"
              poster="/assets/videos/gazeuse-bulles-poster.webp"
              title="Film La Gazeuse"
              label="Voir le film"
            />
          </div>
        </div>

        <div className="relative order-1 mx-auto h-[min(78svh,720px)] w-full max-w-[520px] lg:order-2">
          <div className="a04-arch absolute bottom-0 left-[8%] right-[18%] top-[6%] overflow-hidden rounded-[999px_999px_36px_36px] bg-verre">
            <AutoVideo
              src="/assets/videos/gazeuse-versee.mp4"
              poster="/assets/videos/gazeuse-versee-poster.webp"
              alt="Film officiel : La Gazeuse versée dans un verre avec du citron"
              sizes="(min-width: 1024px) 400px, 80vw"
            />
          </div>
          <div className="a04-bottle absolute bottom-[-6%] right-[-14%] top-[0%] w-[62%]">
            <Product3D
              model={{ kind: "bottle", which: "gazeuse-750ml" }}
              rotation={rotation}
              shadow={false}
              fallback={{ src: sparklingWater.image!, alt: "Bouteille La Casamançaise La Gazeuse", w: 232, h: 917 }}
              fallbackClassName="h-[88%]"
              className="h-full w-full"
              cameraZ={5.2}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
