"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { milestones } from "@/data/company";

const W = 1200;
const H = 200;
/** Le bolong : une courbe douce, calculée (aucun hasard au rendu). */
const riverY = (x: number) =>
  H / 2 +
  Math.sin((x / W) * Math.PI * 2.4 + 0.6) * 42 +
  Math.sin((x / W) * Math.PI * 5.1) * 9;
const riverD = Array.from({ length: 121 }, (_, i) => {
  const x = (i / 120) * W;
  return `${i ? "L" : "M"}${x.toFixed(1)} ${riverY(x).toFixed(1)}`;
}).join(" ");
const stops = milestones.map((m, i) => {
  const x = W * (0.1 + (i * 0.8) / (milestones.length - 1));
  return { ...m, x, y: riverY(x), up: i % 2 === 0 };
});

/**
 * En-tête « Notre histoire » : un bolong se trace d'un bord à l'autre de l'écran,
 * et les grandes dates de l'entreprise s'allument sur son cours.
 */
export function HistoireHero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(
            ".hh-photo",
            { scale: 1.12, opacity: 0, duration: 2.2, ease: "power2.out" },
            0,
          )
          .from(
            ".hh-title",
            { yPercent: 110, duration: 1.4, stagger: 0.1 },
            0.1,
          )
          .from(".hh-intro", { y: 20, opacity: 0, duration: 1 }, 0.5)
          .fromTo(
            ".hh-river",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut" },
            0.5,
          )
          .from(
            ".hh-stop",
            {
              scale: 0,
              opacity: 0,
              duration: 0.9,
              stagger: 0.45,
              transformOrigin: "center",
              ease: "back.out(2)",
            },
            0.9,
          )
          .from(
            ".hh-label",
            {
              y: (i) => (i % 2 ? -14 : 14),
              opacity: 0,
              duration: 0.9,
              stagger: 0.45,
            },
            1.05,
          );
      });
    },
    { scope: root },
  );

  return (
    <header
      ref={root}
      className="relative overflow-hidden bg-foret-900 text-ecume"
      data-nav-theme="dark"
    >
      <div className="hh-photo absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <Image
          src="/assets/images/casamance/ponton.webp"
          alt="Cinq jeunes assis au bout d'un ponton, face au bolong"
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover opacity-45 lg:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foret-900 via-foret-900/60 to-foret-900/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-foret-900 via-transparent to-foret-900/40" />
      </div>

      <div className="shell relative flex min-h-[min(94svh,940px)] flex-col pb-10 pt-[calc(var(--header-h)+28px)]">
        <Breadcrumbs
          dark
          items={[
            { label: "Le groupe", href: "/groupe" },
            { label: "Notre histoire" },
          ]}
        />
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
          <h1 className="t-display text-[clamp(3.2rem,8vw,7.6rem)] leading-[0.84]">
            <span className="sr-only">Notre histoire : </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hh-title block">Une histoire</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hh-title block text-soleil">qui coule</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hh-title block">de source.</span>
            </span>
          </h1>
          <p className="hh-intro max-w-[46ch] pb-3 text-[clamp(1.05rem,1.4vw,1.25rem)] text-ecume/85">
            Depuis 2016, une eau minérale née en Casamance, puis des bulles et
            des jus. Les grandes étapes, telles que publiées par
            l&apos;entreprise.
          </p>
        </div>

        <div className="relative mb-6 mt-auto pt-14">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full overflow-visible"
            aria-hidden
          >
            <path
              d={riverD}
              fill="none"
              stroke="rgba(158,209,182,0.18)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              className="hh-river"
              d={riverD}
              pathLength={1}
              strokeDasharray="1"
              fill="none"
              stroke="#9ed1b6"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="hh-flow"
              d={riverD}
              fill="none"
              stroke="#f3f8f5"
              strokeWidth="2"
              strokeDasharray="2 22"
              strokeLinecap="round"
              opacity="0.55"
            />
            {stops.map((s) => (
              <g key={s.date} className="hh-stop">
                <circle cx={s.x} cy={s.y} r="20" fill="rgba(255,198,0,0.18)" />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="9"
                  fill="#FFC600"
                  stroke="#021a0b"
                  strokeWidth="3"
                />
              </g>
            ))}
          </svg>
          <ol className="absolute inset-0">
            {stops.map((s) => (
              <li
                key={s.date}
                className={`hh-label absolute w-[min(220px,24vw)] -translate-x-1/2 text-center ${s.up ? "-translate-y-[calc(100%+22px)]" : "translate-y-[22px]"}`}
                style={{
                  left: `${(s.x / W) * 100}%`,
                  top: `${(s.y / H) * 100}%`,
                }}
              >
                <a href="#frise" className="group block">
                  <span className="t-display block text-[clamp(1.3rem,2.6vw,2.4rem)] leading-none text-soleil">
                    <span className="sm:hidden">{s.date.split(" ").pop()}</span>
                    <span className="hidden sm:inline">{s.date}</span>
                  </span>
                  <span className="mt-1 hidden text-[0.9rem] leading-snug text-ecume/80 group-hover:text-ecume sm:block">
                    {s.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </header>
  );
}
