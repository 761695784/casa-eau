"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations/gsap";
import { lockScroll } from "@/lib/animations/lenis-store";

const KEY = "casa-intro-vu";
const BOTTLE = "/assets/products/eau-1-5l.webp";

/**
 * Ouverture du site : la silhouette de la vraie bouteille 1,5 L se remplit d'eau
 * pendant que la scène d'accueil se prépare, puis s'efface vers le bolong.
 * Une seule fois par session ; jamais en mouvement réduit.
 */
export function HeroPreloader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  // Rendu par défaut (y compris côté serveur) ; masqué avant peinture par `html[data-intro="vu"]`.
  const [show, setShow] = useState(true);
  const progress = useRef({ v: 0 });
  const readyRef = useRef(ready);
  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "vu") onDone();
    // onDone est stable côté parent (useCallback) ; on ne relance pas l'ouverture.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!show || !root.current || document.documentElement.dataset.intro === "vu") return;
    const el = root.current;
    const fill = el.querySelector<HTMLElement>(".pl-fill");
    const count = el.querySelector<HTMLElement>(".pl-count");
    lockScroll(true);
    const render = () => {
      const v = progress.current.v;
      if (fill) fill.style.transform = `translateY(${(1 - v / 100) * 100}%)`;
      if (count) count.textContent = String(Math.round(v)).padStart(2, "0");
    };
    // Monte vite à 86, puis attend la scène (ou 2,6 s au plus).
    const start = performance.now();
    const t1 = gsap.to(progress.current, { v: 86, duration: 1.5, ease: "power2.out", onUpdate: render });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
          document.documentElement.dataset.intro = "vu";
          lockScroll(false);
          setShow(false);
        },
      });
      tl.to(progress.current, { v: 100, duration: 0.45, ease: "power1.inOut", onUpdate: render })
        .to(".pl-meta", { opacity: 0, y: 12, duration: 0.4, ease: "power2.in" }, ">-0.05")
        .to(".pl-bottle", { scale: 9, opacity: 0, duration: 1.1, ease: "expo.in" }, "<")
        .call(onDone, [], "-=0.55")
        .to(el, { opacity: 0, duration: 0.6, ease: "power1.out" }, "-=0.5");
    };
    const poll = window.setInterval(() => {
      const waited = performance.now() - start;
      if ((readyRef.current && waited > 1500) || waited > 2600) {
        window.clearInterval(poll);
        finish();
      }
    }, 80);
    return () => {
      window.clearInterval(poll);
      t1.kill();
      lockScroll(false);
    };
  }, [show, onDone]);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="hero-preloader fixed inset-0 z-[90] flex flex-col items-center justify-center bg-foret-900 text-ecume"
      role="status"
      aria-label="Chargement de la page d'accueil"
    >
      <div className="pl-bottle relative h-[min(46svh,380px)] w-[calc(min(46svh,380px)*0.34)]">
        {/* Silhouette réelle de la bouteille : contour en filigrane + remplissage d'eau masqué par la photo. */}
        <div
          className="absolute inset-0 bg-ecume/10"
          style={{ maskImage: `url(${BOTTLE})`, WebkitMaskImage: `url(${BOTTLE})`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ maskImage: `url(${BOTTLE})`, WebkitMaskImage: `url(${BOTTLE})`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
        >
          <div className="pl-fill absolute inset-x-0 bottom-0 h-full will-change-transform" style={{ transform: "translateY(100%)" }}>
            <svg className="pl-wave absolute -top-[14px] left-0 h-[16px] w-[200%]" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden>
              <path d="M0 8 Q12.5 0 25 8 T50 8 T75 8 T100 8 T125 8 T150 8 T175 8 T200 8 V16 H0Z" fill="#9ed1b6" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-b from-bulle to-casa" />
          </div>
        </div>
      </div>
      <div className="pl-meta mt-8 flex flex-col items-center gap-2 text-center">
        <span className="pl-count font-semibold text-[clamp(2.4rem,5vw,3.6rem)] leading-none tabular-nums">00</span>
        <span className="text-sm text-ecume/70">Puisée au cœur de la Casamance</span>
      </div>
    </div>
  );
}
