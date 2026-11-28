"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Droplet, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { allTestimonials } from "@/data/people";
import { partners } from "@/data/community";
import { socials } from "@/data/company";

type T = (typeof allTestimonials)[number];
const isJuice = (t: T) => /jus|maad|mzngue|ditax|orange|saveur/i.test(t.quote);
const highlights = allTestimonials.filter((t) => t.quote.length <= 42 && !t.quote.endsWith("…"));
const cardTones = [
  "bg-ecume text-foret",
  "bg-foret text-ecume",
  "bg-menthe text-foret",
  "bg-casa text-ecume",
  "bg-[#FFF3C4] text-foret",
  "bg-ciel text-foret",
];
const avatarTones = ["bg-casa text-ecume", "bg-soleil text-foret", "bg-foret text-ecume", "bg-bulle text-foret"];
const platformLabel = (p: string) => (p === "Twitter" ? "X (Twitter)" : p);

/** Page « Vos témoignages » : la parole des consommateurs, telle que publiée (orthographe d'origine). */
export function TemoignagesView() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [platform, setPlatform] = useState("Tous");
  const [topic, setTopic] = useState<"Tout" | "L'eau" | "Le jus">("Tout");

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setK((x) => (x + 1) % highlights.length), 3400);
    return () => window.clearInterval(id);
  }, [reduce]);

  const platforms = ["Tous", ...Array.from(new Set(allTestimonials.map((t) => t.platform)))];
  const list = useMemo(
    () =>
      allTestimonials
        .map((t, i) => ({ ...t, i }))
        .filter((t) => (platform === "Tous" || t.platform === platform) && (topic === "Tout" || (topic === "Le jus") === isJuice(t))),
    [platform, topic],
  );
  const current = highlights[k];

  return (
    <>
      {/* En-tête : les mots des consommateurs, en très grand */}
      <header className="relative overflow-hidden bg-soleil text-foret" data-nav-theme="light">
        <span aria-hidden className="absolute -right-[10%] -top-[25%] h-[120%] w-[60%] bg-[url('/assets/images/textures/palmes.webp')] bg-contain bg-no-repeat opacity-[0.13]" />
        <span aria-hidden className="t-display pointer-events-none absolute bottom-[4%] right-[3%] select-none text-[clamp(14rem,30vw,28rem)] leading-[0.6] text-foret/[0.08]">
          »
        </span>
        <div className="shell relative flex min-h-[min(90svh,880px)] flex-col pb-12 pt-[calc(var(--header-h)+28px)]">
          <Breadcrumbs items={[{ label: "Témoignages" }]} />
          <div className="flex flex-1 flex-col justify-center py-10">
            <h1 className="vw-rise text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold">Vos témoignages</h1>
            <div className="mt-6 min-h-[2.1em] text-[clamp(2.8rem,8.4vw,8.4rem)]" aria-live="off">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.quote}
                  initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -30, filter: "blur(6px)" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="t-display max-w-[16ch] leading-[0.88]">« {current.quote} »</p>
                  <footer className="mt-6 text-[clamp(1rem,1.3vw,1.15rem)] font-semibold">
                    {current.author} <span className="font-normal text-foret/70">· {platformLabel(current.platform)}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 border-t-2 border-foret pt-6">
            <p className="max-w-[46ch] text-[1.05rem]">
              {allTestimonials.length} messages publiés par des consommateurs sur les réseaux sociaux, repris tels quels — en français comme en wolof.
            </p>
            <div className="flex gap-1.5" aria-hidden>
              {highlights.map((h, i) => (
                <span key={h.quote} className={`h-1.5 rounded-full transition-all duration-500 ${i === k ? "w-10 bg-foret" : "w-3 bg-foret/25"}`} />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Bandeau défilant */}
      <div className="overflow-hidden bg-foret py-5 text-ecume" aria-hidden>
        <div className="flex w-max animate-[ticker_48s_linear_infinite] gap-10 whitespace-nowrap">
          {[0, 1].map((r) => (
            <span key={r} className="flex items-center gap-10">
              {allTestimonials.map((t) => (
                <span key={t.quote + r} className="t-display flex items-center gap-10 text-[clamp(1.4rem,2.4vw,2.2rem)]">
                  {t.quote}
                  <Droplet size={18} className="text-soleil" fill="currentColor" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Le mur */}
      <section className="bg-[#eef4f0] py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="mur">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="mur" className="t-display fs-2 max-w-[12ch]">Le mur des Casalovers</h2>
            <div className="flex flex-wrap gap-4">
              <div role="group" aria-label="Filtrer par sujet" className="flex gap-1 rounded-full bg-white p-1">
                {(["Tout", "L'eau", "Le jus"] as const).map((t) => (
                  <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`min-h-10 rounded-full px-4 font-semibold transition-colors ${topic === t ? "bg-foret text-ecume" : "hover:bg-foret/5"}`}>
                    {t}
                  </button>
                ))}
              </div>
              <div role="group" aria-label="Filtrer par réseau" className="flex gap-1 rounded-full bg-white p-1">
                {platforms.map((p) => (
                  <button key={p} type="button" aria-pressed={platform === p} onClick={() => setPlatform(p)} className={`min-h-10 rounded-full px-4 font-semibold transition-colors ${platform === p ? "bg-casa text-ecume" : "hover:bg-foret/5"}`}>
                    {p === "Twitter" ? "X" : p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.ul layout className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            <AnimatePresence initial={false}>
              {list.map((t) => (
                <motion.li
                  key={t.author + t.i}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  className="mb-4 break-inside-avoid"
                >
                  <figure className={`rounded-[22px_34px_24px_30px] p-6 shadow-[0_1px_0_rgba(3,36,15,0.05)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] ${cardTones[t.i % cardTones.length]}`}>
                    <figcaption className="flex items-center gap-3">
                      <span className={`grid size-11 shrink-0 place-items-center rounded-full text-[1.1rem] font-bold ${avatarTones[t.i % avatarTones.length]}`}>
                        {t.author.replace(/[^A-Za-zÀ-ÿ]/g, "").charAt(0).toUpperCase()}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold">{t.author}</span>
                        <span className="flex items-center gap-1.5 text-[0.85rem] opacity-70">
                          <MessageCircle aria-hidden size={13} /> {platformLabel(t.platform)}
                        </span>
                      </span>
                      <span className="rounded-full border border-current/20 px-2.5 py-0.5 text-[0.75rem] font-semibold opacity-80">{isJuice(t) ? "Le jus" : "L'eau"}</span>
                    </figcaption>
                    <blockquote className={`t-title mt-5 leading-[1.05] ${t.quote.length < 32 ? "text-[clamp(1.9rem,2.8vw,2.6rem)]" : "text-[1.4rem]"}`}>« {t.quote} »</blockquote>
                  </figure>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && <p className="mt-10 text-foret/70">Aucun message pour ce filtre.</p>}
          <p className="t-small mt-8 text-foret/60">
            Messages repris de{" "}
            <a href="https://www.casamancaise.com/vos-temoignages/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              casamancaise.com/vos-temoignages
            </a>
            , orthographe d&apos;origine ; les messages tronqués le sont aussi sur la page source.
          </p>
        </div>
      </section>

      {/* Partenaires */}
      <section className="bg-foret py-[clamp(72px,11vh,130px)] text-ecume" data-nav-theme="dark" aria-labelledby="partenaires">
        <div className="shell">
          <h2 id="partenaires" className="t-display fs-2">Ils nous font confiance</h2>
          <p className="mt-3 max-w-[52ch] text-ecume/75">Clubs, fédérations sportives, universités et acteurs du tourisme aux côtés de la Casamançaise.</p>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li key={p.name} className="group flex aspect-[4/3] items-center justify-center rounded-[18px_28px_20px_24px] bg-ecume p-6 transition-transform duration-300 hover:-translate-y-1">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={200} height={120} className="max-h-full w-auto object-contain grayscale transition duration-300 group-hover:grayscale-0" />
                ) : (
                  <span className="t-title text-center text-[1.2rem] text-foret">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appel */}
      <section className="bg-soleil py-[clamp(64px,10vh,110px)] text-foret" data-nav-theme="light" aria-labelledby="a-vous">
        <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 id="a-vous" className="t-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.9]">
              Votre moment Casamançaise,
              <br />
              racontez-le.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.1rem] text-foret/80">Identifiez la marque sur vos réseaux : vos messages font vivre cette page.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {s.label} <ArrowUpRight aria-hidden size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
