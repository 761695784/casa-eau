"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

type Family = "jus" | "eau" | "gazeuse";
interface Item {
  src: string;
  w: number;
  h: number;
  family: Family;
  /** Centre horizontal (% de la scène), hauteur (% de la scène), pied (% depuis le bas). */
  x: number;
  size: number;
  foot: number;
  z: number;
  rot?: number;
  name: string;
}

const P = "/assets/products/";
const S = "/assets/products/stage/";

/** Hauteurs relatives proches des vraies proportions (10 L la plus haute, briques 200 ml au premier rang). */
const items: Item[] = [
  { name: "Le Jus Mangue", src: `${P}jus-mangue.webp`, w: 375, h: 1100, family: "jus", x: 6, size: 50, foot: 13, z: 1, rot: -7 },
  { name: "Le Jus Orange", src: `${P}jus-orange.webp`, w: 355, h: 1079, family: "jus", x: 9.8, size: 50, foot: 13, z: 2, rot: -4 },
  { name: "Le Jus Tropical", src: `${P}jus-tropical.webp`, w: 363, h: 1079, family: "jus", x: 13.6, size: 50, foot: 13, z: 3, rot: -2 },
  { name: "Le Jus Ananas", src: `${P}jus-ananas.webp`, w: 363, h: 1079, family: "jus", x: 17.4, size: 52, foot: 13, z: 4, rot: 0 },
  { name: "Le Jus Maad-Mangue", src: `${P}jus-maad-mangue.webp`, w: 365, h: 1081, family: "jus", x: 21.2, size: 50, foot: 13, z: 3, rot: 2 },
  { name: "Le Jus Ditax", src: `${P}jus-ditax.webp`, w: 363, h: 1079, family: "jus", x: 25, size: 50, foot: 13, z: 2, rot: 4 },
  { name: "Le Jus Bissap-Menthe", src: `${S}jus-bissap-menthe.webp`, w: 159, h: 447, family: "jus", x: 28.8, size: 50, foot: 13, z: 1, rot: 7 },
  { name: "Mini brique Orange", src: `${S}mini-orange.webp`, w: 151, h: 362, family: "jus", x: 8, size: 24, foot: 3, z: 6, rot: -3 },
  { name: "Mini brique Maad-Mangue", src: `${S}mini-maad-mangue.webp`, w: 149, h: 362, family: "jus", x: 11.7, size: 24, foot: 3, z: 6, rot: 2 },
  { name: "Mini brique Ditax", src: `${S}mini-ditax.webp`, w: 153, h: 362, family: "jus", x: 15.4, size: 24, foot: 3, z: 6, rot: -2 },
  { name: "Mini brique Bouye-Gingembre", src: `${S}mini-bouye-gingembre.webp`, w: 153, h: 362, family: "jus", x: 19.1, size: 24, foot: 3, z: 6, rot: 3 },
  { name: "Mini brique Bissap-Menthe", src: `${S}mini-bissap-menthe.webp`, w: 153, h: 362, family: "jus", x: 22.8, size: 24, foot: 3, z: 6, rot: -2 },
  { name: "Mini brique Ananas", src: `${S}mini-ananas.webp`, w: 153, h: 362, family: "jus", x: 26.5, size: 24, foot: 3, z: 6, rot: 2 },
  { name: "Mini brique Tropical", src: `${S}mini-tropical.webp`, w: 150, h: 362, family: "jus", x: 30.2, size: 24, foot: 3, z: 6, rot: -3 },
  { name: "Eau minérale 10 L", src: `${P}eau-10l.webp`, w: 511, h: 991, family: "eau", x: 55, size: 84, foot: 6, z: 3 },
  { name: "Eau minérale 1 L", src: `${S}eau-1l.webp`, w: 214, h: 639, family: "eau", x: 46, size: 66, foot: 5, z: 4, rot: -3 },
  { name: "Eau minérale 1,5 L", src: `${P}eau-1-5l.webp`, w: 335, h: 987, family: "eau", x: 65, size: 72, foot: 5, z: 4, rot: 3 },
  { name: "Eau minérale, petits formats", src: `${S}eau-petits.webp`, w: 200, h: 643, family: "eau", x: 39.5, size: 50, foot: 3, z: 5 },
  { name: "La Gazeuse 750 ml", src: `${P}gazeuse-750ml.webp`, w: 232, h: 917, family: "gazeuse", x: 84, size: 70, foot: 6, z: 4 },
];

const families: { id: Family; label: string; detail: string; href: string; x: number }[] = [
  { id: "jus", label: "Le Jus", detail: "8 saveurs, 1 L et 200 ml", href: "/le-jus", x: 18 },
  { id: "eau", label: "Eau minérale", detail: "5 formats, de 300 ml à 10 L", href: "/eau-minerale", x: 53 },
  { id: "gazeuse", label: "La Gazeuse", detail: "750 ml", href: "/eau-gazeuse", x: 84 },
];

/** Bulles de la gazeuse : positions fixes (aucun hasard au rendu). */
const bubbles = Array.from({ length: 14 }, (_, i) => ({
  left: 80 + ((i * 37) % 9),
  size: 6 + ((i * 13) % 10),
  delay: (i * 0.53) % 4,
  dur: 3.4 + ((i * 7) % 5) * 0.4,
}));

/**
 * En-tête « Nos produits » : toute la gamme réunie sur une même scène, à l'échelle.
 * Les produits montent sur scène un à un ; survoler une famille la met en avant,
 * le pointeur et le défilement donnent de la profondeur. Sur mobile, la scène se parcourt du doigt.
 */
export function ProductsHero() {
  const root = useRef<HTMLElement>(null);
  const [focus, setFocus] = useState<Family | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // Sur mobile, la scène s'ouvre centrée sur l'eau minérale ; le reste se découvre du doigt.
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth * 0.53 - el.clientWidth / 2;
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const order = (f: Family) => (f === "eau" ? 0 : f === "jus" ? 0.35 : 0.7);
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".ph-line", { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0)
          .from(".ph-intro", { y: 20, opacity: 0, duration: 1 }, 0.35)
          .from(".ph-floor", { scaleX: 0, opacity: 0, duration: 1.6, ease: "power3.out" }, 0.2);
        gsap.utils.toArray<HTMLElement>(".ph-item").forEach((el) => {
          const f = el.dataset.family as Family;
          const x = Number(el.dataset.x);
          const spread = f === "jus" ? Math.abs(x - 17.4) * 0.025 : f === "eau" ? Math.abs(x - 55) * 0.02 : 0;
          tl.from(el, { yPercent: 70, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, 0.45 + order(f) + spread);
        });
        tl.from(".ph-family", { y: 16, opacity: 0, duration: 0.9, stagger: 0.1 }, 1.4);

        // Le défilement écarte les familles, comme un rideau qui s'ouvre sur la suite de la page.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".ph-group-jus", { xPercent: -7, ease: "none", scrollTrigger: st });
        gsap.to(".ph-group-gazeuse", { xPercent: 7, ease: "none", scrollTrigger: st });
        gsap.to(".ph-group-eau", { yPercent: -5, scale: 1.04, transformOrigin: "55% 100%", ease: "none", scrollTrigger: st });
        gsap.to(".ph-title", { yPercent: -30, opacity: 0.2, ease: "none", scrollTrigger: st });
      });

      // Profondeur au pointeur (souris uniquement).
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const movers = gsap.utils.toArray<HTMLElement>(".ph-depth").map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.depth * 26);
            m.y(ny * m.depth * 10);
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  const group = (f: Family) => items.filter((i) => i.family === f);

  return (
    <header ref={root} className="relative overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_78%,rgba(98,168,71,0.34),transparent_70%),radial-gradient(40%_40%_at_84%_70%,rgba(158,209,182,0.18),transparent_70%)]" />

      <div className="shell relative pt-[calc(var(--header-h)+24px)]">
        <Breadcrumbs dark items={[{ label: "Nos produits" }]} />
        <div className="ph-title mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
          <h1 className="t-display text-[clamp(2.7rem,5.6vw,5.4rem)]">
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="ph-line block">Toute la gamme,</span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="ph-line block text-soleil">sur une scène.</span>
            </span>
          </h1>
          <p className="ph-intro t-lead max-w-[40ch] text-[1.08rem] text-ecume/85 lg:justify-self-end lg:pb-2">
            Eau minérale, La Gazeuse et Casamançaise Le Jus : les produits de la Casamançaise, nés en Casamance. Choisissez une famille pour la découvrir.
          </p>
        </div>
      </div>

      {/* Scène : se parcourt du doigt sur mobile */}
      <div ref={scroller} className="relative mt-[clamp(8px,2vh,28px)] overflow-x-auto overflow-y-hidden pb-6 [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        <div className="shell min-w-[1000px] lg:min-w-0">
          <div
            className="relative mx-auto aspect-[2.5] w-full lg:w-[min(100%,calc((100svh-330px)*2.5))] lg:min-w-[860px]"
            onMouseLeave={() => setFocus(null)}
            role="img"
            aria-label="La gamme réunie : sept briques Casamançaise Le Jus d'un litre et sept mini-briques, les bouteilles d'eau minérale de 300 ml à 10 litres et La Gazeuse 750 ml."
          >
            <div aria-hidden className="ph-floor absolute inset-x-[2%] bottom-[2%] h-[16%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,198,0,0.22),rgba(98,168,71,0.16)_55%,transparent)]" />
            <div aria-hidden className="absolute inset-x-[4%] bottom-[9%] h-px bg-gradient-to-r from-transparent via-ecume/25 to-transparent" />

            {bubbles.map((b, i) => (
              <span
                key={i}
                aria-hidden
                className="ph-bubble absolute bottom-[20%] rounded-full border border-bulle/60 bg-bulle/10"
                style={{ left: `${b.left}%`, width: b.size, height: b.size, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }}
              />
            ))}

            {families.map((f) => (
              <div
                key={f.id}
                data-depth={f.id === "eau" ? 0.6 : f.id === "jus" ? 1 : 1.2}
                className={`ph-depth ph-group-${f.id} absolute inset-0 transition-opacity duration-500 ${focus && focus !== f.id ? "opacity-35" : "opacity-100"}`}
                aria-hidden
              >
                {group(f.id).map((it) => (
                  <Link
                    key={it.src}
                    href={f.href}
                    tabIndex={-1}
                    onMouseEnter={() => setFocus(f.id)}
                    className="ph-item absolute block -translate-x-1/2"
                    data-family={f.id}
                    data-x={it.x}
                    style={{ left: `${it.x}%`, bottom: `${it.foot}%`, height: `${it.size}%`, zIndex: it.z }}
                  >
                    <span className={`ph-float block h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${focus === f.id ? "-translate-y-[4%]" : ""}`} style={{ animationDelay: `${(it.x % 7) * -0.4}s` }}>
                      <Image
                        src={it.src}
                        alt=""
                        width={it.w}
                        height={it.h}
                        sizes="(min-width: 1024px) 12vw, 160px"
                        priority={it.family === "eau"}
                        className="h-full w-auto max-w-none drop-shadow-[0_24px_22px_rgba(0,0,0,0.45)]"
                        style={{ rotate: `${it.rot ?? 0}deg` }}
                      />
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {/* Familles */}
          <ul className="relative mx-auto mt-1 h-[78px] w-full lg:w-[min(100%,calc((100svh-330px)*2.5))] lg:min-w-[860px]">
            {families.map((f) => (
              <li key={f.id} className="ph-family absolute top-0 -translate-x-1/2" style={{ left: `${f.x}%` }}>
                <Link
                  href={f.href}
                  onMouseEnter={() => setFocus(f.id)}
                  onFocus={() => setFocus(f.id)}
                  onBlur={() => setFocus(null)}
                  className={`group flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-5 pr-2 transition-colors ${focus === f.id ? "bg-soleil text-foret" : "bg-ecume/10 text-ecume hover:bg-ecume/15"}`}
                >
                  <span>
                    <span className="block font-bold leading-tight">{f.label}</span>
                    <span className="block text-[0.85rem] leading-tight opacity-80">{f.detail}</span>
                  </span>
                  <span className={`grid size-9 place-items-center rounded-full transition-colors ${focus === f.id ? "bg-foret text-soleil" : "bg-ecume/15"}`}>
                    <ArrowRight aria-hidden size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="shell pb-8 text-[0.85rem] text-ecume/55 lg:hidden">Faites glisser la scène pour voir toute la gamme.</p>
    </header>
  );
}
