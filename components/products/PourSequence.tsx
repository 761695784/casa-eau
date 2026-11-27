"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * J07 — Le plaisir de déguster.
 * L'animation officielle « pack et verre » (GIF de 35 Mo) convertie en 56 images WebP transparentes
 * et pilotée par le scroll : la brique Tropical se penche et remplit le verre.
 */
export function PourSequence() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const reduced = useReducedMotion();
  const [load, setLoad] = useState(false);

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: root.current, start: "top bottom+=60%", once: true, onEnter: () => setLoad(true) });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>(".j07-word");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=180%",
            pin: true,
            scrub: 0.4,
            onUpdate: (self) => seq.current?.setProgress(self.progress),
          },
        });
        words.forEach((w, i) => tl.fromTo(w, { opacity: 0.15, x: -30 }, { opacity: 1, x: 0, duration: 0.2 }, i * 0.28));
        tl.to({}, { duration: 0.3 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh items-center overflow-hidden bg-[#FEBE57] text-foret" data-nav-theme="light" aria-labelledby="j07-title">
      <div className="absolute inset-y-0 left-0 w-full md:w-[56%]">
        <ImageSequence
          ref={seq}
          basePath="/assets/sequences/jus-verse"
          desktopCount={56}
          mobileCount={28}
          load={load || reduced}
          fit="contain"
          anchor="top-left"
          initialFrame={reduced ? "last" : "first"}
          label="Animation officielle : une brique Casamançaise Le Jus Tropical verse le jus dans un verre"
          className="h-full w-full"
        />
      </div>
      <div className="shell relative z-10 ml-auto w-full md:w-[42%]">
        <h2 id="j07-title" className="t-display fs-1">
          <span className="j07-word block">Ouvrez.</span>
          <span className="j07-word block">Versez.</span>
          <span className="j07-word block">Tey mu neex.</span>
        </h2>
        <p className="t-lead fs-lead mt-6 max-w-[30ch]">Le plaisir de déguster, bien frais, à partager. Ici le Nectar Tropical en brique de 1 L.</p>
      </div>
    </section>
  );
}
