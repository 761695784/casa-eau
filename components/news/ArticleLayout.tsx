import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, Images, MapPin, PlayCircle } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Gallery } from "@/components/media/Gallery";
import { formatDate } from "@/data/community";
import { readingTime, type Article, type Block } from "@/data/news";
import { VideoEmbed } from "./VideoEmbed";
import { ShareBar } from "./ShareBar";
import { ReadingProgress } from "./ReadingProgress";

export const articleHref = (a: Article) => (a.category === "RSE" ? `/nos-engagements/${a.slug}` : `/actualites/${a.slug}`);
export const articleLabel = (a: Article) => a.theme ?? (a.category === "RSE" ? "RSE" : "Chroniques de la SODECA");

export function BlockView({ block, first }: { block: Block; first: boolean }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          className={`max-w-[66ch] text-[1.13rem] leading-[1.75] text-foret/90 ${
            first ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.4rem] first-letter:font-extrabold first-letter:leading-[0.78] first-letter:text-casa" : ""
          }`}
        >
          {block.text}
        </p>
      );
    case "heading":
      return <h2 className="t-title pt-4 text-[clamp(1.5rem,2.2vw,2rem)]">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-4 border-l-4 border-soleil py-2 pl-6">
          <p className="t-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1] text-casa">« {block.text} »</p>
          {block.cite && <footer className="mt-2 text-foret/70">{block.cite}</footer>}
        </blockquote>
      );
    case "list":
      return (
        <ul className="grid max-w-[64ch] gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1.1rem] leading-relaxed text-foret/90">
              <span aria-hidden className="mt-[0.62em] size-2 shrink-0 rounded-full bg-casa" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="my-4">
          <Image src={block.image.src} alt={block.image.alt} width={block.image.width} height={block.image.height} sizes="(min-width: 1024px) 720px, 100vw" className="h-auto w-full rounded-[20px_30px_22px_28px]" />
          {block.caption && <figcaption className="mt-2 text-[0.95rem] text-foret/70">{block.caption}</figcaption>}
        </figure>
      );
  }
}

export interface ArticleLayoutProps {
  article: Article;
  crumbs: Crumb[];
  related: Article[];
  newer?: Article;
  older?: Article;
  /** Lien d'un article (les articles créés dans l'admin de démonstration ont leur propre route). */
  hrefOf?: (a: Article) => string;
  /** Bandeau affiché au-dessus de l'article (aperçu de l'admin). */
  notice?: React.ReactNode;
}

/**
 * Page article : en-tête plein cadre (photo de couverture ou aplat vert), corps rédigé en blocs,
 * vidéo YouTube en façade, galerie en plein écran, encadré « En bref », partage, article précédent / suivant
 * et suggestions. Le contenu vient de `lib/news/repository` (futur back-office).
 */
export function ArticleLayout({ article, crumbs, related, newer, older, hrefOf = articleHref, notice }: ArticleLayoutProps) {
  const minutes = readingTime(article);
  const cover = article.cover;
  const firstParagraph = article.body.findIndex((b) => b.type === "paragraph");

  return (
    <>
      <ReadingProgress target="article-body" />
      {notice}
      <article aria-labelledby="article-title">
        {/* En-tête */}
        <header className={`relative overflow-hidden bg-foret-900 text-ecume ${cover ? "min-h-[min(86svh,860px)]" : ""}`} data-nav-theme="dark">
          {cover ? (
            <>
              <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="animate-[hero-zoom_2.4s_cubic-bezier(0.16,1,0.3,1)_both] object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-foret-900 via-foret-900/55 to-foret-900/20" />
            </>
          ) : (
            <div aria-hidden className="absolute -right-[8%] -top-[20%] h-[140%] w-[60%] bg-[url('/assets/images/textures/palmes.webp')] bg-contain bg-no-repeat opacity-[0.12]" />
          )}
          <div className={`shell relative flex flex-col justify-end pb-[clamp(36px,7vh,80px)] pt-[calc(var(--header-h)+clamp(28px,5vh,60px))] ${cover ? "min-h-[min(86svh,860px)]" : ""}`}>
            <Breadcrumbs items={crumbs} dark />
            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] text-ecume/85">
              <span className="rounded-full bg-soleil px-3 py-1 font-semibold text-foret">{articleLabel(article)}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden size={15} /> <time dateTime={article.date}>{formatDate(article.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden size={15} /> {minutes} min de lecture
              </span>
              {article.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden size={15} /> {article.location}
                </span>
              )}
            </p>
            <h1 id="article-title" className="t-display mt-5 max-w-[20ch] text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.92]">
              {article.title}
            </h1>
            <p className="mt-6 max-w-[54ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug text-ecume/90">{article.summary}</p>
            {(article.video || article.gallery?.length) && (
              <p className="mt-6 flex flex-wrap gap-3 text-[0.95rem]">
                {article.video && (
                  <a href="#video" className="inline-flex items-center gap-2 rounded-full bg-ecume/12 px-4 py-2 font-semibold backdrop-blur-sm hover:bg-ecume/20">
                    <PlayCircle aria-hidden size={17} /> Voir la vidéo
                  </a>
                )}
                {!!article.gallery?.length && (
                  <a href="#photos" className="inline-flex items-center gap-2 rounded-full bg-ecume/12 px-4 py-2 font-semibold backdrop-blur-sm hover:bg-ecume/20">
                    <Images aria-hidden size={17} /> {article.gallery.length} photo{article.gallery.length > 1 ? "s" : ""}
                  </a>
                )}
              </p>
            )}
          </div>
        </header>

        {/* Corps */}
        <div id="article-body" className="bg-ecume text-foret" data-nav-theme="light">
          <div className="shell grid gap-12 py-[clamp(48px,9vh,110px)] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <div className="grid content-start gap-6">
              {article.body.map((block, i) => (
                <BlockView key={i} block={block} first={i === firstParagraph} />
              ))}

              {article.video && (
                <section id="video" aria-labelledby="video-title" className="mt-8 scroll-mt-28">
                  <h2 id="video-title" className="t-title mb-4 text-[clamp(1.5rem,2.2vw,2rem)]">En vidéo</h2>
                  <VideoEmbed video={article.video} poster={cover} />
                </section>
              )}
            </div>

            <aside className="grid content-start gap-6 lg:sticky lg:top-[calc(var(--header-h)+24px)]" aria-label="À propos de cet article">
              <div className="rounded-[22px_34px_24px_30px] bg-menthe p-6">
                <p className="t-title text-[1.35rem]">En bref</p>
                <dl className="mt-4 grid gap-3">
                  <div>
                    <dt className="text-[0.85rem] text-foret/70">Publié le</dt>
                    <dd className="font-semibold">{formatDate(article.date)}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.85rem] text-foret/70">Rubrique</dt>
                    <dd className="font-semibold">{articleLabel(article)}</dd>
                  </div>
                  {article.location && (
                    <div>
                      <dt className="text-[0.85rem] text-foret/70">Lieu</dt>
                      <dd className="font-semibold">{article.location}</dd>
                    </div>
                  )}
                </dl>
                {article.facts && (
                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-foret/15 pt-5">
                    {article.facts.map((f) => (
                      <div key={f.label} className="rounded-[14px] bg-ecume p-3">
                        <dd className="t-display text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1] text-casa">{f.value}</dd>
                        <dt className="mt-1 text-[0.85rem] leading-snug text-foret/75">{f.label}</dt>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
              <div>
                <p className="mb-3 font-semibold">Partager</p>
                <ShareBar title={article.title} />
              </div>
              <p className="text-[0.85rem] leading-relaxed text-foret/65">
                Texte rédigé pour cette maquette à partir de l&apos;article publié sur{" "}
                <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foret">
                  casamancaise.com
                </a>
                .
              </p>
            </aside>
          </div>

          {!!article.gallery?.length && (
            <section id="photos" aria-labelledby="photos-title" className="shell scroll-mt-28 pb-[clamp(48px,9vh,110px)]">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-foret/15 pb-4">
                <h2 id="photos-title" className="t-title text-[clamp(1.6rem,2.6vw,2.4rem)]">En images</h2>
                <p className="text-foret/70">{article.gallery.length} photo{article.gallery.length > 1 ? "s" : ""} · cliquez pour agrandir</p>
              </div>
              <Gallery photos={article.gallery.map((m) => ({ src: m.src, alt: m.alt, w: m.width, h: m.height }))} />
            </section>
          )}
        </div>

        {/* Précédent / suivant */}
        {(newer || older) && (
          <nav aria-label="Autres articles de la rubrique" className="bg-ecume text-foret" data-nav-theme="light">
            <div className="shell grid gap-4 pb-[clamp(48px,8vh,96px)] sm:grid-cols-2">
              {older ? (
                <Link href={hrefOf(older)} className="group rounded-[22px_34px_24px_30px] border border-foret/15 p-6 transition-colors hover:border-foret hover:bg-white">
                  <span className="inline-flex items-center gap-2 text-[0.9rem] text-foret/70">
                    <ArrowLeft aria-hidden size={16} className="transition-transform group-hover:-translate-x-1" /> Article précédent
                  </span>
                  <span className="mt-2 block text-[1.15rem] font-semibold leading-snug">{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer && (
                <Link href={hrefOf(newer)} className="group rounded-[22px_34px_24px_30px] border border-foret/15 p-6 text-right transition-colors hover:border-foret hover:bg-white">
                  <span className="inline-flex items-center gap-2 text-[0.9rem] text-foret/70">
                    Article suivant <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 block text-[1.15rem] font-semibold leading-snug">{newer.title}</span>
                </Link>
              )}
            </div>
          </nav>
        )}
      </article>

      {/* À lire aussi */}
      <section aria-labelledby="related-title" className="bg-menthe text-foret" data-nav-theme="light">
        <div className="shell py-[clamp(56px,10vh,120px)]">
          <h2 id="related-title" className="t-display fs-2">À lire aussi</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={hrefOf(r)} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[22px_34px_24px_30px] bg-foret">
                    {r.image ? (
                      <Image src={r.image} alt={r.imageAlt ?? ""} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    ) : (
                      <span className="absolute inset-0 flex items-end p-6 text-ecume">
                        <span aria-hidden className="absolute -right-[12%] -top-[18%] h-[90%] w-[70%] bg-[url('/assets/images/textures/palmes.webp')] bg-contain bg-no-repeat opacity-20" />
                        <span className="t-display relative text-[clamp(1.5rem,2.1vw,2.1rem)] leading-[0.95]">{r.title}</span>
                      </span>
                    )}
                    {r.video && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-foret-900/75 px-3 py-1 text-[0.8rem] font-semibold text-ecume backdrop-blur-sm">
                        <PlayCircle aria-hidden size={14} /> Vidéo
                      </span>
                    )}
                  </span>
                  <span className="mt-4 block text-[0.9rem] text-foret/75">
                    {articleLabel(r)} · <time dateTime={r.date}>{formatDate(r.date)}</time>
                  </span>
                  <span className="mt-1 block text-[1.15rem] font-semibold leading-snug group-hover:underline">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
