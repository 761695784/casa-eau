import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/news/ArticleView";
import { getArticle, rseArticles } from "@/data/news";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return rseArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/nos-engagements/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a && a.category === "RSE" ? pageMetadata(a.title, a.summary, a.image) : {};
}

export default async function Page({ params }: PageProps<"/nos-engagements/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a || a.category !== "RSE") notFound();
  return <ArticleView article={a} crumbs={[{ label: "Nos engagements", href: "/nos-engagements" }, { label: a.title }]} />;
}
