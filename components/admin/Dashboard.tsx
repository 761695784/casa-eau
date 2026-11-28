"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { FilePlus2, FileText, ImagePlus, Images, Inbox, Newspaper, PlayCircle } from "lucide-react";
import { articles as baseArticles } from "@/data/news";
import { formatDate } from "@/data/community";
import { mergeArticles, useAdminState } from "@/lib/admin/store";
import { Card, Pill, dateTime } from "./ui";

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** Tableau de bord : chiffres calculés sur les contenus réels du site (et ceux créés dans la démo). */
export function Dashboard() {
  const s = useAdminState();
  const all = useMemo(() => mergeArticles(baseArticles, s, { drafts: true }), [s]);
  const published = all.filter((a) => (a as { status?: string }).status !== "draft");
  const drafts = all.length - published.length;
  const videos = published.filter((a) => a.video).length;
  const photos = published.reduce((n, a) => n + (a.cover ? 1 : 0) + (a.gallery?.length ?? 0), 0);
  const unread = s.messages.filter((m) => !m.read && !m.archived).length;

  // Publications des 12 derniers mois, par rubrique.
  const months = useMemo(() => {
    const d = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const date = new Date(d.getFullYear(), d.getMonth() - 11 + i, 1);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const list = published.filter((a) => a.date.startsWith(key));
      return { key, label: MONTHS[date.getMonth()], rse: list.filter((a) => a.category === "RSE").length, chro: list.filter((a) => a.category === "Chroniques").length };
    });
  }, [published]);
  const peak = Math.max(1, ...months.map((m) => m.rse + m.chro));

  const kpis = [
    { label: "Articles en ligne", value: published.length, icon: Newspaper, href: "/admin/actualites" },
    { label: "Brouillons", value: drafts, icon: FileText, href: "/admin/actualites" },
    { label: "Vidéos", value: videos, icon: PlayCircle, href: "/admin/actualites" },
    { label: "Photos publiées", value: photos, icon: Images, href: "/admin/mediatheque" },
    { label: "Messages non lus", value: unread, icon: Inbox, href: "/admin/messages" },
  ];

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-foret/65">Bonjour, {s.session?.name}</p>
          <h1 className="t-display mt-1 text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[0.95]">Tableau de bord</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/actualites/nouveau" className="adm-btn adm-btn-primary">
            <FilePlus2 aria-hidden size={18} /> Nouvel article
          </Link>
          <Link href="/admin/mediatheque" className="adm-btn adm-btn-ghost">
            <ImagePlus aria-hidden size={18} /> Ajouter des photos
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
        {kpis.map(({ label, value, icon: Icon, href }) => (
          <li key={label}>
            <Link href={href} className="group block h-full rounded-[20px] border border-foret/10 bg-white p-4 transition-colors hover:border-casa sm:p-5">
              <span className="flex items-center justify-between">
                <span className="text-[0.92rem] text-foret/70">{label}</span>
                <Icon aria-hidden size={18} className="text-casa" />
              </span>
              <span className="t-display mt-3 block text-[clamp(2rem,4vw,2.6rem)] leading-none">{value}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="t-title text-[1.35rem]">Publications des 12 derniers mois</h2>
            <p className="flex gap-4 text-[0.85rem] text-foret/70">
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-casa" /> RSE</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-soleil" /> Chroniques</span>
            </p>
          </div>
          <div className="mt-6 flex h-[220px] items-end gap-2" role="img" aria-label={`Publications par mois : ${months.map((m) => `${m.label} ${m.rse + m.chro}`).join(", ")}`}>
            {months.map((m) => (
              <div key={m.key} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[0.78rem] font-semibold text-foret/70">{m.rse + m.chro || ""}</span>
                <div className="flex w-full max-w-[38px] flex-col-reverse overflow-hidden rounded-[8px] bg-foret/5" style={{ height: `${((m.rse + m.chro) / peak) * 78}%`, minHeight: 4 }}>
                  <span className="block bg-casa" style={{ height: `${(m.rse / Math.max(1, m.rse + m.chro)) * 100}%` }} />
                  <span className="block bg-soleil" style={{ height: `${(m.chro / Math.max(1, m.rse + m.chro)) * 100}%` }} />
                </div>
                <span className="text-[0.75rem] text-foret/60">{m.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="t-title text-[1.35rem]">Activité récente</h2>
          {s.activity.length === 0 ? (
            <p className="mt-4 text-foret/65">Rien pour l&apos;instant. Créez un article ou envoyez un message depuis le formulaire de contact du site.</p>
          ) : (
            <ol className="mt-4 grid gap-3">
              {s.activity.slice(0, 7).map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-casa" />
                  <span>
                    <span className="block text-[0.95rem]">{a.text}</span>
                    <span className="block text-[0.8rem] text-foret/55">{dateTime(a.at)}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <h2 className="t-title text-[1.35rem]">Derniers articles</h2>
          <Link href="/admin/actualites" className="text-[0.95rem] font-semibold text-casa underline-offset-4 hover:underline">Tout voir</Link>
        </div>
        <ul className="mt-4 divide-y divide-foret/8">
          {all.slice(0, 6).map((a) => {
            const local = s.articles[a.slug];
            return (
              <li key={a.slug}>
                <Link href={`/admin/actualites/editer?slug=${encodeURIComponent(a.slug)}`} className="flex items-center gap-4 py-3 hover:bg-foret/[0.02]">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-menthe">
                    {a.image && <Image src={a.image} alt="" fill sizes="56px" className="object-cover" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{a.title}</span>
                    <span className="block text-[0.85rem] text-foret/60">
                      {a.category === "RSE" ? "RSE" : "Chroniques"} · {formatDate(a.date)}
                    </span>
                  </span>
                  {local ? <Pill tone={local.status === "draft" ? "grey" : "sun"}>{local.status === "draft" ? "Brouillon" : local.origin === "new" ? "Nouveau" : "Modifié"}</Pill> : <Pill tone="green">En ligne</Pill>}
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
