"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { BottleModel, BrickModel, type BottleKey } from "./ProductModels";

export type StageModel =
  | { kind: "bottle"; which: BottleKey }
  | { kind: "brick"; src: string; side?: string; aspect?: number };

interface Props {
  model: StageModel;
  /** Rotation pilotée de l'extérieur (scroll). */
  rotation?: React.RefObject<{ y: number; x: number }>;
  /** Suivre le pointeur (desktop). */
  followPointer?: boolean;
  active: boolean;
  shadow?: boolean;
  cameraZ?: number;
  onReady?: () => void;
}

/**
 * Scène 3D d'un produit réel. Rendue seulement quand elle est visible (frameloop),
 * avec un éclairage procédural (aucun fichier HDR téléchargé) et tone mapping neutre
 * pour respecter les couleurs exactes de l'emballage.
 */
function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function ProductStage({ model, rotation, followPointer = true, active, shadow = true, cameraZ = 6.2, onReady }: Props) {
  const pointer = useRef({ y: 0, x: 0 });
  const drive = useRef({ y: 0, x: 0 });
  // Composant chargé uniquement côté client (next/dynamic, ssr: false).
  const [dpr] = useState(() => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));

  // Combine la rotation pilotée (scroll) et celle du pointeur, uniquement quand la scène est active.
  useEffect(() => {
    if (!active) return;
    const fine = followPointer && window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      pointer.current.y = (e.clientX / window.innerWidth - 0.5) * 0.9;
      pointer.current.x = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      drive.current.y = (rotation?.current?.y ?? 0) + pointer.current.y;
      drive.current.x = (rotation?.current?.x ?? 0) + pointer.current.x;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [active, followPointer, rotation]);

  return (
    <Canvas
      flat
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, cameraZ], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <directionalLight position={[-4, 1, 2]} intensity={0.45} color="#c9e1f2" />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.5} floatingRange={[-0.06, 0.08]}>
          {model.kind === "bottle" ? (
            <BottleModel which={model.which} rotation={drive} />
          ) : (
            <BrickModel src={model.src} side={model.side} aspect={model.aspect} rotation={drive} />
          )}
        </Float>
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[2.5, 2, 3]} scale={[1.2, 5, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.2} position={[-3, 0, 2]} scale={[1, 6, 1]} color="#c9e1f2" />
          <Lightformer form="circle" intensity={0.8} position={[0, 4, -2]} scale={3} color="#ffc600" />
        </Environment>
        <Ready onReady={onReady} />
        {shadow && <ContactShadows frames={1} position={[0, -1.75, 0]} opacity={0.32} scale={6} blur={2.6} far={2.5} color="#05391d" />}
      </Suspense>
    </Canvas>
  );
}
