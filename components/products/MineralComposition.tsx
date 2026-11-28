"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { fr, mineralComposition as m } from "@/data/products";

const max = Math.max(...m.rows.map((r) => r.value));

/** E04 — Composition de l'étiquette : valeurs exactes, jauges proportionnelles qui se remplissent à l'arrivée. */
export function MineralComposition() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".mc-bar", {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.from(".mc-residue", {
          yPercent: 30,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-stretch">
      <table className="w-full border-collapse text-ecume">
        <caption className="sr-only">Composition en {m.unit}, d&apos;après l&apos;étiquette</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Élément</th>
            <th scope="col">Teneur ({m.unit})</th>
          </tr>
        </thead>
        <tbody>
          {m.rows.map((r) => (
            <tr key={r.label} className="border-t border-ecume/15">
              <th scope="row" className="w-[42%] py-3.5 pr-4 text-left font-normal">
                <span className="text-[1.05rem]">{r.label}</span>
                <span className="ml-2 text-[0.85rem] text-ecume/75">{r.symbol}</span>
              </th>
              <td className="py-3.5">
                <span className="flex items-center gap-4">
                  <span aria-hidden className="relative h-2 flex-1 overflow-hidden rounded-full bg-ecume/10">
                    <span className="mc-bar absolute inset-y-0 left-0 origin-left rounded-full bg-[linear-gradient(90deg,#9ed1b6,#c9e1f2)]" style={{ width: `${(r.value / max) * 100}%` }} />
                  </span>
                  <span className="t-display w-[4.5ch] text-right text-[1.7rem] leading-none text-ecume">{fr(r.value)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mc-residue flex flex-col justify-between rounded-[28px_44px_30px_40px] bg-ciel p-8 text-foret">
        <p className="text-[1.05rem] font-semibold">{m.dryResidue.label}</p>
        <p className="mt-6">
          <span className="t-display block text-[clamp(5rem,10vw,9rem)] leading-[0.8]">{fr(m.dryResidue.value)}</span>
          <span className="t-title mt-2 block text-[1.6rem]">{m.unit}</span>
        </p>
        <p className="mt-6 max-w-[34ch] text-[0.98rem] text-foret/85">
          Ce qui reste d&apos;un litre d&apos;eau une fois évaporé à 180 °C : la somme de ses minéraux.
        </p>
      </div>

      <p className="text-[0.92rem] text-ecume/80 lg:col-span-2">Valeurs en {m.unit}, reproduites telles qu&apos;imprimées sur l&apos;étiquette de la bouteille.</p>
    </div>
  );
}
