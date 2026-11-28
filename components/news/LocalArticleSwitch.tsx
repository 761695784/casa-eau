"use client";

import Link from "next/link";
import { articles as baseArticles, type Article } from "@/data/news";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { mergeArticles, publicHref, useAdminState, type AdminState } from "@/lib/admin/store";
import { ArticleLayout } from "./ArticleLayout";

/** Voisins et suggestions calculés sur la liste fusionnée (site + admin de démonstration). */
export function neighbours(article: Article, s: AdminState) {
  const list = mergeArticles(baseArticles, s);
  const same = list.filter((a) => a.category === article.category);
  const i = same.findIndex((a) => a.slug === article.slug);
  const others = list.filter((a) => a.slug !== article.slug);
  const score = (a: Article) => (article.theme && a.theme === article.theme ? 3 : 0) + (a.category === article.category ? 2 : 0) + (a.image ? 1 : 0);
  return {
    newer: i > 0 ? same[i - 1] : undefined,
    older: i >= 0 && i < same.length - 1 ? same[i + 1] : undefined,
    related: [...others].sort((x, y) => score(y) - score(x) || (x.date < y.date ? 1 : -1)).slice(0, 3),
  };
}

export const DemoNoticeBar = ({ children }: { children: React.ReactNode }) => (
  <div className="fixed inset-x-0 bottom-0 z-[70] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-soleil px-4 py-2.5 text-center text-[0.9rem] font-semibold text-foret shadow-[0_-8px_30px_rgba(0,0,0,0.15)]">
    {children}
  </div>
);

/**
 * Si l'article a été modifié ou supprimé dans l'admin de démonstration (sur ce navigateur),
 * affiche la version locale ; sinon, la version du site.
 */
export function LocalArticleSwitch({ slug, crumbs, children }: { slug: string; crumbs: Crumb[]; children: React.ReactNode }) {
  const s = useAdminState();
  const local = s.articles[slug];

  if (s.deleted.includes(slug)) {
    return (
      <section className="grid min-h-[70svh] place-items-center bg-ecume px-6 pt-[var(--header-h)] text-center text-foret" data-nav-theme="light">
        <div>
          <p className="t-display fs-2">Article retiré</p>
          <p className="mx-auto mt-4 max-w-[46ch] text-foret/80">Cet article a été supprimé dans l&apos;espace d&apos;administration de démonstration, sur ce navigateur.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/actualites" className="btn btn-primary">Toutes les actualités</Link>
            <Link href="/admin/actualites" className="btn btn-ghost">Ouvrir l&apos;admin</Link>
          </div>
        </div>
      </section>
    );
  }
  if (!local || local.status !== "published") return <>{children}</>;

  const { newer, older, related } = neighbours(local, s);
  return (
    <ArticleLayout
      article={local}
      crumbs={[...crumbs.slice(0, -1), { label: local.title }]}
      related={related}
      newer={newer}
      older={older}
      hrefOf={publicHref}
      notice={
        <DemoNoticeBar>
          Version modifiée dans l&apos;admin de démonstration (ce navigateur uniquement).
          <Link href={`/admin/actualites/editer?slug=${encodeURIComponent(slug)}`} className="underline underline-offset-4">Modifier</Link>
        </DemoNoticeBar>
      }
    />
  );
}
