import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/news/ArticleView";
import { getArticleBySlug, listArticles } from "@/lib/news/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const list = await listArticles({ category: "RSE" });
  return list.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/nos-engagements/[slug]">): Promise<Metadata> {
  const a = await getArticleBySlug((await params).slug);
  return a && a.category === "RSE" ? pageMetadata(a.title, a.summary, a.image) : {};
}

export default async function Page({ params }: PageProps<"/nos-engagements/[slug]">) {
  const a = await getArticleBySlug((await params).slug);
  if (!a || a.category !== "RSE") notFound();
  return <ArticleView article={a} crumbs={[{ label: "Nos engagements", href: "/nos-engagements" }, { label: a.title }]} />;
}
