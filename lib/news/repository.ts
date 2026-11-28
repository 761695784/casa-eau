import { articles, type Article, type NewsCategory } from "@/data/news";

/**
 * Accès aux actualités. Aujourd'hui : données statiques (`data/news.ts`).
 * Demain : le back-office. Seul ce fichier changera (appel à l'API, cache, revalidation) ;
 * les pages et composants consomment déjà ces fonctions et le type `Article`.
 */
export async function listArticles(filter: { category?: NewsCategory } = {}): Promise<Article[]> {
  return filter.category ? articles.filter((a) => a.category === filter.category) : articles;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return articles.find((a) => a.slug === slug);
}

/** Articles voisins dans l'ordre chronologique (plus récent / plus ancien), même rubrique. */
export async function getAdjacent(article: Article): Promise<{ newer?: Article; older?: Article }> {
  const list = articles.filter((a) => a.category === article.category);
  const i = list.findIndex((a) => a.slug === article.slug);
  return { newer: i > 0 ? list[i - 1] : undefined, older: i < list.length - 1 ? list[i + 1] : undefined };
}

/** Suggestions : même thème ou même rubrique, en privilégiant les articles illustrés. */
export async function getRelated(article: Article, count = 3): Promise<Article[]> {
  const others = articles.filter((a) => a.slug !== article.slug);
  const score = (a: Article) => (article.theme && a.theme === article.theme ? 3 : 0) + (a.category === article.category ? 2 : 0) + (a.image ? 1 : 0);
  return [...others].sort((x, y) => score(y) - score(x) || (x.date < y.date ? 1 : -1)).slice(0, count);
}
