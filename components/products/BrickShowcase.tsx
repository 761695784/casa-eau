"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Product3D } from "@/components/three/Product3D";
import type { Flavour } from "@/types/content";

/**
 * J02 — Une brique, un terroir.
 * La vraie brique (photo officielle posée sur un volume) pivote au scroll
 * pendant que les informations publiées apparaissent une à une.
 */
export function BrickShowcase({ flavour }: { flavour: Flavour }) {
  const root = useRef<HTMLElement>(null);
  const rotation = useRef({ y: -0.5, x: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=150%", pin: true, scrub: 0.6 },
        });
        tl.to(rotation.current, { y: 0.5, duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".j02-note").forEach((n, i) => {
          tl.fromTo(n, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.18 }, 0.12 + i * 0.22);
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        gsap.to(rotation.current, { y: 0.5, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  const notes = [
    { label: "Format", value: `Brique de ${flavour.formats.join(", ")}` },
    flavour.fruitContent ? { label: "Teneur en fruits", value: flavour.fruitContent } : null,
    flavour.ingredients ? { label: "Ingrédients", value: flavour.ingredients } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <section
      id="j02"
      ref={root}
      className="relative flex min-h-svh items-center overflow-hidden py-16 text-foret"
      style={{ background: `radial-gradient(120% 90% at 30% 50%, #FFF6C8 0%, ${flavour.colors.background} 60%)` }}
      data-nav-theme="light"
      aria-labelledby="j02-title"
    >
      <div className="shell grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative mx-auto h-[62svh] w-full max-w-[520px] lg:h-[84svh]">
          <Product3D
            model={{ kind: "brick", src: flavour.pack!, side: flavour.brickSide, aspect: 0.338 }}
            rotation={rotation}
            fallback={{ src: flavour.pack!, alt: `Brique Casamançaise Le Jus ${flavour.name}`, w: 365, h: 1081 }}
            className="h-full w-full"
            cameraZ={6}
          />
        </div>
        <div>
          <p className="t-small font-semibold">{flavour.packLabel}</p>
          <h2 id="j02-title" className="t-display fs-1 mt-2 max-w-[10ch]">{flavour.name}</h2>
          <p className="t-lead fs-lead mt-6 max-w-[36ch]">{flavour.description}</p>
          <dl className="mt-10 grid gap-6">
            {notes.map((n) => (
              <div key={n.label} className="j02-note border-l-[3px] pl-5" style={{ borderColor: flavour.colors.accent }}>
                <dt className="font-bold">{n.label}</dt>
                <dd className="mt-1 max-w-[52ch] text-foret/85">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
