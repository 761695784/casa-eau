"use client";

import { useSyncExternalStore } from "react";
import type { Article } from "@/data/news";

/**
 * Espace d'administration de démonstration.
 * Toutes les données vivent dans le navigateur (localStorage) : rien n'est envoyé à un serveur.
 * Le jour où le vrai back-office existera, ces fonctions seront remplacées par des appels à l'API ;
 * les écrans d'administration et le site public n'auront pas à changer.
 */

export type Role = "admin" | "redacteur";
export type ArticleStatus = "published" | "draft";

export interface LocalArticle extends Article {
  status: ArticleStatus;
  updatedAt: string;
  /** « new » : créé dans l'admin ; « edit » : surcharge d'un article existant. */
  origin: "new" | "edit";
}

export interface Upload {
  id: string;
  name: string;
  src: string; // data URL redimensionnée
  width: number;
  height: number;
  bytes: number;
  addedAt: string;
}

export interface InboxMessage {
  id: string;
  source: "contact" | "distributeur" | "candidature";
  subject: string;
  fields: { label: string; value: string }[];
  receivedAt: string;
  read: boolean;
  archived: boolean;
}

export interface Activity {
  id: string;
  at: string;
  text: string;
}

export interface Announcement {
  enabled: boolean;
  text: string;
  href: string;
}

export interface AdminState {
  v: 1;
  session: { role: Role; name: string; since: string } | null;
  articles: Record<string, LocalArticle>;
  deleted: string[];
  uploads: Upload[];
  messages: InboxMessage[];
  activity: Activity[];
  announcement: Announcement;
  /** Version en cours d'édition, pour l'aperçu sans enregistrer. */
  preview: LocalArticle | null;
}

const KEY = "casa-admin-demo-v1";
const EVENT = "casa-admin-change";

export const EMPTY: AdminState = {
  v: 1,
  session: null,
  articles: {},
  deleted: [],
  uploads: [],
  messages: [],
  activity: [],
  announcement: { enabled: false, text: "", href: "" },
  preview: null,
};

let cacheRaw: string | null = null;
let cacheState: AdminState = EMPTY;

function read(): AdminState {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cacheRaw) return cacheState;
  cacheRaw = raw;
  try {
    cacheState = raw ? { ...EMPTY, ...(JSON.parse(raw) as AdminState) } : EMPTY;
  } catch {
    cacheState = EMPTY;
  }
  return cacheState;
}

export class StorageFullError extends Error {}

/** Applique une modification et la persiste ; lève StorageFullError si le quota du navigateur est atteint. */
export function update(mutator: (s: AdminState) => AdminState) {
  const next = mutator(read());
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    throw new StorageFullError("Espace de démonstration plein");
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** État de l'admin, synchronisé entre onglets. Côté serveur et au premier rendu : état vide. */
export function useAdminState(): AdminState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const now = () => new Date().toISOString();

export function log(s: AdminState, text: string): AdminState {
  return { ...s, activity: [{ id: uid(), at: now(), text }, ...s.activity].slice(0, 40) };
}

/** Taille approximative occupée par la démonstration (octets). */
export function storageUsed(): number {
  try {
    return (window.localStorage.getItem(KEY)?.length ?? 0) * 2;
  } catch {
    return 0;
  }
}
export const STORAGE_BUDGET = 5 * 1024 * 1024;

// ---------------------------------------------------------------- Actualités

/**
 * Fusionne les articles du site avec ceux de l'admin de démonstration.
 * Public : seuls les articles publiés ; admin : brouillons compris.
 */
export function mergeArticles(base: Article[], s: AdminState, opts: { drafts?: boolean } = {}): (Article & { status?: ArticleStatus; origin?: "new" | "edit" })[] {
  const out = new Map<string, Article & { status?: ArticleStatus; origin?: "new" | "edit" }>();
  for (const a of base) if (!s.deleted.includes(a.slug)) out.set(a.slug, a);
  for (const a of Object.values(s.articles)) {
    if (s.deleted.includes(a.slug)) continue;
    if (a.status === "draft" && !opts.drafts) continue;
    out.set(a.slug, a);
  }
  return [...out.values()].sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));
}

/** Lien public d'un article : les articles créés dans l'admin passent par la page d'aperçu. */
export const publicHref = (a: Article & { origin?: "new" | "edit" }) =>
  a.origin === "new" ? `/actualites/apercu?slug=${encodeURIComponent(a.slug)}` : a.category === "RSE" ? `/nos-engagements/${a.slug}` : `/actualites/${a.slug}`;

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Identifiant YouTube depuis une URL (youtu.be, watch?v=, embed/, shorts/) ou l'identifiant seul. */
export function youtubeId(input: string): string | null {
  const v = input.trim();
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
