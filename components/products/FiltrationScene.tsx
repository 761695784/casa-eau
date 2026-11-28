"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const steps = [
  { title: "La pluie", text: "Des pluies abondantes régénèrent la source, dans une nature préservée." },
  { title: "Le sable fin", text: "L'eau traverse plusieurs couches de sable fin qui la filtrent naturellement." },
  { title: "La source", text: "Elle est puisée à Boucotte Diembéring, au cœur de la Casamance." },
];

const layers = ["#e9d9a8", "#dcc48a", "#cfb173", "#bf9d60"];

/**
 * E03 — Le voyage de la goutte. Illustration (non à l'échelle) : une goutte traverse
 * les couches de sable au rythme du scroll, chaque étape s'éclaire à son passage.
 */
export function FiltrationScene() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", pin: true, scrub: 0.6 },
        });
        tl.fromTo(".e03-drop", { top: "4%" }, { top: "86%", duration: 1 }, 0)
          .fromTo(".e03-trail", { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".e03-step").forEach((s, i) => {
          // Le texte reste lisible ; seul le repère latéral s'allume au passage de la goutte.
          tl.fromTo(s, { borderLeftColor: "rgba(5,57,29,0.15)" }, { borderLeftColor: "#066730", duration: 0.12 }, 0.08 + i * 0.36);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh items-center overflow-hidden bg-ciel py-16 text-foret" data-nav-theme="light" aria-labelledby="e03-title">
      <div className="shell grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 id="e03-title" className="t-display fs-1 max-w-[11ch]">Le voyage d&apos;une goutte.</h2>
          <ol className="mt-10 grid gap-7">
            {steps.map((s) => (
              <li key={s.title} className="e03-step border-l-4 border-foret/15 pl-5">
                <h3 className="t-title text-[clamp(1.4rem,2vw,1.9rem)]">{s.title}</h3>
                <p className="mt-1 max-w-[40ch] text-foret/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="relative mx-auto h-[70svh] w-full max-w-[460px]">
          <div className="absolute inset-x-0 top-0 h-[22%] rounded-t-[40px] bg-[linear-gradient(180deg,#c9e1f2,#9ed1b6)]" />
          {layers.map((c, i) => (
            <div
              key={c}
              className="absolute inset-x-0"
              style={{
                top: `${22 + i * 16}%`,
                height: "16%",
                background: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0 1.5px, transparent 2px) 0 0/14px 14px, ${c}`,
              }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-[14%] rounded-b-[40px] bg-[linear-gradient(180deg,#2d5646,#05391d)]" />
          <div aria-hidden className="e03-trail absolute left-1/2 top-[6%] h-[82%] w-[3px] origin-top -translate-x-1/2 bg-white/70" />
          <svg aria-hidden viewBox="0 0 40 56" className="e03-drop absolute left-1/2 top-[4%] h-14 w-10 -translate-x-1/2 drop-shadow-[0_6px_10px_rgba(5,57,29,0.35)]">
            <path d="M20 2C20 2 4 24 4 36a16 16 0 0 0 32 0C36 24 20 2 20 2Z" fill="#f3f8f5" stroke="#066730" strokeWidth="2" />
          </svg>
          <figcaption className="t-small absolute -bottom-8 left-0 text-foret/75">Illustration, non à l&apos;échelle.</figcaption>
        </figure>
      </div>
    </section>
  );
}
