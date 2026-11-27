"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { flavours } from "@/data/products";

/**
 * J04 → J06 — Explorateur des saveurs.
 * Choisir une saveur fait basculer tout l'environnement dans la couleur de son emballage,
 * change la composition officielle et affiche ingrédients et valeurs publiées.
 */
export function FlavourExplorer() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const f = flavours[index];
  const visual = f.composition ?? f.pack!;
  const isPack = !f.composition;

  const onKey = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + flavours.length) % flavours.length;
    setIndex(next);
    document.getElementById(`flavour-tab-${flavours[next].slug}`)?.focus();
  };

  return (
    <motion.section
      aria-labelledby="explorer-title"
      animate={{ backgroundColor: f.colors.background, color: f.colors.ink }}
      transition={{ duration: reduce ? 0 : 0.7, ease: [0.65, 0, 0.35, 1] }}
      className="relative overflow-hidden py-[clamp(80px,12vh,140px)]"
      data-nav-theme={f.colors.ink === "#F3F8F5" ? "dark" : "light"}
    >
      <div className="shell">
        <h2 id="explorer-title" className="t-display fs-2 max-w-[14ch]">Choisissez votre saveur</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
          <div role="tablist" aria-label="Saveurs Le Jus" aria-orientation="vertical" onKeyDown={onKey} className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {flavours.map((fl, i) => (
              <button
                key={fl.slug}
                id={`flavour-tab-${fl.slug}`}
                role="tab"
                type="button"
                aria-selected={i === index}
                aria-controls="flavour-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                className={`flex min-h-11 shrink-0 items-center gap-3 rounded-full px-4 text-left font-semibold transition-[background-color,opacity] duration-300 lg:px-3 ${
                  i === index ? "bg-current/10 opacity-100" : "opacity-80 hover:opacity-100"
                }`}
              >
                <span aria-hidden className="h-4 w-4 shrink-0 rounded-full ring-2 ring-current/30" style={{ background: fl.colors.background }} />
                {fl.name}
              </button>
            ))}
          </div>

          <div className="relative mx-auto aspect-[1120/1080] w-full max-w-[620px]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={f.slug}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, x: 80, rotate: 6 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -80, rotate: -6 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={visual}
                  alt={`Casamançaise Le Jus ${f.name}`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className={isPack ? "object-contain p-[8%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]" : "object-cover [mask-image:linear-gradient(to_right,transparent_0%,transparent_14%,#000_30%)]"}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div id="flavour-panel" role="tabpanel" aria-labelledby={`flavour-tab-${f.slug}`} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={f.slug}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <p className="t-small opacity-80">{f.packLabel && f.packLabel !== f.name ? f.packLabel : "Casamançaise Le Jus"}</p>
                <h3 className="t-display mt-1 text-[clamp(3rem,5.4vw,5.6rem)]">{f.name}</h3>
                <p className="t-lead mt-4 max-w-[38ch] text-[1.1rem]">{f.description}</p>
                <dl className="mt-6 grid gap-x-6 gap-y-3 text-[0.98rem] sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold">Format</dt>
                    <dd className="opacity-85">{f.formats.join(", ")}</dd>
                  </div>
                  {f.fruitContent && (
                    <div>
                      <dt className="font-semibold">Teneur en fruits</dt>
                      <dd className="opacity-85">{f.fruitContent}</dd>
                    </div>
                  )}
                </dl>
                {f.ingredients && (
                  <p className="mt-5 max-w-[52ch] text-[0.95rem] opacity-90">
                    <span className="font-semibold">Ingrédients. </span>
                    {f.ingredients}
                  </p>
                )}
                {f.nutrition ? (
                  <table className="mt-6 w-full max-w-[420px] text-[0.95rem]">
                    <caption className="t-small mb-2 text-left opacity-75">Pour 100 ml, valeurs publiées par la marque</caption>
                    <tbody>
                      {f.nutrition.map((n) => (
                        <tr key={n.label} className="border-t border-current/15">
                          <th scope="row" className="py-1.5 text-left font-normal">{n.label}</th>
                          <td className="py-1.5 text-right font-semibold">{n.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="t-small mt-6 opacity-75">Valeurs nutritionnelles non publiées à ce jour.</p>
                )}
                <Link href={`/le-jus/${f.slug}`} className="link-stroke mt-6">Fiche {f.name}</Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
