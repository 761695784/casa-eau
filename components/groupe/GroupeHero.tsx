"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { sodecaFacts } from "@/data/company";

/** Valeur chiffrée animable (« 400+ » → 400 et « + »). */
function parseFact(v: string) {
  const m = v.match(/^(\d+)(.*)$/);
  return m ? { n: Number(m[1]), suffix: m[2] } : { n: 0, suffix: v };
}

/**
 * En-tête du Groupe : le nom SODECA en lettres géantes découpées dans un paysage de Casamance,
 * deux vraies photos de l'entreprise en cartes flottantes, et les trois chiffres publiés qui se comptent.
 */
export function GroupeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(".gh-word", { clipPath: "inset(100% 0% 0% 0%)", yPercent: 12 }, { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, duration: 1.5 }, 0)
          .fromTo(".gh-word", { backgroundPosition: "50% 85%" }, { backgroundPosition: "50% 40%", duration: 3.2, ease: "power2.out" }, 0)
          .from(".gh-card", { y: 80, opacity: 0, rotate: (i) => (i ? 10 : -10), duration: 1.4, stagger: 0.12 }, 0.35)
          .from(".gh-rest", { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6);

        gsap.utils.toArray<HTMLElement>(".gh-count").forEach((el) => {
          const target = Number(el.dataset.n);
          const obj = { v: target > 1000 ? target - 10 : 0 };
          gsap.to(obj, {
            v: target,
            duration: 2,
            delay: 0.8,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });

        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } })
          .to(".gh-word", { yPercent: -18, backgroundPosition: "50% 0%" }, 0)
          .to(".gh-card-0", { yPercent: -40, rotate: -12 }, 0)
          .to(".gh-card-1", { yPercent: -70, rotate: 12 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} className="relative flex min-h-svh flex-col overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_45%,rgba(98,168,71,0.22),rgba(3,36,15,0)_70%)]" />

      <div className="shell relative z-10 pt-[calc(var(--header-h)+clamp(20px,4vh,48px))]">
        <div className="gh-rest">
          <Breadcrumbs dark items={[{ label: "Le groupe" }]} />
        </div>
      </div>

      {/* Mot géant : le paysage de Casamance vu à travers les lettres */}
      <div aria-hidden className="relative z-0 mt-[clamp(8px,3vh,32px)] flex justify-center">
        <p
          className="gh-word t-display select-none bg-cover pb-[0.06em] bg-clip-text text-[clamp(6.5rem,31vw,34rem)] leading-[0.78] tracking-[-0.03em] text-transparent [-webkit-background-clip:text]"
          style={{ backgroundImage: "url(/assets/images/casamance/palmier-jaune.webp)", backgroundPosition: "50% 40%" }}
        >
          SODECA
        </p>
        <div className="gh-card gh-card-0 absolute left-[4%] top-[48%] w-[clamp(120px,17vw,260px)] -rotate-6 overflow-hidden rounded-[18px_28px_20px_24px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] max-md:hidden">
          <Image src="/assets/images/sodeca/usine.webp" alt="" width={547} height={365} sizes="260px" className="h-auto w-full" />
        </div>
        <div className="gh-card gh-card-1 absolute right-[5%] top-[-6%] w-[clamp(110px,13vw,200px)] rotate-6 overflow-hidden rounded-[28px_18px_24px_20px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] max-md:hidden">
          <Image src="/assets/images/sodeca/engagement-humain.webp" alt="" width={490} height={691} sizes="200px" className="h-auto w-full" />
        </div>
      </div>

      <div className="shell relative z-10 mt-auto grid gap-10 pb-[clamp(40px,7vh,80px)] pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="gh-rest">
          <h1 className="t-display text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[0.92]">
            Le groupe SODECA,
            <span className="block text-bulle">une aventure humaine et industrielle.</span>
          </h1>
          <p className="t-lead mt-5 max-w-[46ch] text-[1.1rem] text-ecume/85">
            La Société d&apos;Embouteillage Casamançaise produit l&apos;eau Casamançaise depuis 2016, depuis son siège de Boucotte-Village, commune de Diembéring.
          </p>
        </div>
        <dl className="gh-rest grid grid-cols-3 gap-6 border-t border-ecume/20 pt-6 lg:min-w-[520px]">
          {sodecaFacts.map((f) => {
            const { n, suffix } = parseFact(f.value);
            return (
              <div key={f.value}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="t-display block text-[clamp(2.4rem,4.6vw,4.4rem)] leading-none text-soleil">
                    <span className="gh-count" data-n={n}>{n}</span>
                    {suffix}
                  </span>
                  <span aria-hidden className="mt-2 block max-w-[18ch] text-[0.92rem] text-ecume/80">{f.label}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </header>
  );
}
