"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Images, PlayCircle, Search, X } from "lucide-react";
import { formatDate } from "@/data/community";
import type { Article } from "@/data/news";
import { mergeArticles, publicHref, useAdminState } from "@/lib/admin/store";

const PER_PAGE = 9;
const tones = ["bg-foret text-ecume", "bg-soleil text-foret", "bg-ciel text-foret", "bg-casa text-ecume", "bg-menthe text-foret"];
/** Couleur stable par article (pas de hasard au rendu). */
const cardTone = (slug: string) => tones[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % tones.length];
const href = (a: Article) => publicHref(a);

interface Props {
  items: Article[];
  /** « news » : filtre par rubrique ; « rse » : filtre par thème d'engagement. */
  mode: "news" | "rse";
  themes?: string[];
  /** Article à la une en tête de liste (désactivé quand l'en-tête de page le présente déjà). */
  showFeatured?: boolean;
}

/** Pastilles « Vidéo » et nombre de photos sur les vignettes. */
function Badges({ a }: { a: Article }) {
  if (!a.video && !a.gallery?.length) return null;
  return (
    <span className="absolute left-4 top-4 flex gap-2">
      {a.video && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-foret-900/75 px-3 py-1 text-[0.8rem] font-semibold text-ecume backdrop-blur-sm">
          <PlayCircle aria-hidden size={14} /> Vidéo
        </span>
      )}
      {!!a.gallery?.length && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-foret-900/75 px-3 py-1 text-[0.8rem] font-semibold text-ecume backdrop-blur-sm">
          <Images aria-hidden size={14} /> {a.gallery.length} photo{a.gallery.length > 1 ? "s" : ""}
        </span>
      )}
    </span>
  );
}

/** Liste filtrable : recherche, rubrique ou thème, année, pagination. */
export function NewsBrowser({ items: baseItems, mode, themes = [], showFeatured = true }: Props) {
  const reduce = useReducedMotion();
  // Articles publiés depuis l'admin de démonstration (ce navigateur) fusionnés avec ceux du site.
  const admin = useAdminState();
  const items = useMemo(() => {
    const merged = mergeArticles(baseItems, admin);
    return mode === "rse" ? merged.filter((a) => a.category === "RSE") : merged;
  }, [baseItems, admin, mode]);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("Tout");
  const [year, setYear] = useState("Toutes");
  const [page, setPage] = useState(1);

  const years = useMemo(() => ["Toutes", ...Array.from(new Set(items.map((i) => i.date.slice(0, 4))))], [items]);
  const groups = mode === "news" ? ["Tout", "Chroniques", "RSE"] : ["Tout", ...themes];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    return items.filter((a) => {
      if (group !== "Tout" && (mode === "news" ? a.category !== group : a.theme !== group)) return false;
      if (year !== "Toutes" && !a.date.startsWith(year)) return false;
      if (q) {
        const hay = `${a.title} ${a.summary}`.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, group, year, query, mode]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const slice = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const pristine = group === "Tout" && year === "Toutes" && !query && current === 1;
  const featured = pristine && showFeatured ? slice[0] : undefined;
  const rest = featured ? slice.slice(1) : slice;

  const reset = () => {
    setQuery("");
    setGroup("Tout");
    setYear("Toutes");
    setPage(1);
  };

  const goTo = (p: number) => {
    setPage(p);
    document.getElementById("liste")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div id="liste" className="scroll-mt-28">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p id="filters-label" className="sr-only">Filtrer par {mode === "news" ? "rubrique" : "thème"}</p>
          <div role="group" aria-labelledby="filters-label" className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => {
                  setGroup(g);
                  setPage(1);
                }}
                className={`min-h-11 rounded-full px-4 font-semibold transition-colors ${group === g ? "bg-foret text-ecume" : "bg-menthe text-foret hover:bg-bulle/60"}`}
              >
                {g === "Chroniques" ? "Chroniques de la SODECA" : g}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="relative block">
            <span className="sr-only">Rechercher un article</span>
            <Search aria-hidden size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foret/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Rechercher"
              className="h-12 w-[min(320px,100%)] rounded-full border border-foret/20 bg-white pl-11 pr-4 text-foret placeholder:text-foret/50"
            />
          </label>
          <label className="block">
            <span className="sr-only">Année</span>
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              className="h-12 rounded-full border border-foret/20 bg-white px-4 text-foret"
            >
              {years.map((y) => (
                <option key={y} value={y}>{y === "Toutes" ? "Toutes les années" : y}</option>
              ))}
            </select>
          </label>
        </div>
      </form>

      <p className="mt-6 text-[0.95rem] text-foret/75" aria-live="polite">
        {filtered.length} article{filtered.length > 1 ? "s" : ""}
        {!pristine && filtered.length > 0 && (
          <button type="button" onClick={reset} className="ml-3 inline-flex items-center gap-1 font-semibold text-casa underline-offset-4 hover:underline">
            <X aria-hidden size={14} /> Réinitialiser
          </button>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[24px_36px_26px_32px] bg-menthe p-10">
          <p className="t-title text-[1.5rem]">Aucun article ne correspond à ces filtres.</p>
          <p className="mt-2 text-foret/75">Essayez un autre mot-clé ou une autre année.</p>
          <button type="button" onClick={reset} className="btn btn-primary mt-6">Afficher tous les articles</button>
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${group}-${year}-${query}-${current}`}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {featured && (
              <Link href={href(featured)} className="group mt-8 grid overflow-hidden rounded-[28px_44px_30px_40px] bg-foret text-ecume lg:grid-cols-[1.2fr_1fr]">
                <span className="relative block aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
                  {featured.image ? (
                    <Image src={featured.image} alt={featured.imageAlt ?? ""} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  ) : (
                    <span className="absolute inset-0 bg-[url('/assets/images/textures/palmes.webp')] bg-cover opacity-40" />
                  )}
                  <Badges a={featured} />
                </span>
                <span className="flex flex-col justify-end p-8 lg:p-12">
                  <span className="text-[0.95rem] text-ecume/70">
                    À la une · <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  </span>
                  <span className="t-display mt-3 block text-[clamp(2rem,3.4vw,3.2rem)] leading-[0.95]">{featured.title}</span>
                  <span className="mt-4 block max-w-[46ch] text-ecume/85">{featured.summary}</span>
                </span>
              </Link>
            )}
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <li key={a.slug}>
                  <Link href={href(a)} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[22px_34px_24px_30px] bg-menthe">
                      {a.image ? (
                        <Image src={a.image} alt={a.imageAlt ?? ""} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      ) : (
                        <span className={`absolute inset-0 flex items-end overflow-hidden p-6 ${cardTone(a.slug)}`}>
                          <span aria-hidden className="absolute -right-[12%] -top-[18%] h-[90%] w-[70%] bg-[url('/assets/images/textures/palmes.webp')] bg-contain bg-no-repeat opacity-25 transition-transform duration-700 group-hover:rotate-6" />
                          <span className="t-display relative text-[clamp(1.5rem,2.1vw,2.1rem)] leading-[0.95]">{a.title}</span>
                        </span>
                      )}
                      <Badges a={a} />
                    </span>
                    <span className="mt-4 block text-[0.9rem] text-foret/75">
                      {a.theme ?? (a.category === "RSE" ? "RSE" : "Chroniques")} · <time dateTime={a.date}>{formatDate(a.date)}</time>
                    </span>
                    <span className="mt-1 block text-[1.15rem] font-semibold leading-snug group-hover:underline">{a.title}</span>
                    <span className="mt-2 line-clamp-2 block text-foret/75">{a.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2">
          <button type="button" onClick={() => goTo(current - 1)} disabled={current === 1} aria-label="Page précédente" className="grid h-11 w-11 place-items-center rounded-full bg-menthe disabled:opacity-40">
            <ChevronLeft aria-hidden size={18} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => goTo(p)}
              aria-current={p === current ? "page" : undefined}
              className={`h-11 min-w-11 rounded-full px-3 font-semibold ${p === current ? "bg-foret text-ecume" : "bg-menthe text-foret hover:bg-bulle/60"}`}
            >
              {p}
            </button>
          ))}
          <button type="button" onClick={() => goTo(current + 1)} disabled={current === pages} aria-label="Page suivante" className="grid h-11 w-11 place-items-center rounded-full bg-menthe disabled:opacity-40">
            <ChevronRight aria-hidden size={18} />
          </button>
        </nav>
      )}
    </div>
  );
}
