import Image from "next/image";
import Link from "next/link";
import { formatDate, latestNews, partners } from "@/data/community";
import { allTestimonials } from "@/data/people";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { FilmDialog } from "@/components/immersive/FilmDialog";

/**
 * A10 — La communauté : témoignages authentiques (extraits courts et fidèles),
 * partenaires publiés, dernières chroniques et film publicitaire Le Jus.
 * L'image de l'ambassadeur n'est pas utilisée tant que les droits ne sont pas vérifiés.
 */
const tones = [
  { box: "bg-soleil text-foret", avatar: "bg-foret text-soleil", meta: "text-foret/80" },
  { box: "bg-ecume text-foret", avatar: "bg-casa text-ecume", meta: "text-foret/75" },
  { box: "bg-foret text-ecume", avatar: "bg-bulle text-foret", meta: "text-ecume/80" },
  { box: "bg-[#FA9F01] text-foret", avatar: "bg-ecume text-foret", meta: "text-foret/85" },
  { box: "bg-menthe text-foret", avatar: "bg-foret text-ecume", meta: "text-foret/75" },
  { box: "bg-casa text-ecume", avatar: "bg-soleil text-foret", meta: "text-ecume/85" },
];
const half = Math.ceil(allTestimonials.length / 2);
const rows = [allTestimonials.slice(0, half), allTestimonials.slice(half)];

export function SceneCommunity() {
  const logos = partners.filter((p) => p.logo);

  return (
    <section className="relative bg-ciel py-[clamp(90px,14vh,170px)]" data-nav-theme="light" aria-labelledby="a10-title">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 id="a10-title" className="t-display fs-1 max-w-[14ch]">Ils parlent de la Casamançaise</h2>
        <p className="flex items-end gap-4 lg:pb-3">
          <span className="t-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.8] text-casa">{allTestimonials.length}</span>
          <span className="max-w-[18ch] pb-1 text-[1.02rem] text-foret/85">messages de consommateurs, publiés sur les réseaux de la marque</span>
        </p>
      </div>

      {/* Deux rangées de bulles qui défilent en sens inverse ; pause au survol. */}
      <div className="relative mt-14 grid gap-6 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
        <span aria-hidden className="t-display pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(18rem,40vw,40rem)] leading-none text-ecume/60">«</span>
        {rows.map((row, r) => (
          <div key={r} className="group">
            <ul
              className={`flex w-max gap-6 pr-6 motion-safe:animate-[ticker_var(--d)_linear_infinite] group-hover:[animation-play-state:paused] ${r ? "[animation-direction:reverse]" : ""}`}
              style={{ "--d": `${r ? 86 : 74}s` } as React.CSSProperties}
            >
              {[...row, ...row].map((t, i) => {
                const tone = tones[(i + r * 3) % tones.length];
                const dup = i >= row.length;
                return (
                  <li key={`${t.author}-${i}`} aria-hidden={dup || undefined} className={`relative w-[min(78vw,400px)] shrink-0 ${i % 2 ? "mt-6" : ""}`}>
                    <figure className={`relative flex h-full flex-col justify-between rounded-[26px_26px_26px_6px] p-6 shadow-[0_24px_50px_-32px_rgba(3,36,15,0.55)] ${tone.box}`}>
                      <blockquote className={`t-title leading-[1.12] ${t.quote.length < 40 ? "text-[1.75rem]" : "text-[1.3rem]"}`}>« {t.quote} »</blockquote>
                      <figcaption className="mt-5 flex items-center gap-3 text-[0.92rem]">
                        <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.95rem] font-bold uppercase ${tone.avatar}`}>
                          {t.author.replace(/[^\p{L}]/gu, "").charAt(0)}
                        </span>
                        <span>
                          <span className="block font-semibold">{t.author}</span>
                          <span className={`block ${tone.meta}`}>sur {t.platform}</span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="shell">
        <Link href="/temoignages" className="link-stroke mt-8">Lire tous les témoignages</Link>
      </div>

      <div className="mt-[clamp(80px,12vh,130px)] bg-ecume py-10">
        <p className="shell t-small text-foret/75">Merci à nos partenaires</p>
        <div className="marquee mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track flex w-max items-center gap-16 pr-16">
            {[...logos, ...logos].map((p, i) => (
              <li key={`${p.name}-${i}`} aria-hidden={i >= logos.length} className="relative h-20 w-28 shrink-0">
                <Image src={p.logo!} alt={i < logos.length ? p.name : ""} fill sizes="112px" className="object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell mt-[clamp(80px,12vh,130px)] grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
        <div>
          <h3 className="t-title text-[clamp(1.8rem,3vw,2.6rem)]">Les chroniques de la SODECA</h3>
          <ul className="mt-8 divide-y divide-foret/15 border-y border-foret/15">
            {latestNews.map((n) => (
              <li key={n.slug}>
                <Link href={`/actualites/${n.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <time dateTime={n.date} className="t-small pt-1 text-foret/75">{formatDate(n.date)}</time>
                  <span>
                    <span className="t-title block text-[1.35rem] group-hover:text-casa">{n.title}</span>
                    <span className="mt-1 block text-[0.98rem] text-foret/75">{n.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/actualites" className="link-stroke mt-6">Toutes les actualités</Link>
        </div>

        <div className="relative aspect-[852/480] overflow-hidden rounded-[28px] bg-foret text-ecume">
          <AutoVideo
            src="/assets/videos/jus-fete.mp4"
            poster="/assets/videos/jus-fete-poster.webp"
            alt="Extrait du film Casamançaise Le Jus : une foule en fête"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foret/85 via-foret/10 to-transparent" aria-hidden />
          <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4">
            <p className="t-title max-w-[16ch] text-[clamp(1.5rem,2.4vw,2.1rem)]">Le film Casamançaise Le Jus</p>
            <FilmDialog
              src="/assets/videos/jus-film.mp4"
              poster="/assets/videos/jus-fete-poster.webp"
              title="Film Casamançaise Le Jus"
              label="Voir le film (2 min)"
              className="bg-ecume !text-foret !shadow-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
