import Image from "next/image";
import Link from "next/link";
import { formatDate, latestNews, partners, testimonials } from "@/data/community";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { FilmDialog } from "@/components/immersive/FilmDialog";

/**
 * A10 — La communauté : témoignages authentiques (extraits courts et fidèles),
 * partenaires publiés, dernières chroniques et film publicitaire Le Jus.
 * L'image de l'ambassadeur n'est pas utilisée tant que les droits ne sont pas vérifiés.
 */
export function SceneCommunity() {
  const logos = partners.filter((p) => p.logo);

  return (
    <section className="relative bg-ciel py-[clamp(90px,14vh,170px)]" data-nav-theme="light" aria-labelledby="a10-title">
      <div className="shell">
        <h2 id="a10-title" className="t-display fs-1 max-w-[14ch]">Ils parlent de la Casamançaise</h2>

        <ul className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <li key={t.author} className={i % 2 ? "md:mt-20" : ""}>
              <figure>
                <blockquote className="t-title text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.08]">
                  <span aria-hidden className="mr-1 text-casa">«</span>
                  {t.quote}
                  <span aria-hidden className="ml-1 text-casa">»</span>
                </blockquote>
                <figcaption className="mt-4 text-foret/85">
                  {t.author} · sur {t.platform}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link href="/temoignages" className="link-stroke mt-10">Lire tous les témoignages</Link>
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
