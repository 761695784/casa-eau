"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { BrickModel } from "./ProductModels";

export interface BrickPack {
  src: string;
  side?: string;
}

/** État partagé avec la scène DOM (GSAP écrit, la boucle 3D lit). */
export interface CarouselState {
  /** Index flottant de la saveur au centre ; < 0 pendant l'entrée. */
  t: number;
  /** Couleur du fond : le brouillard s'y fond, les briques lointaines s'effacent dedans. */
  bg: string;
  /** Écartement de l'éventail (mode « fan »). */
  spread?: number;
}

interface Props {
  packs: BrickPack[];
  state: React.RefObject<CarouselState>;
  layout?: "carousel" | "fan";
  active: boolean;
  onReady?: () => void;
}

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;

function Bricks({ packs, state, layout }: Omit<Props, "active" | "onReady">) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const rotations = useMemo(() => packs.map(() => ({ current: { y: 0, x: 0 } })), [packs]);
  const pointer = useRef({ x: 0, y: 0 });
  const fog = useRef<THREE.Fog>(null);
  const target = useRef(new THREE.Color("#FFE45C"));
  const { viewport, size } = useThree();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((_, delta) => {
    const s = state.current;
    if (!s) return;
    target.current.set(s.bg);
    fog.current?.color.lerp(target.current, 1 - Math.exp(-6 * delta));

    const portrait = size.width < size.height;
    const spacing = Math.min(2.3, viewport.width * (portrait ? 0.62 : 0.19));
    const offsetX = portrait ? 0 : viewport.width * 0.1; // desktop : la saveur active à 60 %, le texte à gauche
    const baseY = portrait ? 0.78 : 0.1;
    const px = pointer.current.x;
    const py = pointer.current.y;

    packs.forEach((_, i) => {
      const g = groups.current[i];
      if (!g) return;
      let x: number, y: number, z: number, rz: number, sc: number, ry: number;

      if (layout === "fan") {
        const k = i - (packs.length - 1) / 2;
        const spread = s.spread ?? 1;
        x = k * spacing * (portrait ? 0.4 : 0.62) * spread;
        y = (portrait ? 0.75 : 0.42) - Math.abs(k) * 0.16 * spread + Math.sin(i * 1.7) * 0.06 - (1 - Math.min(spread, 1)) * 0.6;
        z = -Math.abs(k) * 0.55;
        rz = -k * 0.07 * spread;
        ry = -k * 0.14 + px * 0.25;
        sc = portrait ? 0.5 : 0.84;
      } else {
        const d = i - s.t;
        const ad = Math.abs(d);
        const rise = clamp(-s.t, 0, 1); // entrée : les briques montent depuis le bas
        x = offsetX + d * spacing;
        y = baseY - Math.min(ad, 2) * 0.18 - rise * (5.5 + i * 0.7);
        z = -Math.min(ad, 3) * 1.6;
        rz = clamp(d * 0.05, -0.12, 0.12);
        ry = clamp(-d * 0.45, -0.35, 0.35) + (ad < 0.5 ? px * 0.3 : 0);
        sc = (portrait ? 0.6 : 0.8) * (1 + 0.22 * (1 - Math.min(ad, 1)));
        g.visible = ad < 3.5;
      }

      const k = 1 - Math.exp(-10 * delta);
      g.position.x += (x - g.position.x) * k;
      g.position.y += (y - g.position.y) * k;
      g.position.z += (z - g.position.z) * k;
      g.rotation.z = damp(g.rotation.z, rz, 8, delta);
      g.scale.setScalar(damp(g.scale.x, sc, 8, delta));
      rotations[i].current.y = ry;
      rotations[i].current.x = py * 0.4;
    });
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={["#05391D", 8.6, 13]} />
      {packs.map((p, i) => (
        <group
          key={p.src}
          ref={(el) => {
            groups.current[i] = el;
          }}
          position={[i * 2, -8, 0]}
        >
          <BrickModel src={p.src} side={p.side} aspect={0.338} rotation={rotations[i]} />
        </group>
      ))}
    </>
  );
}

function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

/**
 * Les vraies briques Le Jus (photo officielle de face + volume) en carrousel ou en éventail.
 * Rendu seulement quand la scène est à l'écran.
 */
export default function BrickCarouselStage({ packs, state, layout = "carousel", active, onReady }: Props) {
  const [dpr] = useState(() => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
  return (
    <Canvas
      flat
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 8.5], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 4, 6]} intensity={1.1} />
      <directionalLight position={[-5, 1, 2]} intensity={0.4} color="#fff3c4" />
      <Suspense fallback={null}>
        <Bricks packs={packs} state={state} layout={layout} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2} position={[2.5, 2, 4]} scale={[1.2, 5, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1} position={[-3, 0, 3]} scale={[1, 6, 1]} color="#fff3c4" />
        </Environment>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
