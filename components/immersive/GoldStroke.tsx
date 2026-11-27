"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

interface Props {
  className?: string;
  /** Variante de tracé. */
  variant?: "arc" | "underline";
  /** Point de départ / fin du ScrollTrigger (relatif à l'élément). */
  start?: string;
  end?: string;
}

const paths = {
  arc: { viewBox: "0 0 600 600", d: "M520 92C430 30 282 18 178 92 70 168 44 330 118 438c62 92 190 128 300 92" },
  underline: { viewBox: "0 0 600 60", d: "M8 40C120 18 260 12 380 22c80 6 150 14 210 6" },
};

/**
 * Le « trait d'or » : tracé jaune repris des campagnes de la marque,
 * dessiné au rythme du scroll. Élément signature, utilisé avec parcimonie.
 */
export function GoldStroke({ className = "", variant = "arc", start = "top 85%", end = "bottom 45%" }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const p = paths[variant];

  useGSAP(
    () => {
      const path = ref.current?.querySelector("path");
      if (!path) return;
      const length = path.getTotalLength();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start, end, scrub: 0.8 },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} viewBox={p.viewBox} aria-hidden className={`pointer-events-none overflow-visible ${className}`} fill="none">
      <path d={p.d} stroke="var(--color-soleil)" strokeWidth={variant === "arc" ? 22 : 9} strokeLinecap="round" />
    </svg>
  );
}
