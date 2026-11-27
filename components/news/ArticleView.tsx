import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { formatDate } from "@/data/community";
import { articles, type Article } from "@/data/news";

export const articleHref = (a: Article) => (a.category === "RSE" ? `/nos-engagements/${a.slug}` : `/actualites/${a.slug}`);

/**
 * Article : titre et date tels que publiés, résumé reformulé, lien vers le texte intégral
 * sur le site officiel (aucun texte long reproduit).
 */
export function ArticleView({ article, crumbs }: { article: Article; crumbs: Crumb[] }) {
  const related = articles.filter((x) => x.slug !== article.slug && x.category === article.category && (!article.theme || x.theme === article.theme)).slice(0, 3);
  const more = related.length < 3 ? [...related, ...articles.filter((x) => x.slug !== article.slug && !related.includes(x)).slice(0, 3 - related.length)] : related;

  return (
    <>
      <article className="bg-ecume text-foret" data-nav-theme="light" aria-labelledby="article-title">
        <header className="shell pb-10 pt-[calc(var(--header-h)+clamp(40px,7vh,90px))]">
          <Breadcrumbs items={crumbs} />
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-foret/70">
            <span className="rounded-full bg-menthe px-3 py-1 font-semibold text-foret">{article.theme ?? (article.category === "RSE" ? "RSE" : "Chroniques de la SODECA")}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
          <h1 id="article-title" className="t-display fs-2 mt-5 max-w-[22ch]">{article.title}</h1>
        </header>
        <div className="shell grid gap-12 pb-[clamp(64px,10vh,120px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            {article.image && (
              <figure className="relative mb-10 aspect-[16/10] overflow-hidden rounded-[28px_44px_30px_40px] bg-menthe">
                <Image src={article.image} alt={article.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
              </figure>
            )}
            <p className="t-lead fs-lead max-w-[48ch]">{article.summary}</p>
            <div className="mt-10 rounded-[20px_30px_22px_28px] bg-menthe p-6">
              <p className="max-w-[56ch] text-foret/85">
                Cet article a été publié sur casamancaise.com. Dans cette maquette, seul un résumé est présenté ; le texte intégral et ses photos restent sur le site officiel.
              </p>
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">
                Lire l&apos;article original <ExternalLink aria-hidden size={16} />
              </a>
            </div>
          </div>
          <aside aria-labelledby="related-title">
            <h2 id="related-title" className="t-title text-[1.6rem]">À lire aussi</h2>
            <ul className="mt-5 divide-y divide-foret/12 border-y border-foret/12">
              {more.map((r) => (
                <li key={r.slug}>
                  <Link href={articleHref(r)} className="group block py-5">
                    <time dateTime={r.date} className="text-[0.9rem] text-foret/75">{formatDate(r.date)}</time>
                    <span className="mt-1 block font-semibold group-hover:underline">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
    </>
  );
}
