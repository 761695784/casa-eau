"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSyncExternalStore } from "react";
import { articles as baseArticles } from "@/data/news";
import { publicHref, useAdminState } from "@/lib/admin/store";
import { ArticleLayout } from "./ArticleLayout";
import { DemoNoticeBar, neighbours } from "./LocalArticleSwitch";

const subscribeNoop = () => () => {};

/** Aperçu d'un article créé (ou en brouillon) dans l'admin de démonstration. */
export function LocalArticlePreview() {
  const params = useSearchParams();
  const slug = params.get("slug") ?? "";
  const isDraftPreview = params.get("brouillon") === "1";
  const s = useAdminState();
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const fromPreview = isDraftPreview && s.preview?.slug === slug ? s.preview : undefined;
  const article = fromPreview ?? s.articles[slug] ?? baseArticles.find((a) => a.slug === slug);

  if (!mounted) return <div className="min-h-svh bg-foret-900" />;
  if (!article) {
    return (
      <section className="grid min-h-[70svh] place-items-center bg-ecume px-6 pt-[var(--header-h)] text-center text-foret" data-nav-theme="light">
        <div>
          <p className="t-display fs-2">Article introuvable</p>
          <p className="mx-auto mt-4 max-w-[46ch] text-foret/80">Les articles créés dans l&apos;admin de démonstration n&apos;existent que dans le navigateur où ils ont été rédigés.</p>
          <Link href="/actualites" className="btn btn-primary mt-6">Toutes les actualités</Link>
        </div>
      </section>
    );
  }
  const local = fromPreview ?? s.articles[slug];
  const { newer, older, related } = neighbours(article, s);
  return (
    <ArticleLayout
      article={article}
      crumbs={[{ label: article.category === "RSE" ? "Nos engagements" : "Actualités", href: article.category === "RSE" ? "/nos-engagements" : "/actualites" }, { label: article.title }]}
      related={related}
      newer={newer}
      older={older}
      hrefOf={publicHref}
      notice={
        local && (
          <DemoNoticeBar>
            {fromPreview ? "Aperçu des modifications en cours (non enregistrées)." : local.status === "draft" ? "Brouillon — visible uniquement dans l'aperçu." : "Article publié depuis l'admin de démonstration (ce navigateur uniquement)."}
            <Link href={`/admin/actualites/editer?slug=${encodeURIComponent(slug)}`} className="underline underline-offset-4">Modifier</Link>
          </DemoNoticeBar>
        )
      }
    />
  );
}
