"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Copy, ExternalLink, FilePlus2, Images, Pencil, PlayCircle, RotateCcw, Search, Trash2 } from "lucide-react";
import { articles as baseArticles, type Article } from "@/data/news";
import { formatDate } from "@/data/community";
import { StorageFullError, log, mergeArticles, now, publicHref, update, useAdminState, type LocalArticle } from "@/lib/admin/store";
import { Empty, PageHead, Pill, useConfirm, useToast } from "./ui";

const PER_PAGE = 12;
type Filter = "tous" | "en-ligne" | "brouillons" | "modifies" | "supprimes";

export function ArticlesTable() {
  const s = useAdminState();
  const toast = useToast();
  const { ask, node } = useConfirm();
  const isAdmin = s.session?.role === "admin";
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"Toutes" | Article["category"]>("Toutes");
  const [filter, setFilter] = useState<Filter>("tous");
  const [page, setPage] = useState(1);

  const all = useMemo(() => mergeArticles(baseArticles, s, { drafts: true }), [s]);
  const deleted = useMemo(() => baseArticles.filter((a) => s.deleted.includes(a.slug)), [s]);

  const rows = useMemo(() => {
    const source = filter === "supprimes" ? deleted : all;
    const needle = q.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    return source.filter((a) => {
      const local = s.articles[a.slug];
      if (cat !== "Toutes" && a.category !== cat) return false;
      if (filter === "en-ligne" && local?.status === "draft") return false;
      if (filter === "brouillons" && local?.status !== "draft") return false;
      if (filter === "modifies" && !local) return false;
      if (needle && !`${a.title} ${a.summary}`.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(needle)) return false;
      return true;
    });
  }, [all, deleted, s, q, cat, filter]);

  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pages);
  const slice = rows.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const safe = (fn: () => void, ok: string) => {
    try {
      fn();
      toast(ok);
    } catch (e) {
      toast(e instanceof StorageFullError ? "Espace de démonstration plein : supprimez des photos importées." : "Action impossible.", "error");
    }
  };

  const remove = async (a: Article) => {
    if (!(await ask("Supprimer cet article ?", `« ${a.title} » sera retiré du site sur ce navigateur. Les articles d'origine peuvent être restaurés.`))) return;
    safe(
      () =>
        update((st) => {
          const articles = { ...st.articles };
          const wasNew = articles[a.slug]?.origin === "new";
          delete articles[a.slug];
          return log({ ...st, articles, deleted: wasNew ? st.deleted : [...st.deleted, a.slug] }, `Article supprimé : ${a.title}`);
        }),
      "Article supprimé",
    );
  };

  const restore = (a: Article) =>
    safe(() => update((st) => log({ ...st, deleted: st.deleted.filter((x) => x !== a.slug) }, `Article restauré : ${a.title}`)), "Article restauré");

  const duplicate = (a: Article) => {
    let slug = `${a.slug}-copie`;
    let n = 2;
    while (all.some((x) => x.slug === slug)) slug = `${a.slug}-copie-${n++}`;
    const copy: LocalArticle = { ...a, slug, title: `${a.title} (copie)`, status: "draft", origin: "new", updatedAt: now(), sourceUrl: "" };
    safe(() => update((st) => log({ ...st, articles: { ...st.articles, [slug]: copy } }, `Article dupliqué : ${a.title}`)), "Copie créée en brouillon");
  };

  const filters: [Filter, string, number][] = [
    ["tous", "Tous", all.length],
    ["en-ligne", "En ligne", all.filter((a) => s.articles[a.slug]?.status !== "draft").length],
    ["brouillons", "Brouillons", Object.values(s.articles).filter((a) => a.status === "draft").length],
    ["modifies", "Créés ou modifiés", Object.keys(s.articles).length],
    ["supprimes", "Supprimés", deleted.length],
  ];

  return (
    <div className="grid gap-6">
      {node}
      <PageHead
        title="Actualités"
        intro="Rédigez, illustrez et publiez les articles du site. Un article publié ici apparaît aussitôt dans Actualités ou Nos engagements."
        actions={
          <Link href="/admin/actualites/nouveau" className="adm-btn adm-btn-primary">
            <FilePlus2 aria-hidden size={18} /> Nouvel article
          </Link>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filtrer par statut" className="flex flex-wrap gap-1 rounded-2xl bg-white p-1 shadow-[inset_0_0_0_1px_rgba(3,36,15,0.08)]">
          {filters.map(([f, label, count]) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setPage(1);
              }}
              className={`min-h-9 rounded-xl px-3 text-[0.9rem] font-semibold transition-colors ${filter === f ? "bg-foret text-ecume" : "text-foret/75 hover:bg-foret/5"}`}
            >
              {label} <span className="opacity-60">{count}</span>
            </button>
          ))}
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value as typeof cat)} className="adm-input !w-auto" aria-label="Rubrique">
          <option>Toutes</option>
          <option value="Chroniques">Chroniques</option>
          <option value="RSE">RSE</option>
        </select>
        <label className="relative ml-auto block min-w-[240px] flex-1 sm:flex-none">
          <span className="sr-only">Rechercher</span>
          <Search aria-hidden size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foret/50" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher un article"
            className="adm-input !pl-9"
          />
        </label>
      </div>

      {rows.length === 0 ? (
        <Empty icon={<Search aria-hidden size={24} />} title="Aucun article" text="Aucun article ne correspond à ces critères." />
      ) : (
        <div className="overflow-x-auto rounded-[20px] border border-foret/10 bg-white">
          <table className="w-full min-w-[520px] text-left">
            <thead className="border-b border-foret/10 bg-foret/[0.03] text-[0.82rem] uppercase tracking-[0.04em] text-foret/60">
              <tr>
                <th className="px-4 py-3 font-semibold">Article</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">Rubrique</th>
                <th className="hidden px-4 py-3 font-semibold lg:table-cell">Date</th>
                <th className="hidden px-4 py-3 font-semibold sm:table-cell">Statut</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foret/8">
              {slice.map((a) => {
                const local = s.articles[a.slug];
                const isDeleted = filter === "supprimes";
                return (
                  <tr key={a.slug} className="align-middle">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-menthe">
                          {a.image && <Image src={a.image} alt="" fill sizes="56px" className="object-cover" />}
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 font-semibold leading-snug">{a.title}</span>
                          <span className="mt-1 flex flex-wrap items-center gap-2 text-[0.8rem] text-foret/55">
                            {a.video && (
                              <span className="inline-flex items-center gap-1">
                                <PlayCircle aria-hidden size={13} /> Vidéo
                              </span>
                            )}
                            {!!a.gallery?.length && (
                              <span className="inline-flex items-center gap-1">
                                <Images aria-hidden size={13} /> {a.gallery.length}
                              </span>
                            )}
                            <span className="lg:hidden">{formatDate(a.date)}</span>
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-[0.92rem] md:table-cell">
                      <span className="block font-semibold">{a.category === "RSE" ? "RSE" : "Chroniques"}</span>
                      {a.theme && <span className="block text-foret/60">{a.theme}</span>}
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-[0.92rem] lg:table-cell">{formatDate(a.date)}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      {isDeleted ? (
                        <Pill tone="grey">Supprimé</Pill>
                      ) : local?.status === "draft" ? (
                        <Pill tone="grey">Brouillon</Pill>
                      ) : local ? (
                        <Pill tone="sun">{local.origin === "new" ? "Nouveau" : "Modifié"}</Pill>
                      ) : (
                        <Pill tone="green">En ligne</Pill>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        {isDeleted ? (
                          <button type="button" onClick={() => restore(a)} className="adm-btn adm-btn-ghost !min-h-9 !px-3">
                            <RotateCcw aria-hidden size={16} /> Restaurer
                          </button>
                        ) : (
                          <>
                            <Link href={`/admin/actualites/editer?slug=${encodeURIComponent(a.slug)}`} className="grid size-9 place-items-center rounded-lg hover:bg-foret/8" aria-label={`Modifier : ${a.title}`} title="Modifier">
                              <Pencil aria-hidden size={17} />
                            </Link>
                            <a
                              href={local?.status === "draft" ? `/actualites/apercu?slug=${encodeURIComponent(a.slug)}` : publicHref(a)}
                              target="_blank"
                              rel="noreferrer"
                              className="grid size-9 place-items-center rounded-lg hover:bg-foret/8"
                              aria-label={`Voir sur le site : ${a.title}`}
                              title="Voir sur le site"
                            >
                              <ExternalLink aria-hidden size={17} />
                            </a>
                            <button type="button" onClick={() => duplicate(a)} className="grid size-9 place-items-center rounded-lg hover:bg-foret/8" aria-label={`Dupliquer : ${a.title}`} title="Dupliquer">
                              <Copy aria-hidden size={17} />
                            </button>
                            {isAdmin && (
                              <button type="button" onClick={() => remove(a)} className="grid size-9 place-items-center rounded-lg text-[#b3261e] hover:bg-[#b3261e]/8" aria-label={`Supprimer : ${a.title}`} title="Supprimer">
                                <Trash2 aria-hidden size={17} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between text-[0.92rem] text-foret/70">
          <span>
            {(current - 1) * PER_PAGE + 1}–{Math.min(current * PER_PAGE, rows.length)} sur {rows.length}
          </span>
          <span className="flex gap-1">
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                aria-current={p === current ? "page" : undefined}
                onClick={() => setPage(p)}
                className={`size-9 rounded-lg font-semibold ${p === current ? "bg-foret text-ecume" : "hover:bg-foret/8"}`}
              >
                {p}
              </button>
            ))}
          </span>
        </nav>
      )}
    </div>
  );
}
