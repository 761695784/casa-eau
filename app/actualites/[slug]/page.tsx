import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/news/ArticleView";
import { getArticleBySlug, listArticles } from "@/lib/news/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const list = await listArticles();
  return list.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const a = await getArticleBySlug((await params).slug);
  return a ? pageMetadata(a.title, a.summary, a.image) : {};
}

export default async function Page({ params }: PageProps<"/actualites/[slug]">) {
  const a = await getArticleBySlug((await params).slug);
  if (!a) notFound();
  return <ArticleView article={a} crumbs={[{ label: "Actualités", href: "/actualites" }, { label: a.title }]} />;
}
