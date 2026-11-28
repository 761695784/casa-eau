"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { useWebGL } from "@/lib/three/webgl";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { StageModel } from "./ProductStage";

const ProductStage = dynamic(() => import("./ProductStage"), { ssr: false });

interface Props {
  model: StageModel;
  /** Image statique : affichée pendant le chargement, sans WebGL et en mouvement réduit. */
  fallback: { src: string; alt: string; w: number; h: number };
  rotation?: React.RefObject<{ y: number; x: number }>;
  className?: string;
  followPointer?: boolean;
  shadow?: boolean;
  cameraZ?: number;
  /** Largeur relative de l'image de repli dans le cadre (le modèle 3D occupe ~55 % de la hauteur). */
  fallbackClassName?: string;
}



/**
 * Produit réel en 3D (révolution du détourage pour les bouteilles, volume + photo pour les briques).
 * Chargé à la demande, rendu uniquement à l'écran, remplacé par la photo sans WebGL
 * ou quand l'utilisateur préfère réduire les animations.
 */
export function Product3D({ model, fallback, rotation, className = "", followPointer, shadow, cameraZ, fallbackClassName = "h-[78%]" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "300px", true);
  const visible = useInView(ref, "0px");
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);

  const use3D = webgl && !reduced && near;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${use3D && ready ? "opacity-0" : "opacity-100"}`}
        aria-hidden={!!use3D}
      >
        <Image src={fallback.src} alt={fallback.alt} width={fallback.w} height={fallback.h} className={`w-auto object-contain ${fallbackClassName}`} sizes="40vw" />
      </div>
      {use3D && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <ProductStage
            model={model}
            rotation={rotation}
            followPointer={followPointer}
            active={visible}
            shadow={shadow}
            cameraZ={cameraZ}
            onReady={() => setReady(true)}
          />
        </div>
      )}
    </div>
  );
}
