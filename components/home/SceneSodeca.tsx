"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { milestones, sodecaFacts } from "@/data/company";

/**
 * A08 — Une aventure humaine et industrielle.
 * Uniquement des chiffres confirmés par le site officiel (voir docs/source-audit.md).
 */
export function SceneSodeca() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".a08-fact", {
          yPercent: 100,
          duration: 1.2,
          stagger: 0.12,
          scrollTrigger: { trigger: ".a08-facts", start: "top 80%" },
        });
        gsap.fromTo(
          ".a08-line",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".a08-timeline", start: "top 85%", end: "bottom 60%", scrub: 0.6 } },
        );
        gsap.fromTo(
          ".a08-photo",
          { yPercent: 10 },
          { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-foret py-[clamp(90px,14vh,170px)] text-ecume" data-nav-theme="dark" aria-labelledby="a08-title">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <div>
          <Image src="/assets/branding/sodeca-mise-en-bouteille.webp" alt="Mise en bouteille par la SODECA" width={290} height={67} className="h-11 w-auto" />
          <h2 id="a08-title" className="t-display fs-1 mt-8 max-w-[13ch]">Une aventure humaine et industrielle</h2>
          <p className="t-lead fs-lead mt-8 max-w-[40ch] text-ecume/85">
            La SODECA, Société d&apos;Embouteillage Casamançaise, a choisi d&apos;installer son siège à Boucotte-Village plutôt qu&apos;à Dakar :
            une entreprise d&apos;envergure nationale qui reste au plus près de la Casamance et de ses habitants.
          </p>

          <dl className="a08-facts mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {sodecaFacts.map((f) => (
              <div key={f.value} className="border-t border-ecume/20 pt-5">
                <dt className="overflow-hidden">
                  <span className="a08-fact t-display block text-[clamp(3.4rem,6vw,5.4rem)] text-soleil">{f.value}</span>
                </dt>
                <dd className="mt-3 max-w-[24ch] text-[1rem] text-ecume/85">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden min-h-[520px] lg:block">
          <div className="a08-photo absolute right-0 top-0 w-[78%]">
            <Image
              src="/assets/images/sodeca/engagement-humain.webp"
              alt="Un technicien de la SODECA en casque et gilet de sécurité"
              width={490}
              height={691}
              sizes="340px"
              className="h-auto w-full"
            />
          </div>
          <figure className="absolute bottom-[-6%] left-0 w-[64%] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <Image src="/assets/images/sodeca/usine.webp" alt="Opératrices sur la ligne d'embouteillage de l'usine SODECA" width={547} height={365} sizes="280px" className="h-auto w-full" />
          </figure>
        </div>
      </div>

      <div className="a08-timeline shell mt-[clamp(80px,12vh,140px)]">
        <h3 className="t-title text-[1.6rem]">Quelques jalons</h3>
        <div className="relative mt-8">
          <span aria-hidden className="a08-line absolute left-0 right-0 top-[7px] hidden h-[2px] origin-left bg-soleil md:block" />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
            {milestones.map((m) => (
              <li key={m.title} className="relative md:pt-10">
                <span aria-hidden className="absolute left-0 top-0 hidden h-4 w-4 rounded-full border-[3px] border-soleil bg-foret md:block" />
                <p className="t-title text-[1.25rem] text-soleil">{m.date}</p>
                <p className="mt-2 font-semibold">{m.title}</p>
                <p className="mt-2 max-w-[30ch] text-[0.98rem] text-ecume/75">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <Link href="/groupe" className="btn btn-sun mt-14">Découvrir le groupe SODECA</Link>
      </div>
    </section>
  );
}
