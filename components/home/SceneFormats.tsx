"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { waterFormats } from "@/data/products";
import { GoldStroke } from "@/components/immersive/GoldStroke";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Jauge du plus grand au plus petit, comme une éprouvette graduée. */
const gauge = [...waterFormats].reverse();
const DEFAULT = "1-5-l";

/**
 * A03 — Une bouteille pour chaque occasion (signature officielle de la marque).
 * Sélecteur en forme de jauge graduée : chaque format rejoue son film officiel,
 * le niveau d'eau monte jusqu'à la graduation choisie.
 */
export function SceneFormats({ inUniverse = false }: { inUniverse?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});
  const [active, setActive] = useState(DEFAULT);
  const [previous, setPrevious] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const reduced = useReducedMotion();

  const current = waterFormats.find((f) => f.slug === active)!;
  const activeIndex = gauge.findIndex((f) => f.slug === active);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        once: true,
        onEnter: () => setStarted(true),
      });
    },
    { scope: root },
  );

  // Lecture du film du format actif ; les autres restent en pause.
  useEffect(() => {
    if (!started || reduced) return;
    Object.entries(videos.current).forEach(([slug, v]) => {
      if (!v) return;
      if (slug === active) {
        if (v.preload !== "auto") v.preload = "auto";
        v.currentTime = 0;
        v.play().catch(() => undefined);
      } else {
        v.pause();
      }
    });
  }, [active, started, reduced]);

  const select = (slug: string) => {
    if (slug === active) return;
    const el = root.current?.querySelector<HTMLElement>(`[data-format="${slug}"]`);
    if (el && !reduced) {
      setPrevious(active);
      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut", onComplete: () => setPrevious(null) },
      );
      gsap.fromTo(".a03-capacity", { yPercent: 105 }, { yPercent: 0, duration: 0.8, ease: "expo.out" });
      gsap.fromTo(".a03-tagline", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.15 });
    }
    setActive(slug);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = gauge[(activeIndex + dir + gauge.length) % gauge.length];
    select(next.slug);
    root.current?.querySelector<HTMLButtonElement>(`#tab-${next.slug}`)?.focus();
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-ecume py-[clamp(80px,12vh,140px)]" data-nav-theme="light" aria-labelledby="a03-title">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h2 id="a03-title" className="t-display fs-1 max-w-[12ch]">Une bouteille pour chaque occasion</h2>
          <p className="t-lead fs-lead max-w-[38ch] text-foret/80 lg:justify-self-end">
            Du format de poche au bidon familial, la même eau puisée à Boucotte Diembéring. Choisissez une graduation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[150px_minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12">
          {/* Jauge */}
          <div
            role="tablist"
            aria-label="Formats d'eau minérale"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="relative flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:pb-0"
          >
            <span aria-hidden className="absolute bottom-0 left-[9px] top-0 hidden w-[3px] rounded-full bg-foret/12 lg:block" />
            <span
              aria-hidden
              className="absolute bottom-0 left-[9px] hidden w-[3px] origin-bottom rounded-full bg-casa transition-[height] duration-700 ease-[var(--ease-expo)] lg:block"
              style={{ height: `${((gauge.length - activeIndex - 0.5) / gauge.length) * 100}%` }}
            />
            {gauge.map((f) => {
              const selected = f.slug === active;
              return (
                <button
                  key={f.slug}
                  id={`tab-${f.slug}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="a03-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(f.slug)}
                  className={`group relative flex min-h-12 shrink-0 items-center gap-4 rounded-full px-4 text-left transition-colors lg:w-full lg:rounded-none lg:px-0 lg:py-3 ${
                    selected ? "bg-casa text-ecume lg:bg-transparent lg:text-foret" : "bg-foret/6 text-foret/80 lg:bg-transparent lg:text-foret/70"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`hidden h-[3px] rounded-full transition-[width,background-color] duration-500 lg:block ${selected ? "w-[22px] bg-casa" : "w-3 bg-foret/25"}`}
                  />
                  <span className={`t-title text-[1.15rem] lg:text-[1.6rem] ${selected ? "" : "lg:group-hover:text-foret"}`}>{f.capacity}</span>
                </button>
              );
            })}
          </div>

          {/* Scène vidéo */}
          <div className="relative">
            <GoldStroke className="absolute -left-[14%] -top-[12%] z-0 hidden w-[128%] lg:block" />
            <div
              id="a03-panel"
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              className="relative z-10 mx-auto aspect-square w-full max-w-[640px] overflow-hidden rounded-[28px_44px_30px_40px] bg-[#010a05] shadow-[0_40px_80px_-50px_rgba(5,57,29,0.8)]"
            >
              {waterFormats.map((f) => (
                <div
                  key={f.slug}
                  data-format={f.slug}
                  className="absolute inset-0"
                  style={{
                    zIndex: f.slug === active ? 2 : 1,
                    visibility: f.slug === active || f.slug === previous ? "visible" : "hidden",
                  }}
                >
                  {!f.video ? (
                    // Formats sans film officiel juste : photo de la marque, lent zoom quand le format est choisi.
                    <Image
                      src={f.image!}
                      alt={`${f.name} — ${f.tagline}, photo de la marque`}
                      fill
                      sizes="(min-width: 1024px) 640px, 92vw"
                      className={`object-cover transition-transform ease-out ${f.slug === active && !reduced ? "scale-110 duration-[9000ms]" : "scale-100 duration-700"}`}
                    />
                  ) : reduced ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.poster} alt={`${f.name} — ${f.tagline}`} className="h-full w-full object-cover" />
                  ) : (
                    <video
                      ref={(el) => {
                        videos.current[f.slug] = el;
                      }}
                      src={f.video}
                      poster={f.poster}
                      muted
                      playsInline
                      preload="none"
                      aria-label={`Film officiel du format ${f.capacity}, « ${f.tagline} »`}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Informations */}
          <div className="lg:pl-4">
            <p className="overflow-hidden" aria-live="polite">
              <span className="a03-capacity t-display block text-[clamp(4.5rem,11vw,10rem)] text-casa">{current.capacity}</span>
            </p>
            <p className="a03-tagline t-title mt-2 text-[clamp(1.6rem,2.6vw,2.3rem)]">{current.tagline}</p>
            <p className="t-small mt-4 max-w-[34ch] text-foret/70">Eau minérale naturelle, puisée et mise en bouteille en Casamance.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/eau-minerale/${current.slug}`} className="btn btn-primary">
                Voir le format {current.capacity}
              </Link>
              {!inUniverse && (
                <Link href="/eau-minerale" className="link-stroke px-1">
                  L&apos;univers Eau minérale
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
