"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/animations/gsap";
import { flavours } from "@/data/products";
import { scrollToTarget } from "@/lib/animations/lenis-store";
import { BrickCarousel3D } from "@/components/three/BrickCarousel3D";
import type { CarouselState } from "@/components/three/BrickCarouselStage";

/** Les six saveurs dont la brique officielle détourée existe (Bissap-Menthe et Bouye-Gingembre : composition seulement). */
const order = ["maad-mangue", "ditax", "orange", "ananas", "tropical", "mangue"];
const range = order.map((slug) => flavours.find((f) => f.slug === slug)!).filter((f) => f.pack);
const others = flavours.filter((f) => !range.includes(f));
const packs = range.map((f) => ({ src: f.pack!, side: f.brickSide }));
const INTRO_BG = "#05391D";

/** Éclats de la charte (mangue, feuilles, ditax) projetés à chaque changement de saveur. */
const shards = [
  { src: "/assets/sprites/deco-a.webp", w: 230, h: 248 },
  { src: "/assets/sprites/deco-b.webp", w: 191, h: 130 },
  { src: "/assets/sprites/deco-c.webp", w: 189, h: 129 },
  { src: "/assets/sprites/deco-d.webp", w: 152, h: 150 },
  { src: "/assets/sprites/deco-b.webp", w: 191, h: 130 },
  { src: "/assets/sprites/deco-a.webp", w: 230, h: 248 },
  { src: "/assets/sprites/deco-c.webp", w: 189, h: 129 },
  { src: "/assets/sprites/deco-d.webp", w: 152, h: 150 },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Scroll → index flottant, avec un palier de lecture sur chaque saveur. */
function toIndex(p: number) {
  const n = range.length;
  const x = p * (n + 0.55) - 1;
  if (x < 0) return x;
  const base = Math.floor(x);
  const frac = clamp((x - base - 0.3) / 0.45, 0, 1);
  return Math.min(n - 1, base + smooth(frac));
}

/**
 * A05 — Explosion de saveurs.
 * Les six vraies briques Le Jus défilent en carrousel 3D ; chaque saveur ouvre une vague de couleur
 * circulaire (couleur relevée dans l'animation officielle), son nom géant passe derrière la brique
 * et les fruits de la charte éclatent autour.
 * Sans WebGL : même chorégraphie avec les photos détourées. Mouvement réduit : grille statique.
 */
export function SceneFlavours() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const state = useRef<CarouselState>({ t: -1, bg: INTRO_BG });
  const [active, setActive] = useState(-1);
  const [ready3d, setReady3d] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>(".a05-layer");
        const words = gsap.utils.toArray<HTMLElement>(".a05-word");
        const flats = gsap.utils.toArray<HTMLElement>(".a05-flat");
        const shardEls = gsap.utils.toArray<HTMLElement>(".a05-shard");
        const intro = root.current?.querySelector<HTMLElement>(".a05-intro");
        const bar = root.current?.querySelector<HTMLElement>(".a05-bar");
        const stage = root.current?.querySelector<HTMLElement>(".a05-stage");
        let last = -1;

        const burst = () => {
          const portrait = window.innerWidth < window.innerHeight;
          const origin = root.current?.querySelector<HTMLElement>(".a05-origin");
          if (origin) origin.style.left = portrait ? "50%" : "60%";
          shardEls.forEach((el, k) => {
            const angle = (k / shardEls.length) * Math.PI * 2 + gsap.utils.random(-0.35, 0.35);
            const dist = gsap.utils.random(portrait ? 30 : 22, portrait ? 46 : 36);
            gsap.killTweensOf(el);
            gsap
              .timeline()
              .set(el, { x: 0, y: 0, scale: 0.2, rotate: 0, opacity: 1 })
              .to(el, {
                x: `${Math.cos(angle) * dist}vw`,
                y: `${Math.sin(angle) * dist * (portrait ? 1.2 : 0.75)}vh`,
                scale: gsap.utils.random(0.7, 1.25),
                rotate: gsap.utils.random(-200, 200),
                duration: 1.1,
                ease: "expo.out",
              })
              .to(el, { opacity: 0, y: "+=6vh", duration: 0.9, ease: "power1.in" }, 0.85);
          });
        };

        const render = (p: number) => {
          const t = toIndex(p);
          state.current.t = t;
          const vw = window.innerWidth;
          const portrait = vw < window.innerHeight;
          const cx = portrait ? 50 : 60;
          const shown = clamp((t + 0.3) / 0.3, 0, 1);

          // Vagues de couleur circulaires
          layers.forEach((el, i) => {
            const r = i === 0 ? clamp((t + 0.45) / 0.45, 0, 1) : clamp(t - (i - 1), 0, 1);
            el.style.clipPath = `circle(${(r * 150).toFixed(2)}% at ${cx}% ${portrait ? 36 : 50}%)`;
          });
          // Noms géants derrière la brique
          words.forEach((el, i) => {
            const d = i - t;
            el.style.transform = `translate3d(${(cx - 50 + d * (portrait ? 70 : 45)).toFixed(2)}vw, -50%, 0)`;
            el.style.opacity = String(clamp(1 - Math.abs(d) * 1.2, 0, 1) * shown);
          });
          // Repli 2D (photos), même chorégraphie que la 3D
          flats.forEach((el, i) => {
            const d = i - t;
            const ad = Math.abs(d);
            const rise = clamp(-t, 0, 1);
            el.style.transform = `translate3d(calc(-50% + ${(cx - 50 + d * (portrait ? 64 : 19)).toFixed(2)}vw), calc(-50% + ${(Math.min(ad, 2) * 3 + rise * (60 + i * 8)).toFixed(2)}svh), 0) scale(${(1 - Math.min(ad, 2) * 0.22).toFixed(3)})`;
            el.style.opacity = String(clamp(1 - ad * 0.55, 0, 1));
            el.style.zIndex = String(10 - Math.round(ad));
          });
          if (intro) {
            const k = clamp(-t, 0, 1);
            intro.style.opacity = String(clamp((k - 0.35) / 0.65, 0, 1));
            intro.style.transform = `translate3d(0, ${((1 - k) * -8).toFixed(2)}svh, 0)`;
          }
          if (bar) bar.style.transform = `scaleX(${clamp((t + 1) / range.length, 0, 1).toFixed(3)})`;

          const idx = t < -0.5 ? -1 : clamp(Math.round(t), 0, range.length - 1);
          state.current.bg = idx < 0 ? INTRO_BG : range[idx].colors.background;
          if (idx !== last) {
            if (idx >= 0) burst();
            last = idx;
            setActive(idx);
            stage?.setAttribute("data-nav-theme", idx < 0 ? "dark" : "light");
          }
        };

        st.current = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${(range.length + 1) * window.innerHeight * 0.8}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => render(self.progress),
            onRefresh: (self) => render(self.progress),
          },
        }).scrollTrigger!;
        render(0);
      });
    },
    { scope: root },
  );

  const goTo = (index: number) => {
    const trigger = st.current;
    if (!trigger) return;
    const n = range.length;
    // Inverse de toIndex au milieu du palier de la saveur demandée.
    const p = (index + 1 + 0.15) / (n + 0.55);
    scrollToTarget(trigger.start + p * (trigger.end - trigger.start));
  };

  const f = active >= 0 ? range[active] : null;

  return (
    <section ref={root} className="relative" aria-labelledby="a05-title">
      {/* ---------- Scène épinglée ---------- */}
      <div className="a05-stage relative h-svh overflow-hidden text-foret motion-reduce:hidden" data-nav-theme="dark" style={{ background: INTRO_BG }}>
        {range.map((fl) => (
          <div key={fl.slug} aria-hidden className="a05-layer absolute inset-0" style={{ background: fl.colors.background, clipPath: "circle(0% at 50% 52%)" }}>
            <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_52%,rgba(255,255,255,0.45),rgba(255,255,255,0)_70%)]" />
          </div>
        ))}

        <div aria-hidden className="pointer-events-none absolute inset-0">
          {range.map((fl) => (
            <p
              key={fl.slug}
              className="a05-word t-display absolute left-0 right-0 top-[48%] whitespace-nowrap text-center leading-none opacity-0"
              style={{ color: fl.colors.accent, fontSize: "clamp(5.5rem, 21vw, 24rem)" }}
            >
              {fl.name}
            </p>
          ))}
        </div>

        {/* Repli 2D : photos détourées officielles */}
        <div aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${ready3d ? "opacity-0" : "opacity-100"}`}>
          {range.map((fl) => (
            <div key={fl.slug} className="a05-flat absolute left-1/2 top-[50%] h-[min(56svh,500px)] w-auto max-sm:top-[36%] max-sm:h-[38svh]" style={{ aspectRatio: "365 / 1081" }}>
              <Image src={fl.pack!} alt="" fill sizes="(min-width: 640px) 220px, 40vw" className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.25)]" />
            </div>
          ))}
        </div>

        <BrickCarousel3D packs={packs} state={state} className="absolute inset-0" onReady={setReady3d} />

        <div aria-hidden className="a05-origin pointer-events-none absolute left-1/2 top-[50%] z-10 max-sm:top-[36%]">
          {shards.map((s, k) => (
            <div key={k} className="a05-shard absolute -translate-x-1/2 -translate-y-1/2 opacity-0" style={{ width: `clamp(48px, ${k % 2 ? 6 : 8}vw, 130px)` }}>
              <Image src={s.src} alt="" width={s.w} height={s.h} sizes="130px" className="h-auto w-full" />
            </div>
          ))}
        </div>

        {/* Intro */}
        <div className="a05-intro pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center pt-[calc(var(--header-h)+5svh)] text-center text-ecume">
          <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} className="h-auto w-[clamp(110px,12vw,170px)]" />
          <h2 id="a05-title" className="t-display mt-5 text-[clamp(3rem,8vw,8.5rem)] leading-[0.86]">Explosion de saveurs</h2>
          <p className="t-lead mt-4 max-w-[34ch] text-[clamp(1.05rem,1.4vw,1.3rem)] text-ecume/90">
            Le jus au goût du terroir, des fruits de chez nous. Descendez : chaque saveur a sa couleur.
          </p>
        </div>

        {/* Saveur active */}
        <div className="absolute bottom-[max(72px,9svh)] left-[var(--gutter)] z-20 w-[min(27rem,calc(100vw-2*var(--gutter)))] max-sm:bottom-[64px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {f && (
              <motion.div
                key={f.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="t-small font-semibold">{f.packLabel ?? "Casamançaise Le Jus"} · brique de 1 L</p>
                <h3 className="t-display mt-1 text-[clamp(2.6rem,4.6vw,4.6rem)]">{f.name}</h3>
                <p className="mt-2 max-w-[38ch] text-[1.02rem] max-sm:line-clamp-2">{f.description}</p>
                <Link href={`/le-jus/${f.slug}`} className="link-stroke mt-3 pointer-events-auto">Découvrir {f.name}</Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav aria-label="Saveurs Le Jus" className="absolute inset-x-0 bottom-[22px] z-20 hidden justify-center lg:flex">
          <ul className={`flex flex-wrap items-center gap-x-6 gap-y-1 ${active < 0 ? "text-ecume" : ""}`}>
            {range.map((fl, i) => (
              <li key={fl.slug}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? "true" : undefined}
                  className={`relative min-h-10 text-[0.92rem] font-semibold transition-opacity ${active === i ? "opacity-100" : "opacity-60 hover:opacity-100"}`}
                >
                  {fl.name}
                  <span aria-hidden className={`absolute inset-x-0 bottom-1 h-[3px] origin-left rounded-full bg-current transition-transform duration-500 ${active === i ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              </li>
            ))}
            <li>
              <Link href="/le-jus" className="inline-flex min-h-10 items-center gap-2 text-[0.92rem] font-semibold opacity-80 underline-offset-4 hover:underline hover:opacity-100">
                + {others.map((o) => o.name).join(" et ")} <ArrowRight aria-hidden size={15} />
              </Link>
            </li>
          </ul>
        </nav>

        <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-black/10">
          <div className="a05-bar h-full origin-left scale-x-0 bg-foret" />
        </div>
      </div>

      {/* ---------- Mouvement réduit : grille ---------- */}
      <div className="hidden bg-[#FFE45C] py-20 text-foret motion-reduce:block">
        <div className="shell">
          <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} className="h-auto w-36" />
          <h2 className="t-display fs-1 mt-6">Explosion de saveurs</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {range.map((fl) => (
              <li key={fl.slug}>
                <Link href={`/le-jus/${fl.slug}`} className="flex flex-col items-center rounded-[22px_34px_24px_30px] p-6 text-center" style={{ background: fl.colors.background }}>
                  <Image src={fl.pack!} alt={`Brique Casamançaise Le Jus ${fl.name}`} width={365} height={1081} className="h-56 w-auto" />
                  <span className="t-display mt-4 text-[1.8rem]">{fl.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/le-jus" className="link-stroke mt-8">Les huit saveurs</Link>
        </div>
      </div>
    </section>
  );
}
