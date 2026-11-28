import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatDate } from "@/data/community";
import { articles, type Article } from "@/data/news";
import { articleHref } from "./ArticleView";

const label = (a: Article) => a.theme ?? (a.category === "RSE" ? "RSE" : "Chroniques de la SODECA");

/**
 * Une de magazine : l'article le plus récent en couverture, trois titres en appel,
 * et le fil des derniers titres qui défile en pied.
 */
export function NewsHero() {
  const illustrated = articles.filter((a) => a.image);
  const cover = illustrated[0];
  const side = articles.filter((a) => a.slug !== cover.slug).slice(0, 4);
  const ticker = articles.slice(0, 14);

  return (
    <header className="relative overflow-hidden bg-ecume text-foret" data-nav-theme="light">
      <div className="shell pt-[calc(var(--header-h)+clamp(24px,4vh,48px))]">
        <Breadcrumbs items={[{ label: "Actualités" }]} />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-foret pb-4">
          <h1 className="t-display text-[clamp(3.6rem,10vw,10rem)] leading-[0.82]">Actualités</h1>
          <p className="max-w-[30ch] pb-2 text-[1rem] text-foret/80 sm:text-right">
            Les chroniques de la Casamançaise et de la SODECA. Dernier article publié le {formatDate(articles[0].date)}.
          </p>
        </div>

        <div className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-10">
          <Link href={articleHref(cover)} className="group relative block min-h-[min(58svh,560px)] overflow-hidden rounded-[28px_44px_30px_40px] bg-foret text-ecume">
            <Image src={cover.image!} alt={cover.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
            <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0)_30%,rgba(3,36,15,0.92)_100%)]" />
            <span className="absolute inset-x-0 bottom-0 p-[clamp(20px,3vw,40px)]">
              <span className="inline-flex rounded-full bg-soleil px-3 py-1 text-[0.85rem] font-bold text-foret">À la une</span>
              <span className="mt-3 block text-[0.95rem] text-ecume/85">
                {label(cover)} · <time dateTime={cover.date}>{formatDate(cover.date)}</time>
              </span>
              <span className="t-display mt-2 block max-w-[18ch] text-[clamp(2.2rem,4.4vw,4.6rem)] leading-[0.9]">{cover.title}</span>
              <span className="mt-3 block max-w-[52ch] text-ecume/90 max-sm:line-clamp-2">{cover.summary}</span>
            </span>
            <span aria-hidden className="absolute right-6 top-6 grid h-14 w-14 place-items-center rounded-full bg-ecume text-foret transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={24} />
            </span>
          </Link>

          <div className="flex flex-col">
            <h2 className="t-title text-[1.4rem]">Aussi à la une</h2>
            <ul className="mt-3 flex-1 divide-y divide-foret/15 border-y border-foret/15">
              {side.map((a) => (
                <li key={a.slug}>
                  <Link href={articleHref(a)} className="group grid grid-cols-[88px_1fr] items-center gap-4 py-4">
                    <span className="relative block aspect-square overflow-hidden rounded-[14px_20px_16px_18px] bg-menthe">
                      {a.image ? (
                        <Image src={a.image} alt="" fill sizes="88px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <span className="absolute inset-0 bg-[url('/assets/images/textures/palmes.webp')] bg-cover opacity-50" />
                      )}
                    </span>
                    <span>
                      <span className="block text-[0.85rem] text-foret/75">
                        {label(a)} · <time dateTime={a.date}>{formatDate(a.date)}</time>
                      </span>
                      <span className="mt-1 block font-semibold leading-snug group-hover:underline">{a.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <a href="#liste" className="btn btn-primary mt-6 self-start">Tous les articles</a>
          </div>
        </div>
      </div>

      {/* Fil des derniers titres */}
      <div className="group border-y-[3px] border-foret bg-soleil py-3 text-foret">
        <p className="sr-only">Derniers titres publiés</p>
        <div className="flex w-max motion-safe:animate-[ticker_70s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {ticker.map((a) => (
                <li key={a.slug} className="flex items-center">
                  <Link href={articleHref(a)} tabIndex={k === 1 ? -1 : undefined} className="whitespace-nowrap px-6 text-[1rem] font-semibold hover:underline">
                    {a.title}
                  </Link>
                  <svg aria-hidden viewBox="0 0 28 28" className="h-5 w-5 text-casa">
                    <path d="M5 21C5 11 11 5 23 5c0 12-6 18-16 18" fill="currentColor" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </header>
  );
}
