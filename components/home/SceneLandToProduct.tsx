"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { juiceRangeFacts } from "@/data/products";

/**
 * A07 — De la terre au produit.
 * Extrait du film publicitaire Le Jus (vergers, récolte) + portrait du cultivateur de la campagne.
 * Uniquement des images réelles de la marque.
 */
export function SceneLandToProduct() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".a07-window",
          { clipPath: "inset(18% 10% 18% 10% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: ".a07-window", start: "top 90%", end: "top 30%", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          ".a07-portrait",
          { yPercent: 18 },
          { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ecume py-[clamp(90px,14vh,170px)]" data-nav-theme="light" aria-labelledby="a07-title">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <div className="relative">
          <div className="a07-window relative aspect-[852/480] w-full overflow-hidden rounded-[28px] bg-foret">
            <AutoVideo
              src="/assets/videos/jus-vergers.mp4"
              poster="/assets/videos/jus-vergers-poster.webp"
              alt="Extrait du film Casamançaise Le Jus : cueillette dans les vergers"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <div className="a07-portrait absolute -bottom-[16%] right-[-4%] w-[34%] max-w-[260px] drop-shadow-[0_24px_40px_rgba(5,57,29,0.3)] sm:right-[-6%]">
            <Image
              src="/assets/images/sodeca/cultivateur.webp"
              alt="Portrait d'un cultivateur casamançais, chapeau de paille et outil sur l'épaule"
              width={490}
              height={691}
              sizes="260px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="lg:pl-6">
          <h2 id="a07-title" className="t-display fs-1 max-w-[10ch]">De la terre au produit</h2>
          <p className="t-lead fs-lead mt-6 max-w-[34ch] text-foret/85">
            Le jus au goût du terroir commence dans les vergers, auprès de celles et ceux qui cultivent les fruits.
          </p>
          <ul className="mt-10 grid gap-5">
            {juiceRangeFacts.map((fact) => (
              <li key={fact} className="grid grid-cols-[28px_1fr] gap-3 text-[1.05rem]">
                <svg aria-hidden viewBox="0 0 28 28" className="mt-0.5 h-7 w-7 text-feuille">
                  <path d="M5 21C5 11 11 5 23 5c0 12-6 18-16 18" fill="currentColor" />
                  <path d="M6 22 15 13" stroke="var(--color-ecume)" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
          <Link href="/groupe/notre-savoir-faire" className="link-stroke mt-10">Notre savoir-faire</Link>
        </div>
      </div>

      <figure className="shell mt-[clamp(100px,14vh,160px)]">
        <Image
          src="/assets/images/campagnes/dooleel-sunu-baykat-yi.webp"
          alt="Campagne Casamançaise Le Jus : « Dooleel sunu baykat yi — Tey mu neex »"
          width={1800}
          height={848}
          sizes="(min-width: 1280px) 1200px, 94vw"
          className="mx-auto h-auto w-full max-w-[1200px]"
        />
        <figcaption className="t-small mx-auto mt-2 max-w-[1200px] text-foret/75">
          « Dooleel sunu baykat yi » : renforcer nos cultivateurs. Visuel de campagne Casamançaise Le Jus.
        </figcaption>
      </figure>
    </section>
  );
}
