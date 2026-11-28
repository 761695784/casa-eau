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
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".a07-band", start: "top bottom", end: "bottom top", scrub: 0.5 } })
          .fromTo(".a07-row-a", { xPercent: 0 }, { xPercent: -28 }, 0)
          .fromTo(".a07-row-b", { xPercent: -30 }, { xPercent: 0 }, 0)
          .fromTo(".a07-band-bg", { yPercent: -6 }, { yPercent: 6 }, 0);
        gsap.from(".a07-sticker", {
          scale: 0.4,
          rotate: -20,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: ".a07-band", start: "top 45%" },
        });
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
    <section ref={root} className="relative bg-ecume pt-[clamp(90px,14vh,170px)]" data-nav-theme="light" aria-labelledby="a07-title">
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

      {/* Signature de campagne « Dooleel sunu baykat yi » : bandeau plein écran, typographie cinétique */}
      <div className="a07-band relative mt-[clamp(110px,16vh,180px)] flex h-[clamp(560px,92svh,900px)] flex-col justify-center overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
        <div className="a07-band-bg absolute inset-[-8%_0]">
          <Image
            src="/assets/images/casamance/champs.webp"
            alt="Des cultivateurs, outils sur l'épaule, dans un champ sous un rônier"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0.55)_0%,rgba(3,36,15,0.35)_40%,rgba(3,36,15,0.9)_100%)]" />

        <div aria-hidden className="relative">
          <p className="a07-row-a t-display whitespace-nowrap text-[clamp(4.2rem,13vw,13rem)] leading-[0.9]">
            Dooleel sunu baykat yi · Dooleel sunu baykat yi
          </p>
          <p className="a07-row-b t-display whitespace-nowrap text-[clamp(3rem,9vw,9rem)] leading-[0.95] text-transparent [-webkit-text-stroke:2px_var(--color-soleil)]">
            Renforcer nos cultivateurs · Renforcer nos cultivateurs ·
          </p>
        </div>

        <div className="shell relative mt-[clamp(28px,6vh,64px)] flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[40ch]">
            <h3 className="sr-only">Dooleel sunu baykat yi : renforcer nos cultivateurs</h3>
            <p className="t-lead text-[clamp(1.1rem,1.5vw,1.35rem)] text-ecume/95">
              Des partenariats avec les producteurs pour des récoltes stables et une rémunération juste. Le jus au goût du terroir commence avec celles et ceux qui le cultivent.
            </p>
            <p className="t-small mt-3 text-ecume/80">Signature de la campagne Casamançaise Le Jus.</p>
          </div>
          <div className="a07-sticker relative">
            <Image src="/assets/sprites/deco-a.webp" alt="" width={230} height={248} className="absolute -right-10 -top-14 h-auto w-20 rotate-12" />
            <span className="t-display block -rotate-[4deg] bg-soleil px-6 py-3 text-[clamp(2rem,3.6vw,3.4rem)] leading-none text-foret shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
              Tey mu neex
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
