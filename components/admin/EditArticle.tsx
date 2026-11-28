"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FileQuestion } from "lucide-react";
import { articles as baseArticles } from "@/data/news";
import { useAdminState } from "@/lib/admin/store";
import { ArticleEditor } from "./ArticleEditor";
import { Empty } from "./ui";

export function EditArticle() {
  const slug = useSearchParams().get("slug") ?? "";
  const s = useAdminState();
  const article = s.articles[slug] ?? baseArticles.find((a) => a.slug === slug);
  if (!article)
    return (
      <Empty
        icon={<FileQuestion aria-hidden size={24} />}
        title="Article introuvable"
        text="Il a peut-être été supprimé, ou créé dans un autre navigateur."
        action={<Link href="/admin/actualites" className="adm-btn adm-btn-primary">Retour aux actualités</Link>}
      />
    );
  // La clé remonte l'éditeur quand on change d'article.
  return <ArticleEditor key={slug} mode="edit" initial={article} />;
}
