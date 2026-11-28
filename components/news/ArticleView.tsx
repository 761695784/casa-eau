import type { Crumb } from "@/components/ui/Breadcrumbs";
import type { Article } from "@/data/news";
import { getAdjacent, getRelated } from "@/lib/news/repository";
import { ArticleLayout } from "./ArticleLayout";
import { LocalArticleSwitch } from "./LocalArticleSwitch";

export { articleHref, articleLabel } from "./ArticleLayout";

/**
 * Page article (serveur) : contenu issu de `lib/news/repository`.
 * Si l'article a été modifié ou supprimé dans l'admin de démonstration de ce navigateur,
 * `LocalArticleSwitch` affiche la version locale à la place.
 */
export async function ArticleView({ article, crumbs }: { article: Article; crumbs: Crumb[] }) {
  const [{ newer, older }, related] = await Promise.all([getAdjacent(article), getRelated(article)]);
  return (
    <LocalArticleSwitch slug={article.slug} crumbs={crumbs}>
      <ArticleLayout article={article} crumbs={crumbs} related={related} newer={newer} older={older} />
    </LocalArticleSwitch>
  );
}
