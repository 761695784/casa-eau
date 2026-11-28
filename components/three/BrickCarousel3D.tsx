"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGL } from "@/lib/three/webgl";
import type { BrickPack, CarouselState } from "./BrickCarouselStage";

const Stage = dynamic(() => import("./BrickCarouselStage"), { ssr: false });

interface Props {
  packs: BrickPack[];
  state: React.RefObject<CarouselState>;
  layout?: "carousel" | "fan";
  className?: string;
  /** Prévenu quand la 3D est prête (la scène masque alors son repli 2D). */
  onReady?: (ready: boolean) => void;
}

/** Chargement à la demande du carrousel 3D ; rien n'est rendu sans WebGL matériel ni en mouvement réduit. */
export function BrickCarousel3D({ packs, state, layout = "carousel", className = "", onReady }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "400px", true);
  const visible = useInView(ref, "0px");
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);

  // Le conteneur est toujours rendu : l'observateur de visibilité doit pouvoir s'y attacher.
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${className}`}>
      {webgl && !reduced && near && (
        <Stage
          packs={packs}
          state={state}
          layout={layout}
          active={visible}
          onReady={() => {
            setReady(true);
            onReady?.(true);
          }}
        />
      )}
    </div>
  );
}
