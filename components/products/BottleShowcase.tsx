"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Product3D } from "@/components/three/Product3D";
import type { BottleKey } from "@/components/three/ProductModels";

interface Note {
  label: string;
  value: string;
}

interface Props {
  id: string;
  which: BottleKey;
  fallback: { src: string; alt: string; w: number; h: number };
  title: ReactNode;
  lead: ReactNode;
  notes: Note[];
  theme?: "dark" | "menthe";
  /** Bouteille à droite plutôt qu'à gauche. */
  reverse?: boolean;
  children?: ReactNode;
}

/**
 * La vraie bouteille en 3D (révolution de son détourage) pivote au scroll ;
 * les informations vérifiées apparaissent comme des annotations.
 */
export function BottleShowcase({ id, which, fallback, title, lead, notes, theme = "dark", reverse = false, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const rotation = useRef({ y: -0.6, x: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: true, scrub: 0.6 },
        });
        tl.to(rotation.current, { y: 0.6, duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".bs-note").forEach((n, i) => {
          tl.fromTo(n, { opacity: 0, x: reverse ? -30 : 30 }, { opacity: 1, x: 0, duration: 0.16 }, 0.1 + i * 0.2);
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        gsap.to(rotation.current, { y: 0.6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  const dark = theme === "dark";
  return (
    <section
      id={id}
      ref={root}
      className={`relative flex min-h-svh items-center overflow-hidden py-16 ${dark ? "bg-foret text-ecume" : "bg-menthe text-foret"}`}
      style={{
        backgroundImage: dark
          ? "radial-gradient(70% 70% at 30% 55%, #0b5a30 0%, #05391d 70%)"
          : "radial-gradient(70% 70% at 30% 55%, #f3f8f5 0%, #d3ebdd 70%)",
      }}
      data-nav-theme={dark ? "dark" : "light"}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className={`relative mx-auto h-[62svh] w-full max-w-[520px] lg:h-[86svh] ${reverse ? "lg:order-2" : ""}`}>
          <Product3D model={{ kind: "bottle", which }} rotation={rotation} fallback={fallback} className="h-full w-full" cameraZ={6.2} />
        </div>
        <div>
          <h2 id={`${id}-title`} className="t-display fs-1 max-w-[11ch]">{title}</h2>
          <div className={`t-lead fs-lead mt-6 max-w-[38ch] ${dark ? "text-ecume/85" : "text-foret/85"}`}>{lead}</div>
          <dl className="mt-10 grid gap-6">
            {notes.map((n) => (
              <div key={n.label} className={`bs-note border-l-[3px] pl-5 ${dark ? "border-soleil" : "border-casa"}`}>
                <dt className="font-bold">{n.label}</dt>
                <dd className={`mt-1 max-w-[48ch] ${dark ? "text-ecume/80" : "text-foret/80"}`}>{n.value}</dd>
              </div>
            ))}
          </dl>
          {children}
        </div>
      </div>
    </section>
  );
}
