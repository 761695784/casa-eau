"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

type Item =
  | { kind: "image"; src: string; alt: string; w: number; h: number; frame: string; caption?: string }
  | { kind: "text"; title: string; text: string };

const items: Item[] = [
  { kind: "image", src: "/assets/images/casamance/chemin-ecole.webp", alt: "Deux écoliers main dans la main sur un chemin de terre rouge bordé de verdure", w: 2000, h: 851, frame: "lg:h-[62svh] lg:self-end" },
  { kind: "text", title: "De la Terre à l'Eau", text: "Notre campagne relie la terre, les femmes et les hommes qui l'habitent, et l'eau qu'elle nous offre." },
  { kind: "image", src: "/assets/images/casamance/palmier-jaune.webp", alt: "Une femme en robe jaune appuyée sur un palmier penché au-dessus du bolong", w: 2000, h: 841, frame: "lg:h-[48svh] lg:self-start lg:mt-[6svh]" },
  { kind: "image", src: "/assets/images/casamance/regard.webp", alt: "Portrait d'une femme drapée de bleu, regard vers l'horizon", w: 1300, h: 676, frame: "lg:h-[40svh] lg:self-end lg:mb-[4svh]" },
  { kind: "text", title: "Un jardin luxuriant", text: "La Casamance, jardin luxuriant du Sénégal. C'est ici, à Boucotte Diembéring, que l'eau est puisée et mise en bouteille." },
  { kind: "image", src: "/assets/images/casamance/champs.webp", alt: "Cultivateurs en pantalon vert, outils sur l'épaule, dans un champ sous un rônier", w: 1300, h: 676, frame: "lg:h-[58svh] lg:self-center" },
  { kind: "image", src: "/assets/images/casamance/fromager.webp", alt: "Une femme en robe rouge assise sur les racines d'un fromager", w: 1300, h: 676, frame: "lg:h-[42svh] lg:self-start lg:mt-[10svh]" },
  { kind: "text", title: "Un retour aux racines", text: "Plus qu'une eau : la promesse d'un retour aux racines africaines." },
  { kind: "image", src: "/assets/images/casamance/case.webp", alt: "Une personne en vert lève les mains vers le ciel devant une case au toit de chaume", w: 1300, h: 676, frame: "lg:h-[56svh] lg:self-end" },
];

/**
 * A06 — Au cœur de la Casamance. Respiration cinématographique :
 * travelling horizontal à travers les images de la campagne « de la Terre à l'Eau ».
 * Mobile et mouvement réduit : défilement vertical classique.
 */
export function SceneCasamance() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>(".a06-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        // Profondeur : chaque image glisse légèrement dans son cadre.
        gsap.utils.toArray<HTMLElement>(".a06-inner").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -8 },
            { xPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, containerAnimation: travel, start: "left right", end: "right left", scrub: true } },
          );
        });
        gsap.from(".a06-heading-line", { yPercent: 110, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 70%" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-foret text-ecume" data-nav-theme="dark" aria-labelledby="a06-title">
      <div className="a06-track flex flex-col gap-16 px-[var(--gutter)] py-24 lg:h-svh lg:w-max lg:flex-row lg:items-stretch lg:gap-[6vw] lg:py-[14svh]">
        <div className="flex shrink-0 flex-col justify-center lg:w-[36vw]">
          <h2 id="a06-title" className="t-display fs-1">
            <span className="block overflow-hidden pb-[0.05em]"><span className="a06-heading-line block">Au cœur</span></span>
            <span className="block overflow-hidden pb-[0.05em]"><span className="a06-heading-line block text-soleil">de la Casamance</span></span>
          </h2>
          <p className="t-lead fs-lead mt-8 max-w-[30ch] text-ecume/85">
            Avant d&apos;être une bouteille, la Casamançaise est un paysage : le fleuve, les bolongs, les rôniers et ceux qui y vivent.
          </p>
        </div>

        {items.map((item, i) =>
          item.kind === "image" ? (
            <figure
              key={i}
              className={`relative w-full shrink-0 overflow-hidden rounded-[18px] lg:w-auto ${item.frame}`}
              style={{ aspectRatio: `${item.w} / ${item.h}` }}
            >
              <div className="a06-inner absolute inset-y-0 -left-[10%] -right-[10%]">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              </div>
            </figure>
          ) : (
            <div key={i} className="flex shrink-0 flex-col justify-center lg:w-[24vw]">
              <h3 className="t-title text-[clamp(1.8rem,2.6vw,2.6rem)] text-soleil">{item.title}</h3>
              <p className="t-lead mt-4 max-w-[28ch] text-[1.15rem] text-ecume/85">{item.text}</p>
            </div>
          ),
        )}
      </div>
      <p className="shell t-small -mt-12 pb-10 text-ecume/55 lg:absolute lg:bottom-6 lg:mt-0 lg:pb-0">
        Images issues de la campagne « de la Terre à l&apos;Eau » publiée sur casamancaise.com.
      </p>
    </section>
  );
}
