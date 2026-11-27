"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import profiles from "@/data/bottle-profiles.json";

export type BottleKey = "eau-1-5l" | "gazeuse-750ml";

const BOTTLE_TEXTURES: Record<BottleKey, string> = {
  "eau-1-5l": "/assets/products/eau-1-5l.webp",
  "gazeuse-750ml": "/assets/products/gazeuse-750ml.webp",
};

/** Couleurs exactes de la photo (sRGB) et netteté en biais. */
function prepare(t: THREE.Texture | THREE.Texture[]) {
  for (const tex of Array.isArray(t) ? t : [t]) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }
}

interface Profile {
  w: number;
  h: number;
  top: number;
  bottom: number;
  v: number[];
  c: number[];
  r: number[];
}

/**
 * Géométrie de révolution construite à partir du détourage réel de la bouteille :
 * le rayon de chaque anneau est la demi-largeur mesurée sur la photo, ligne par ligne.
 * Les coordonnées de texture projettent la photo sur la face avant
 * (u = centre + rayon × sin φ), si bien que l'étiquette reste exactement celle de la photo.
 */
function buildBottleGeometry(p: Profile, height: number, segments = 96) {
  const px = height / (p.bottom - p.top); // unités 3D par pixel
  const rings = p.v.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < rings; i++) {
    const rowPx = (1 - p.v[i]) * p.h;
    const y = (p.bottom - rowPx) * px - height / 2;
    const radius = Math.max(p.r[i] * p.w * px, 0.001);
    for (let s = 0; s <= segments; s++) {
      const phi = (s / segments) * Math.PI * 2 - Math.PI; // -π → π, φ = 0 face caméra
      const x = radius * Math.sin(phi);
      const z = radius * Math.cos(phi);
      positions.push(x, y, z);
      uvs.push(p.c[i] + p.r[i] * Math.sin(phi), p.v[i]);
    }
  }
  for (let i = 0; i < rings - 1; i++) {
    for (let s = 0; s < segments; s++) {
      const a = i * (segments + 1) + s;
      const b = a + segments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

interface ModelProps {
  /** Rotation pilotée (scroll, pointeur), en radians, ajoutée à l'oscillation. */
  rotation?: React.RefObject<{ y: number; x: number }>;
  /** Amplitude max de rotation : la photo n'existe que pour la face avant. */
  maxAngle?: number;
  height?: number;
}

export function BottleModel({ which, rotation, maxAngle = 0.75, height = 3.2 }: ModelProps & { which: BottleKey }) {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture(BOTTLE_TEXTURES[which], prepare);
  const geometry = useMemo(() => buildBottleGeometry((profiles as Record<string, Profile>)[which], height), [which, height]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const target = (rotation?.current?.y ?? 0) + Math.sin(t * 0.45) * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, THREE.MathUtils.clamp(target, -maxAngle, maxAngle), 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, (rotation?.current?.x ?? 0) * 0.15, 4, delta);
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          map={texture}
          transparent
          alphaTest={0.35}
          roughness={0.22}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={0.9}
          side={THREE.FrontSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Brique Le Jus : la face avant est la photo réelle de la brique (aucun dessin),
 * posée sur un volume dont les flancs reprennent la couleur du bord de l'emballage.
 * La rotation est limitée pour ne jamais montrer un dos inventé.
 */
export function BrickModel({
  src,
  side = "#2f7a3b",
  aspect = 0.336,
  rotation,
  maxAngle = 0.55,
  height = 3,
}: ModelProps & { src: string; side?: string; aspect?: number }) {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture(src, prepare);
  const w = height * aspect;
  const depth = w * 0.62;
  const bodyH = height * 0.86; // le bouchon et le pignon restent portés par la face photo

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const target = (rotation?.current?.y ?? 0) + Math.sin(t * 0.5) * 0.1;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, THREE.MathUtils.clamp(target, -maxAngle, maxAngle), 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, (rotation?.current?.x ?? 0) * 0.12, 4, delta);
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0, depth / 2 + 0.002]}>
        <planeGeometry args={[w, height]} />
        <meshStandardMaterial map={texture} transparent alphaTest={0.3} roughness={0.45} />
      </mesh>
      <mesh position={[0, -(height - bodyH) / 2 - height * 0.015, 0]}>
        <boxGeometry args={[w * 0.96, bodyH, depth]} />
        <meshStandardMaterial color={side} roughness={0.5} />
      </mesh>
    </group>
  );
}
