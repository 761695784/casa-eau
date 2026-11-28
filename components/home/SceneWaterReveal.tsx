"use client";

import { Fragment, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { ParticleCanvas } from "@/components/immersive/ParticleCanvas";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { originFacts } from "@/data/company";

/**
 * A02 — La révélation de l'eau.
 * L'animation officielle « 1 L, l'élégante » est découpée en 72 images et pilotée par le scroll :
 * la bouteille surgit du noir, la canopée apparaît, puis le trait d'or.
 * La pluie rappelle que la source est régénérée par des pluies abondantes.
 */
export function SceneWaterReveal() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const reduced = useReducedMotion();
  const [load, setLoad] = useState(false);

  useGSAP(
    () => {
      // Charger la séquence au premier geste de scroll, ou après le chargement de la page,
      // pour ne pas concurrencer l'image principale de l'accueil.
      let timer = 0;
      const start = () => {
        setLoad(true);
        window.removeEventListener("scroll", start);
        window.clearTimeout(timer);
      };
      window.addEventListener("scroll", start, { passive: true, once: true });
      const afterLoad = () => (timer = window.setTimeout(start, 2500));
      if (document.readyState === "complete") afterLoad();
      else window.addEventListener("load", afterLoad, { once: true });
      ScrollTrigger.create({ trigger: root.current, start: "top 90%", once: true, onEnter: start });

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) {
            seq.current?.setProgress(1);
            return;
          }
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: desktop ? "+=200%" : "+=150%",
              pin: true,
              scrub: 0.5,
              onUpdate: (self) => seq.current?.setProgress(Math.min(1, 0.14 + self.progress / 0.86)),
            },
          });
          tl.fromTo(".a02-stage", { scale: 0.9, opacity: 0.75 }, { scale: 1, opacity: 1, duration: 0.35 }, 0);
          tl.to({}, { duration: 0.65 });

          // Tout le texte s'affiche d'un coup à l'entrée de la scène, en une seule chorégraphie :
          // le titre se lève, puis chaque ligne trace son trait d'or et ses mots remontent de l'eau.
          const intro = gsap.timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: { trigger: root.current, start: "top 60%", toggleActions: "play none none reverse" },
          });
          intro.from(".a02-title-line", { yPercent: 110, stagger: 0.1, duration: 1.2 }, 0);
          gsap.utils.toArray<HTMLElement>(".a02-line").forEach((line, i) => {
            const at = 0.45 + i * 0.28;
            intro
              .from(line.querySelector(".a02-dash"), { scaleX: 0, duration: 0.7, ease: "power3.out" }, at)
              .from(line.querySelectorAll(".a02-word"), { yPercent: 105, opacity: 0, rotate: 4, duration: 0.9, stagger: 0.025 }, at + 0.1);
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="la-source"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#010a05] text-ecume"
      data-nav-theme="dark"
      aria-labelledby="a02-title"
    >
      <ParticleCanvas mode="rain" density={70} color="201,225,242" className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />

      <div className="shell relative z-10 grid w-full items-center gap-8 pb-10 pt-[calc(var(--header-h)+12px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-4 md:py-0">
        <div className="order-2 md:order-1">
          <h2 id="a02-title" className="t-display fs-1">
            <span className="block overflow-hidden pb-[0.04em]"><span className="a02-title-line block">Au commencement,</span></span>
            <span className="block overflow-hidden pb-[0.04em]"><span className="a02-title-line block text-ciel">une source.</span></span>
          </h2>
          <ul className="mt-8 grid max-w-[30rem] gap-4 md:mt-10">
            {originFacts.lines.map((line) => (
              <li key={line} className="a02-line t-lead fs-lead flex gap-4">
                <span aria-hidden className="a02-dash mt-[0.62em] h-[2px] w-6 shrink-0 origin-left bg-soleil" />
                <span>
                  {line.split(" ").map((word, w) => (
                    <Fragment key={w}>
                      <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                        <span className="a02-word inline-block">{word}</span>
                      </span>{" "}
                    </Fragment>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="a02-stage relative order-1 mx-auto aspect-square w-full max-w-[min(86svh,100%)] md:order-2 md:max-w-[min(88svh,56vw)]">
          <ImageSequence
            ref={seq}
            basePath="/assets/sequences/eau-1l"
            desktopCount={72}
            mobileCount={36}
            load={load || reduced}
            initialFrame={reduced ? "last" : 0.14}
            label="Animation officielle : la bouteille La Casamançaise 1 L, « l'élégante », apparaît dans la canopée"
            className="h-full w-full [mask-image:radial-gradient(closest-side,#000_72%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
