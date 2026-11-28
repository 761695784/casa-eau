"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { BottleModel } from "./ProductModels";

/** État partagé avec la scène DOM : GSAP écrit, la boucle 3D lit. */
export interface HeroState {
  /** 0 → 1 : plongée de la caméra vers l'eau au scroll. */
  dive: number;
  /** 1 → 0 : descente d'ouverture, la caméra part du ciel et se pose au ras de l'eau. */
  intro: number;
  /** Rotation de la bouteille (radians), bornée dans BottleModel. */
  rotation: { y: number; x: number };
}

const WATER_Y = -1.6;
const SIM = 128; // résolution de la simulation de vaguelettes
const PLANE_W = 72; // plan d'eau (unités) : assez large pour ne jamais voir ses bords
const PLANE_D = 40;
const PLANE_Z = -8;
const PALM_Z = 4;

/**
 * Vaguelettes : simulation d'onde classique sur deux tampons (hauteurs),
 * convertie chaque image en carte de normales pour déformer le reflet.
 */
function createRipples() {
  {
    const a = new Float32Array(SIM * SIM);
    const b = new Float32Array(SIM * SIM);
    const data = new Uint8Array(SIM * SIM * 4);
    const texture = new THREE.DataTexture(data, SIM, SIM, THREE.RGBAFormat);
    texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    let cur = a;
    let prev = b;

    const drop = (u: number, v: number, strength: number, radius = 2) => {
      const cx = Math.floor(u * SIM);
      const cy = Math.floor(v * SIM);
      for (let y = -radius; y <= radius; y++) {
        for (let x = -radius; x <= radius; x++) {
          const px = cx + x;
          const py = cy + y;
          if (px < 1 || py < 1 || px >= SIM - 1 || py >= SIM - 1) continue;
          const d = Math.sqrt(x * x + y * y) / radius;
          if (d <= 1) cur[py * SIM + px] += strength * (1 - d * d);
        }
      }
    };

    /** Un pas de propagation (pas fixe de 1/60 s). */
    const wave = () => {
      for (let y = 1; y < SIM - 1; y++) {
        for (let x = 1; x < SIM - 1; x++) {
          const i = y * SIM + x;
          prev[i] = ((cur[i - 1] + cur[i + 1] + cur[i - SIM] + cur[i + SIM]) * 0.5 - prev[i]) * 0.982;
        }
      }
      const tmp = cur;
      cur = prev;
      prev = tmp;
    };

    let acc = 0;
    /** Avance la simulation au temps réel (indépendant de la fréquence d'écran), puis recalcule les normales. */
    const step = (t: number, delta: number) => {
      acc = Math.min(acc + delta, 4 / 60);
      while (acc >= 1 / 60) {
        wave();
        acc -= 1 / 60;
      }
      // Normales (+ légère houle permanente)
      for (let y = 0; y < SIM; y++) {
        for (let x = 0; x < SIM; x++) {
          const i = y * SIM + x;
          const l = cur[y * SIM + Math.max(0, x - 1)];
          const r = cur[y * SIM + Math.min(SIM - 1, x + 1)];
          const d = cur[Math.max(0, y - 1) * SIM + x];
          const u = cur[Math.min(SIM - 1, y + 1) * SIM + x];
          const swell = Math.sin(x * 0.17 + y * 0.09 + t * 1.1) * 0.035 + Math.sin(y * 0.29 - x * 0.05 - t * 0.8) * 0.03 + Math.sin((x + y) * 0.41 + t * 1.7) * 0.015;
          const nx = THREE.MathUtils.clamp((l - r) * 3 + swell, -1, 1);
          const nz = THREE.MathUtils.clamp((d - u) * 3 + swell * 0.6, -1, 1);
          const o = i * 4;
          data[o] = (nx * 0.5 + 0.5) * 255;
          data[o + 1] = (nz * 0.5 + 0.5) * 255;
          data[o + 2] = 255;
          data[o + 3] = 255;
        }
      }
      texture.needsUpdate = true;
    };

    return { texture, drop, step };
  }
}

/** Fondu radial : les palmes n'ont jamais de bord droit. */
function useRadialAlpha() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 20, 64, 64, 64);
    grad.addColorStop(0, "#fff");
    grad.addColorStop(0.7, "#fff");
    grad.addColorStop(1, "#000");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
}

function Scene({ state, hiRes }: { state: React.RefObject<HeroState>; hiRes: boolean }) {
  const [sky, palm, shore] = useTexture(
    ["/assets/images/casamance/ciel.webp", "/assets/images/textures/palmes.webp", "/assets/branding/canopee.webp"],
    (ts) => {
      (Array.isArray(ts) ? ts : [ts]).forEach((t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
      });
    },
  );
  const shoreTex = useMemo(() => {
    const t = shore.clone();
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(3, 1);
    t.needsUpdate = true;
    return t;
  }, [shore]);

  const ripples = useMemo(() => createRipples(), []);
  const fade = useRadialAlpha();
  const rotation = useRef({ y: -0.3, x: 0 });
  const palmL = useRef<THREE.Mesh>(null);
  const palmR = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0, moved: 0, last: { x: 0, y: 0 } });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_Y), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);
  const nextDrop = useRef(0);
  const look = useMemo(() => new THREE.Vector3(), []);
  const palmAt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const p = pointer.current;
      p.x = (e.clientX / window.innerWidth) * 2 - 1;
      p.y = -(e.clientY / window.innerHeight) * 2 + 1;
      p.moved = Math.min(1, p.moved + Math.hypot(p.x - p.last.x, p.y - p.last.y) * 6);
      p.last.x = p.x;
      p.last.y = p.y;
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      pointer.current.moved = 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  useFrame((frame, delta) => {
    const { camera, size, viewport } = frame;
    const s = state.current;
    const t = frame.clock.elapsedTime;
    const p = pointer.current;
    const dive = s?.dive ?? 0;
    const intro = s?.intro ?? 0;

    // Caméra : basse, au ras de l'eau ; parallaxe à la souris ; plongée au scroll.
    const tx = p.x * 0.35;
    const ty = -0.6 + p.y * 0.12 - dive * 0.75 + intro * 4.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 3, delta);
    const portrait = size.width < size.height;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, (portrait ? 15.5 : 11) - dive * 4.5 + intro * 3, 3, delta);
    look.set(0, (portrait ? -1.15 : -0.1) - dive * 2.2 + intro * 2.8, 0);
    camera.lookAt(look);

    // Bouteille : suit le regard, pivote au scroll.
    rotation.current.y = (s?.rotation.y ?? -0.3) + p.x * 0.35;
    rotation.current.x = p.y * 0.3;

    // Palmes du premier plan : balancement et cadrage selon l'écran.
    // Elles encadrent le haut de l'image sans masquer la bouteille.
    const vp = viewport.getCurrentViewport(camera, palmAt.set(0, camera.position.y, PALM_Z));
    const palmSize = vp.height * (portrait ? 0.5 : 0.62);
    for (const [m, side, phase] of [[palmL.current, -1, 0], [palmR.current, 1, 1.3]] as const) {
      if (!m) continue;
      m.scale.set(palmSize * (side > 0 ? -1 : 1), palmSize, 1);
      m.position.set(side * vp.width * (portrait ? 0.5 : 0.47), camera.position.y + vp.height * 0.4, PALM_Z);
      m.rotation.z = -side * 0.55 + Math.sin(t * 0.5 + phase) * 0.035 - side * dive * 0.4;
    }

    // Gouttes de pluie au hasard autour de la bouteille.
    if (t > nextDrop.current) {
      nextDrop.current = t + 0.12 + Math.random() * 0.35;
      // Zone visible : autour de la bouteille, entre le premier plan et le milieu du bolong.
      const u = 0.5 + (Math.random() - 0.5) * 0.3;
      const v = 0.55 + Math.random() * 0.35;
      ripples.drop(u, v, 0.5 + Math.random() * 0.7, 2);
    }
    // Le doigt ou la souris trace des sillages dans l'eau.
    if (p.moved > 0.02) {
      ndc.set(p.x, p.y);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        const u = (hit.x + PLANE_W / 2) / PLANE_W;
        const v = 1 - (hit.z - PLANE_Z + PLANE_D / 2) / PLANE_D;
        if (u > 0 && u < 1 && v > 0 && v < 1) ripples.drop(u, 1 - v, 0.6 + p.moved * 0.8, 3);
      }
      p.moved *= 0.85;
    }
    ripples.step(t, delta);
  });

  return (
    <>
      <fog attach="fog" args={["#cfe4f1", 14, 46]} />

      {/* Ciel */}
      <mesh position={[0, 7, -30]}>
        <planeGeometry args={[78, 38]} />
        <meshBasicMaterial map={sky} fog={false} toneMapped={false} />
      </mesh>

      {/* Rive lointaine : la silhouette de palmiers de la charte, posée sur l'eau */}
      <mesh position={[0, WATER_Y + 1.0, -20]}>
        <planeGeometry args={[64, 2.1]} />
        <meshBasicMaterial map={shoreTex} transparent alphaTest={0.2} color="#5f8f74" />
      </mesh>

      {/* Palmes du premier plan */}
      <mesh ref={palmL}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={palm} alphaMap={fade} transparent alphaTest={0.08} fog={false} toneMapped={false} color="#a9cdb2" side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={palmR}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={palm} alphaMap={fade} transparent alphaTest={0.08} fog={false} toneMapped={false} color="#a9cdb2" side={THREE.DoubleSide} />
      </mesh>

      {/* La vraie bouteille 1,5 L, debout dans l'eau */}
      <group position={[0, WATER_Y + 1.42, 0]}>
        <BottleModel which="eau-1-5l" rotation={rotation} height={2.84} maxAngle={0.75} />
      </group>

      {/* Le bolong : miroir ridé par la pluie et par le curseur */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WATER_Y, PLANE_Z]}>
        <planeGeometry args={[PLANE_W, PLANE_D]} />
        <MeshReflectorMaterial
          resolution={hiRes ? 1024 : 512}
          blur={[220, 60]}
          mixBlur={0.4}
          mixStrength={2.2}
          mixContrast={1.05}
          mirror={0.85}
          color="#4f857a"
          roughness={0.22}
          metalness={0.5}
          normalMap={ripples.texture}
          normalScale={new THREE.Vector2(1, 1)}
          depthScale={0}
        />
      </mesh>
    </>
  );
}

function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

/** Scène d'accueil : bolong de Casamance au ras de l'eau, la vraie bouteille et son reflet. */
export default function HeroWaterStage({
  state,
  active,
  onReady,
}: {
  state: React.RefObject<HeroState>;
  active: boolean;
  onReady?: () => void;
}) {
  const [small] = useState(() => window.innerWidth < 768);
  const [dpr] = useState(() => Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  return (
    <Canvas
      flat
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 3.6, 14], fov: 38, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#cfe4f1"]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <Suspense fallback={null}>
        <Scene state={state} hiRes={!small} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[2.5, 2, 4]} scale={[1.2, 5, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1} position={[-3, 0, 3]} scale={[1, 6, 1]} color="#d3ebdd" />
          {/* Ciel lumineux au-delà du bolong : les rides de l'eau l'accrochent en reflets. */}
          <Lightformer form="rect" intensity={1.6} position={[0, 3, -14]} rotation={[0, 0, 0]} scale={[40, 5, 1]} color="#eaf5ff" />
        </Environment>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
