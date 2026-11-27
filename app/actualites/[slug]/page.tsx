import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/news/ArticleView";
import { articles, getArticle } from "@/data/news";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMetadata(a.title, a.summary, a.image) : {};
}

export default async function Page({ params }: PageProps<"/actualites/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return <ArticleView article={a} crumbs={[{ label: "Actualités", href: "/actualites" }, { label: a.title }]} />;
}
