"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

interface Item {
  date: string;
  title: string;
  text: string;
  sourceUrl: string;
}

/** Frise verticale : la ligne se trace au scroll, chaque date s'allume à son passage. */
export function Timeline({ items }: { items: readonly Item[] }) {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".tl-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.2, x: 24 },
            { opacity: 1, x: 0, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 72%", toggleActions: "play none none reverse" } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative grid gap-[clamp(48px,9vh,96px)] pl-10 sm:pl-16">
      <span aria-hidden className="absolute bottom-0 left-[11px] top-2 w-[3px] rounded-full bg-ecume/15 sm:left-[19px]" />
      <span aria-hidden className="tl-line absolute bottom-0 left-[11px] top-2 w-[3px] origin-top rounded-full bg-soleil sm:left-[19px]" />
      {items.map((m) => (
        <li key={m.date} className="tl-item relative">
          <span aria-hidden className="absolute -left-10 top-3 h-[25px] w-[25px] rounded-full border-[3px] border-soleil bg-foret sm:-left-16 sm:h-[41px] sm:w-[41px] sm:top-1" />
          <p className="t-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.9] text-soleil">{m.date}</p>
          <h2 className="t-title mt-3 text-[clamp(1.5rem,2.4vw,2.2rem)]">{m.title}</h2>
          <p className="mt-2 max-w-[52ch] text-[1.08rem] text-ecume/85">{m.text}</p>
          <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[0.92rem] text-ecume/75 underline underline-offset-4 hover:text-ecume">
            Source : casamancaise.com
          </a>
        </li>
      ))}
    </ol>
  );
}
