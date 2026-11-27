"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { formatDate, rseActions } from "@/data/community";

const featured = rseActions.filter((a) => a.image).slice(0, 5);
/** Collage éditorial : tailles et décalages différents, jamais une grille de cards identiques. */
const layout = [
  "lg:col-span-7 aspect-[4/3]",
  "lg:col-span-5 lg:col-start-8 lg:mt-28 aspect-[1024/450]",
  "lg:col-span-4 lg:col-start-1 aspect-[3/4]",
  "lg:col-span-3 lg:col-start-6 lg:mt-32 aspect-[593/461]",
  "lg:col-span-4 lg:col-start-9 lg:-mt-16 aspect-[4/3]",
];

/** A09 — Nos engagements : de vraies actions RSE, de vraies photos, leurs dates. */
export function SceneCommitments() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".a09-img").forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: -6 - (i % 3) * 3 },
            { yPercent: 6 + (i % 3) * 3, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ecume py-[clamp(90px,14vh,170px)]" data-nav-theme="light" aria-labelledby="a09-title">
      <div className="shell grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 id="a09-title" className="t-display fs-1">Nos engagements</h2>
          <p className="t-lead fs-lead mt-6 max-w-[44ch] text-foret/85">
            Environnement, solidarité, développement local et attention portée aux équipes : la SODECA a reçu le Label RSE du Conseil National du Patronat, niveau 2, en juin 2024.
          </p>
        </div>
        <Link href="/nos-engagements" className="btn btn-primary justify-self-start">Toutes nos actions</Link>
      </div>

      <div className="shell mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
        {featured.map((a, i) => (
          <article key={a.slug} className={`${layout[i].replace(/aspect-\S+/, "")} flex flex-col`}>
            <Link href={`/nos-engagements/${a.slug}`} className="group block">
              <div className={`relative overflow-hidden rounded-[18px] bg-menthe ${layout[i].match(/aspect-\S+/)?.[0]}`}>
                <div className="a09-img absolute -inset-y-[12%] inset-x-0">
                  <Image
                    src={a.image!}
                    alt={a.imageAlt ?? ""}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 32vw, 50vw"}
                    className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <p className="t-small mt-4 text-foret/75">
                {a.category} · <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
              <h3 className="t-title mt-1 text-[clamp(1.35rem,1.9vw,1.75rem)] group-hover:text-casa">{a.title}</h3>
              <p className="mt-2 max-w-[44ch] text-[1rem] text-foret/80">{a.summary}</p>
            </Link>
          </article>
        ))}
      </div>
      <p className="shell t-small mt-12 text-foret/70">Correspondance entre photos et actions établie d&apos;après les ressources fournies, à valider avec la SODECA.</p>
    </section>
  );
}
