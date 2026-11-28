"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Eye,
  Heading2,
  ImagePlus,
  List,
  Pilcrow,
  Plus,
  Quote,
  Save,
  Send,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { articles as baseArticles, rseThemes, type Article, type Block, type Fact, type Media, type NewsCategory, type RseTheme } from "@/data/news";
import { formatDate } from "@/data/community";
import { VideoEmbed } from "@/components/news/VideoEmbed";
import { StorageFullError, log, now, slugify, update, useAdminState, youtubeId, type ArticleStatus, type LocalArticle } from "@/lib/admin/store";
import { ImportButton, MediaPicker } from "./MediaPicker";
import { Card, Field, Pill, useConfirm, useToast } from "./ui";

type Draft = Omit<LocalArticle, "status" | "updatedAt" | "origin" | "image" | "imageAlt" | "sourceUrl"> & { sourceUrl?: string };

const blank = (): Draft => ({
  slug: "",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  category: "Chroniques",
  summary: "",
  body: [{ type: "paragraph", text: "" }],
});

const blockMeta: Record<Block["type"], { label: string; icon: typeof Pilcrow }> = {
  paragraph: { label: "Paragraphe", icon: Pilcrow },
  heading: { label: "Intertitre", icon: Heading2 },
  quote: { label: "Citation", icon: Quote },
  list: { label: "Liste", icon: List },
  image: { label: "Photo", icon: ImagePlus },
};

/** Éditeur d'article : contenu en blocs, couverture, galerie, vidéo YouTube, chiffres clés, aperçu et publication. */
export function ArticleEditor({ initial, mode }: { initial?: Article; mode: "new" | "edit" }) {
  const s = useAdminState();
  const router = useRouter();
  const toast = useToast();
  const { ask, node } = useConfirm();
  const isAdmin = s.session?.role === "admin";
  const base = initial ? baseArticles.find((a) => a.slug === initial.slug) : undefined;
  const local = initial ? s.articles[initial.slug] : undefined;

  const [d, setD] = useState<Draft>(() => (initial ? structuredClone(initial) : blank()));
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [videoInput, setVideoInput] = useState(initial?.video ? `https://youtu.be/${initial.video.id}` : "");
  const [picker, setPicker] = useState<null | "cover" | "gallery" | { block: number }>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setD((x) => ({ ...x, [key]: value }));
    setDirty(true);
  };
  const setBlock = (i: number, b: Block) => set("body", d.body.map((x, j) => (j === i ? b : x)));
  const moveBlock = (i: number, dir: -1 | 1) => {
    const body = [...d.body];
    const j = i + dir;
    if (j < 0 || j >= body.length) return;
    [body[i], body[j]] = [body[j], body[i]];
    set("body", body);
  };

  const status: ArticleStatus | "online" = local?.status ?? (base ? "online" : "draft");
  const vid = youtubeId(videoInput);
  const takenSlugs = useMemo(() => new Set([...baseArticles.map((a) => a.slug), ...Object.keys(s.articles)]), [s.articles]);

  const build = (st: ArticleStatus): LocalArticle => {
    const cleanBody = d.body.filter((b) => (b.type === "list" ? b.items.some((x) => x.trim()) : b.type === "image" ? true : b.text.trim()));
    return {
      ...d,
      body: cleanBody,
      video: vid ? { provider: "youtube", id: vid, title: d.video?.title || d.title } : undefined,
      facts: d.facts?.filter((f) => f.label.trim() && f.value.trim()),
      gallery: d.gallery?.length ? d.gallery : undefined,
      image: d.cover?.src,
      imageAlt: d.cover?.alt,
      sourceUrl: d.sourceUrl ?? "",
      status: st,
      origin: base ? "edit" : "new",
      updatedAt: now(),
    };
  };

  const validate = () => {
    const e: string[] = [];
    if (!d.title.trim()) e.push("Donnez un titre à l'article.");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) e.push("L'adresse (slug) ne peut contenir que des minuscules, des chiffres et des tirets.");
    else if (mode === "new" && takenSlugs.has(d.slug)) e.push("Cette adresse est déjà utilisée par un autre article.");
    if (!d.summary.trim()) e.push("Rédigez le chapô (une à deux phrases).");
    if (!d.body.some((b) => b.type === "paragraph" && b.text.trim())) e.push("Ajoutez au moins un paragraphe.");
    if (videoInput.trim() && !vid) e.push("Le lien YouTube n'est pas reconnu.");
    if (d.category === "RSE" && !d.theme) e.push("Choisissez un thème d'engagement pour un article RSE.");
    if (d.cover && !d.cover.alt.trim()) e.push("Décrivez la photo de couverture (texte alternatif).");
    setErrors(e);
    return e.length === 0;
  };

  const save = (st: ArticleStatus) => {
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const article = build(st);
    try {
      update((x) => log({ ...x, articles: { ...x.articles, [article.slug]: article } }, `${st === "published" ? "Publication" : "Brouillon enregistré"} : ${article.title}`));
      setDirty(false);
      toast(st === "published" ? "Article publié sur le site" : "Brouillon enregistré");
      if (mode === "new") router.replace(`/admin/actualites/editer?slug=${encodeURIComponent(article.slug)}`);
    } catch (err) {
      toast(err instanceof StorageFullError ? "Espace de démonstration plein : retirez des photos importées." : "Enregistrement impossible.", "error");
    }
  };

  const preview = () => {
    if (!d.slug) {
      toast("Donnez d'abord un titre à l'article.", "error");
      return;
    }
    try {
      update((x) => ({ ...x, preview: build(local?.status ?? "draft") }));
      window.open(`/actualites/apercu?slug=${encodeURIComponent(d.slug)}&brouillon=1`, "_blank");
    } catch {
      toast("Aperçu impossible : espace de démonstration plein.", "error");
    }
  };

  const revert = async () => {
    if (!(await ask("Revenir à la version d'origine ?", "Les modifications faites dans l'admin pour cet article seront effacées.", "Revenir à l'origine"))) return;
    update((x) => {
      const articles = { ...x.articles };
      delete articles[d.slug];
      return log({ ...x, articles }, `Version d'origine restaurée : ${d.title}`);
    });
    if (base) setD(structuredClone(base));
    setDirty(false);
    toast("Version d'origine restaurée");
  };

  const onPicked = (m: Media[]) => {
    if (picker === "cover") set("cover", m[0]);
    else if (picker === "gallery") set("gallery", [...(d.gallery ?? []), ...m]);
    else if (picker && typeof picker === "object" && m[0]) {
      if (picker.block < 0) set("body", [...d.body, { type: "image", image: m[0] }]);
      else setBlock(picker.block, { type: "image", image: m[0] });
    }
  };

  return (
    <div className="grid gap-6">
      {node}
      <MediaPicker open={picker !== null} multiple={picker === "gallery"} onClose={() => setPicker(null)} onPick={onPicked} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/actualites" className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-foret/70 hover:text-foret">
          <ArrowLeft aria-hidden size={17} /> Toutes les actualités
        </Link>
        <div className="flex items-center gap-2">
          {dirty && <span className="text-[0.85rem] text-foret/60">Modifications non enregistrées</span>}
          {status === "online" && <Pill tone="green">En ligne (version d&apos;origine)</Pill>}
          {status === "published" && <Pill tone="sun">{local?.origin === "new" ? "En ligne" : "En ligne (modifié)"}</Pill>}
          {status === "draft" && <Pill tone="grey">Brouillon</Pill>}
        </div>
      </div>

      <h1 className="t-display text-[clamp(2rem,3.2vw,2.8rem)] leading-[0.95]">{mode === "new" ? "Nouvel article" : "Modifier l'article"}</h1>

      {errors.length > 0 && (
        <div role="alert" className="rounded-2xl border border-[#b3261e]/30 bg-[#b3261e]/[0.06] p-4 text-[#7d1a15]">
          <p className="font-semibold">À corriger avant d&apos;enregistrer :</p>
          <ul className="mt-2 list-disc pl-5">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* ------------------------------------------------ Colonne principale */}
        <div className="grid gap-6">
          <Card className="grid gap-5">
            <Field label="Titre" htmlFor="ed-title">
              <input
                id="ed-title"
                value={d.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setD((x) => ({ ...x, title, slug: slugTouched ? x.slug : slugify(title) }));
                  setDirty(true);
                }}
                className="adm-input !text-[1.35rem] !font-semibold"
                placeholder="Ex. : Distribution d'eau au quai de Hann"
              />
            </Field>
            <Field label="Adresse de la page" htmlFor="ed-slug" hint={mode === "edit" ? "L'adresse d'un article publié ne change pas." : "Générée depuis le titre ; modifiable."}>
              <div className="flex items-center rounded-[12px] border-[1.5px] border-foret/18 bg-foret/[0.03] pl-3 text-foret/60">
                <span className="hidden text-[0.92rem] sm:inline">{d.category === "RSE" ? "/nos-engagements/" : "/actualites/"}</span>
                <input
                  id="ed-slug"
                  value={d.slug}
                  readOnly={mode === "edit"}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", slugify(e.target.value));
                  }}
                  className="w-full bg-transparent px-1 py-2.5 text-foret outline-none read-only:text-foret/60"
                />
              </div>
            </Field>
            <Field label="Chapô" htmlFor="ed-summary" hint={`${d.summary.length} / 220 caractères — affiché dans les listes et en tête d'article.`}>
              <textarea id="ed-summary" value={d.summary} maxLength={220} rows={3} onChange={(e) => set("summary", e.target.value)} className="adm-input resize-y" />
            </Field>
          </Card>

          {/* Couverture */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="t-title text-[1.25rem]">Photo de couverture</h2>
              <div className="flex flex-wrap gap-2">
                <ImportButton onImported={(m) => m[0] && set("cover", m[0])} />
                <button type="button" onClick={() => setPicker("cover")} className="adm-btn adm-btn-ghost">
                  <ImagePlus aria-hidden size={17} /> Médiathèque
                </button>
              </div>
            </div>
            {d.cover ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-[260px_minmax(0,1fr)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-menthe">
                  <Image src={d.cover.src} alt={d.cover.alt} fill sizes="260px" className="object-cover" />
                </div>
                <div className="grid content-start gap-3">
                  <Field label="Description de la photo" htmlFor="ed-cover-alt" hint="Lue par les lecteurs d'écran ; décrivez ce que l'on voit.">
                    <input id="ed-cover-alt" value={d.cover.alt} onChange={(e) => set("cover", { ...d.cover!, alt: e.target.value })} className="adm-input" />
                  </Field>
                  <button type="button" onClick={() => set("cover", undefined)} className="adm-btn adm-btn-ghost w-fit text-[#b3261e]">
                    <Trash2 aria-hidden size={16} /> Retirer
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-foret/60">Sans photo, l&apos;article s&apos;affiche avec un en-tête vert aux palmes de la marque.</p>
            )}
          </Card>

          {/* Corps */}
          <Card>
            <h2 className="t-title text-[1.25rem]">Texte de l&apos;article</h2>
            <ol className="mt-4 grid gap-3">
              {d.body.map((b, i) => {
                const Meta = blockMeta[b.type];
                return (
                  <li key={i} className="group rounded-2xl border border-foret/10 bg-[#f8fbf9] p-3">
                    <div className="mb-2 flex items-center gap-2 text-[0.85rem] font-semibold text-foret/60">
                      <Meta.icon aria-hidden size={15} /> {Meta.label}
                      <span className="ml-auto flex gap-1">
                        <button type="button" onClick={() => moveBlock(i, -1)} disabled={i === 0} className="grid size-8 place-items-center rounded-lg hover:bg-foret/8 disabled:opacity-30" aria-label="Monter le bloc">
                          <ArrowUp aria-hidden size={15} />
                        </button>
                        <button type="button" onClick={() => moveBlock(i, 1)} disabled={i === d.body.length - 1} className="grid size-8 place-items-center rounded-lg hover:bg-foret/8 disabled:opacity-30" aria-label="Descendre le bloc">
                          <ArrowDown aria-hidden size={15} />
                        </button>
                        <button type="button" onClick={() => set("body", d.body.filter((_, j) => j !== i))} className="grid size-8 place-items-center rounded-lg text-[#b3261e] hover:bg-[#b3261e]/8" aria-label="Supprimer le bloc">
                          <Trash2 aria-hidden size={15} />
                        </button>
                      </span>
                    </div>
                    {b.type === "paragraph" && (
                      <textarea aria-label={`Paragraphe ${i + 1}`} value={b.text} rows={4} onChange={(e) => setBlock(i, { ...b, text: e.target.value })} className="adm-input resize-y leading-relaxed" />
                    )}
                    {b.type === "heading" && (
                      <input aria-label="Intertitre" value={b.text} onChange={(e) => setBlock(i, { ...b, text: e.target.value })} className="adm-input !text-[1.15rem] !font-semibold" />
                    )}
                    {b.type === "quote" && (
                      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_200px]">
                        <textarea aria-label="Citation" value={b.text} rows={2} onChange={(e) => setBlock(i, { ...b, text: e.target.value })} className="adm-input resize-y italic" />
                        <input aria-label="Auteur de la citation" placeholder="Auteur (facultatif)" value={b.cite ?? ""} onChange={(e) => setBlock(i, { ...b, cite: e.target.value || undefined })} className="adm-input" />
                      </div>
                    )}
                    {b.type === "list" && (
                      <>
                        <textarea
                          aria-label="Éléments de la liste, un par ligne"
                          value={b.items.join("\n")}
                          rows={Math.max(3, b.items.length)}
                          onChange={(e) => setBlock(i, { ...b, items: e.target.value.split("\n") })}
                          className="adm-input resize-y"
                        />
                        <p className="mt-1 text-[0.8rem] text-foret/55">Un élément par ligne.</p>
                      </>
                    )}
                    {b.type === "image" && (
                      <div className="grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)]">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-menthe">
                          <Image src={b.image.src} alt={b.image.alt} fill sizes="200px" className="object-cover" />
                        </div>
                        <div className="grid content-start gap-2">
                          <input aria-label="Description de la photo" value={b.image.alt} onChange={(e) => setBlock(i, { ...b, image: { ...b.image, alt: e.target.value } })} className="adm-input" placeholder="Description de la photo" />
                          <input aria-label="Légende" value={b.caption ?? ""} onChange={(e) => setBlock(i, { ...b, caption: e.target.value || undefined })} className="adm-input" placeholder="Légende (facultatif)" />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="self-center text-[0.9rem] font-semibold text-foret/60">
                <Plus aria-hidden size={15} className="mr-1 inline" />
                Ajouter :
              </span>
              <button type="button" className="adm-btn adm-btn-ghost !min-h-9" onClick={() => set("body", [...d.body, { type: "paragraph", text: "" }])}>
                <Pilcrow aria-hidden size={15} /> Paragraphe
              </button>
              <button type="button" className="adm-btn adm-btn-ghost !min-h-9" onClick={() => set("body", [...d.body, { type: "heading", text: "" }])}>
                <Heading2 aria-hidden size={15} /> Intertitre
              </button>
              <button type="button" className="adm-btn adm-btn-ghost !min-h-9" onClick={() => set("body", [...d.body, { type: "quote", text: "" }])}>
                <Quote aria-hidden size={15} /> Citation
              </button>
              <button type="button" className="adm-btn adm-btn-ghost !min-h-9" onClick={() => set("body", [...d.body, { type: "list", items: [""] }])}>
                <List aria-hidden size={15} /> Liste
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-ghost !min-h-9"
                onClick={() => setPicker({ block: -1 })}
              >
                <ImagePlus aria-hidden size={15} /> Photo
              </button>
            </div>
          </Card>

          {/* Vidéo */}
          <Card className="grid gap-4">
            <h2 className="t-title text-[1.25rem]">Vidéo YouTube</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Lien de la vidéo" htmlFor="ed-video" hint="Collez le lien YouTube (youtu.be/…, watch?v=…, shorts/…).">
                <input id="ed-video" value={videoInput} onChange={(e) => { setVideoInput(e.target.value); setDirty(true); }} placeholder="https://youtu.be/…" className="adm-input" />
              </Field>
              <Field label="Titre de la vidéo" htmlFor="ed-video-title">
                <input
                  id="ed-video-title"
                  value={d.video?.title ?? ""}
                  onChange={(e) => set("video", { provider: "youtube", id: vid ?? d.video?.id ?? "", title: e.target.value })}
                  placeholder={d.title || "Titre affiché sur le lecteur"}
                  className="adm-input"
                />
              </Field>
            </div>
            {videoInput.trim() && !vid && <p className="text-[0.9rem] text-[#b3261e]">Lien non reconnu.</p>}
            {vid && (
              <div className="max-w-[560px]">
                <VideoEmbed key={vid} video={{ provider: "youtube", id: vid, title: d.video?.title || d.title || "Vidéo" }} poster={d.cover} />
              </div>
            )}
          </Card>

          {/* Galerie */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="t-title text-[1.25rem]">
                Galerie <span className="text-foret/50">{d.gallery?.length ?? 0}</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                <ImportButton multiple label="Importer des photos" onImported={(m) => set("gallery", [...(d.gallery ?? []), ...m])} />
                <button type="button" onClick={() => setPicker("gallery")} className="adm-btn adm-btn-ghost">
                  <ImagePlus aria-hidden size={17} /> Médiathèque
                </button>
              </div>
            </div>
            {d.gallery?.length ? (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {d.gallery.map((m, i) => (
                  <li key={`${m.src.slice(-40)}-${i}`} className="rounded-xl border border-foret/10 bg-[#f8fbf9] p-2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-menthe">
                      <Image src={m.src} alt={m.alt} fill sizes="200px" className="object-cover" />
                      <span className="absolute right-1.5 top-1.5 flex gap-1">
                        <button
                          type="button"
                          aria-label="Déplacer vers la gauche"
                          disabled={i === 0}
                          onClick={() => {
                            const g = [...d.gallery!];
                            [g[i - 1], g[i]] = [g[i], g[i - 1]];
                            set("gallery", g);
                          }}
                          className="grid size-7 place-items-center rounded-full bg-white/90 text-foret disabled:opacity-0"
                        >
                          <ArrowLeft aria-hidden size={14} />
                        </button>
                        <button type="button" aria-label="Retirer la photo" onClick={() => set("gallery", d.gallery!.filter((_, j) => j !== i))} className="grid size-7 place-items-center rounded-full bg-white/90 text-[#b3261e]">
                          <X aria-hidden size={14} />
                        </button>
                      </span>
                    </div>
                    <input
                      aria-label={`Description de la photo ${i + 1}`}
                      value={m.alt}
                      onChange={(e) => set("gallery", d.gallery!.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))}
                      placeholder="Description"
                      className="mt-2 w-full rounded-lg border border-foret/12 bg-white px-2 py-1.5 text-[0.85rem] outline-none focus:border-casa"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-foret/60">Les photos ajoutées ici forment la section « En images », avec agrandissement plein écran.</p>
            )}
          </Card>
        </div>

        {/* ------------------------------------------------ Colonne latérale */}
        <div className="grid gap-6 xl:sticky xl:top-6">
          <Card className="grid gap-3">
            <h2 className="t-title text-[1.25rem]">Publication</h2>
            {isAdmin ? (
              <button type="button" onClick={() => save("published")} className="adm-btn adm-btn-primary">
                <Send aria-hidden size={17} /> {status === "draft" ? "Publier" : "Mettre à jour"}
              </button>
            ) : (
              <p className="rounded-xl bg-soleil/25 p-3 text-[0.88rem]">Rôle rédacteur : enregistrez un brouillon, l&apos;administrateur le publiera.</p>
            )}
            <button type="button" onClick={() => save("draft")} className="adm-btn adm-btn-ghost">
              <Save aria-hidden size={17} /> {status === "draft" ? "Enregistrer le brouillon" : "Repasser en brouillon"}
            </button>
            <button type="button" onClick={preview} className="adm-btn adm-btn-ghost">
              <Eye aria-hidden size={17} /> Prévisualiser
            </button>
            {base && local && isAdmin && (
              <button type="button" onClick={revert} className="adm-btn adm-btn-ghost text-foret/75">
                <Undo2 aria-hidden size={17} /> Revenir à l&apos;origine
              </button>
            )}
            {local && <p className="text-[0.8rem] text-foret/55">Dernière modification : {new Date(local.updatedAt).toLocaleString("fr-FR")}</p>}
          </Card>

          <Card className="grid gap-4">
            <h2 className="t-title text-[1.25rem]">Classement</h2>
            <Field label="Date de publication" htmlFor="ed-date">
              <input id="ed-date" type="date" value={d.date} onChange={(e) => set("date", e.target.value)} className="adm-input" />
            </Field>
            <Field label="Rubrique" htmlFor="ed-cat">
              <select
                id="ed-cat"
                value={d.category}
                onChange={(e) => {
                  const category = e.target.value as NewsCategory;
                  setD((x) => ({ ...x, category, theme: category === "RSE" ? x.theme : undefined }));
                  setDirty(true);
                }}
                className="adm-input"
              >
                <option value="Chroniques">Chroniques de la SODECA</option>
                <option value="RSE">RSE (Nos engagements)</option>
              </select>
            </Field>
            {d.category === "RSE" && (
              <Field label="Thème d'engagement" htmlFor="ed-theme">
                <select id="ed-theme" value={d.theme ?? ""} onChange={(e) => set("theme", (e.target.value || undefined) as RseTheme | undefined)} className="adm-input">
                  <option value="">Choisir…</option>
                  {rseThemes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            )}
            <Field label="Lieu" htmlFor="ed-loc">
              <input id="ed-loc" value={d.location ?? ""} onChange={(e) => set("location", e.target.value || undefined)} placeholder="Ex. : Cap Skirring" className="adm-input" />
            </Field>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <h2 className="t-title text-[1.25rem]">Chiffres clés</h2>
              <button type="button" onClick={() => set("facts", [...(d.facts ?? []), { label: "", value: "" }])} className="grid size-9 place-items-center rounded-lg hover:bg-foret/8" aria-label="Ajouter un chiffre clé">
                <Plus aria-hidden size={18} />
              </button>
            </div>
            {d.facts?.length ? (
              <ul className="mt-3 grid gap-2">
                {d.facts.map((f, i) => (
                  <li key={i} className="grid grid-cols-[90px_minmax(0,1fr)_auto] gap-2">
                    <input aria-label="Valeur" value={f.value} onChange={(e) => set("facts", d.facts!.map((x, j): Fact => (j === i ? { ...x, value: e.target.value } : x)))} placeholder="1 000" className="adm-input !px-2" />
                    <input aria-label="Libellé" value={f.label} onChange={(e) => set("facts", d.facts!.map((x, j): Fact => (j === i ? { ...x, label: e.target.value } : x)))} placeholder="Bouteilles offertes" className="adm-input !px-2" />
                    <button type="button" onClick={() => set("facts", d.facts!.filter((_, j) => j !== i))} className="grid size-10 place-items-center rounded-lg text-[#b3261e] hover:bg-[#b3261e]/8" aria-label="Retirer">
                      <X aria-hidden size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[0.9rem] text-foret/60">Affichés dans l&apos;encadré « En bref ».</p>
            )}
          </Card>

          <Card>
            <h2 className="t-title text-[1.25rem]">Dans la liste</h2>
            <div className="mt-3">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px_28px_20px_24px] bg-foret">
                {d.cover ? (
                  <Image src={d.cover.src} alt="" fill sizes="300px" className="object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-end p-4 text-ecume">
                    <span className="t-display text-[1.4rem] leading-[0.95]">{d.title || "Titre de l'article"}</span>
                  </span>
                )}
              </span>
              <span className="mt-3 block text-[0.82rem] text-foret/65">
                {d.theme ?? (d.category === "RSE" ? "RSE" : "Chroniques")} · {d.date ? formatDate(d.date) : ""}
              </span>
              <span className="mt-1 block font-semibold leading-snug">{d.title || "Titre de l'article"}</span>
              <span className="mt-1 line-clamp-2 block text-[0.9rem] text-foret/70">{d.summary || "Le chapô apparaîtra ici."}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
