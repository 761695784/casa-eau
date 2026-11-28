"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { ExternalLink, Images, Inbox, LayoutDashboard, LogOut, Menu, Newspaper, Package, Settings, ShieldCheck, PenLine } from "lucide-react";
import { log, now, update, useAdminState, type Role } from "@/lib/admin/store";
import { ToastProvider } from "./ui";

const nav = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/actualites", label: "Actualités", icon: Newspaper },
  { href: "/admin/mediatheque", label: "Médiathèque", icon: Images },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/produits", label: "Produits", icon: Package },
  { href: "/admin/parametres", label: "Paramètres", icon: Settings, adminOnly: true },
];

const subscribeNoop = () => () => {};
const roleLabel: Record<Role, string> = { admin: "Administrateur", redacteur: "Rédacteur" };

/** Connexion de démonstration : choix d'un rôle, aucun mot de passe, aucune donnée transmise. */
function AdminLogin() {
  const [role, setRole] = useState<Role>("admin");
  return (
    <div className="grid min-h-svh bg-foret-900 text-ecume lg:grid-cols-[1.1fr_1fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <Image src="/assets/images/casamance/palmier-jaune.webp" alt="" fill priority sizes="55vw" className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-foret-900/20 to-foret-900" />
        <p className="t-display absolute bottom-12 left-12 max-w-[14ch] text-[clamp(2.6rem,4vw,4rem)] leading-[0.92]">Les coulisses de la Casamançaise.</p>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-[420px]">
          <Image src="/assets/branding/logo-casamancaise.webp" alt="La Casamançaise" width={640} height={647} className="h-16 w-auto" sizes="70px" />
          <h1 className="t-display mt-8 text-[2.6rem] leading-[0.95]">Espace d&apos;administration</h1>
          <p className="mt-3 text-ecume/75">
            Démonstration : choisissez un rôle pour entrer. Aucun mot de passe, et tout ce que vous faites reste dans ce navigateur.
          </p>
          <fieldset className="mt-8 grid gap-3">
            <legend className="mb-3 font-semibold">Entrer en tant que</legend>
            {(
              [
                ["admin", ShieldCheck, "Tous les droits : publier, supprimer, régler le site."],
                ["redacteur", PenLine, "Rédige et enregistre des brouillons ; la publication revient à l'administrateur."],
              ] as const
            ).map(([r, Icon, text]) => (
              <label
                key={r}
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-colors ${role === r ? "border-soleil bg-ecume/8" : "border-ecume/15 hover:border-ecume/40"}`}
              >
                <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} className="sr-only" />
                <span className={`grid size-10 shrink-0 place-items-center rounded-full ${role === r ? "bg-soleil text-foret" : "bg-ecume/10"}`}>
                  <Icon aria-hidden size={20} />
                </span>
                <span>
                  <span className="block font-semibold">{roleLabel[r]}</span>
                  <span className="mt-0.5 block text-[0.92rem] text-ecume/70">{text}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            className="btn btn-sun mt-8 w-full"
            onClick={() =>
              update((s) => log({ ...s, session: { role, name: roleLabel[role], since: now() } }, `Connexion : ${roleLabel[role]}`))
            }
          >
            Entrer dans l&apos;admin
          </button>
          <Link href="/" className="mt-5 inline-block text-[0.95rem] text-ecume/70 underline-offset-4 hover:underline">
            Retour au site
          </Link>
          <p className="mt-10 text-[0.8rem] text-ecume/50">Concept non officiel proposé par Majeli Connect · non affilié à la SODECA.</p>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const s = useAdminState();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  if (!mounted) return <div className="min-h-svh bg-foret-900" />;
  if (!s.session) return <AdminLogin />;

  const unread = s.messages.filter((m) => !m.read && !m.archived).length;
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const items = nav.filter((n) => !n.adminOnly || s.session?.role === "admin");

  const sidebar = (
    <nav aria-label="Administration" className="flex h-full flex-col bg-foret-900 px-4 py-6 text-ecume">
      <Link href="/admin" className="flex items-center gap-3 px-2">
        <Image src="/assets/branding/logo-casamancaise.webp" alt="" width={640} height={647} className="h-11 w-auto" sizes="48px" />
        <span className="leading-tight">
          <span className="block font-semibold">La Casamançaise</span>
          <span className="block text-[0.8rem] text-ecume/60">Administration</span>
        </span>
      </Link>
      <ul className="mt-8 grid gap-1">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold transition-colors ${isActive(href) ? "bg-ecume text-foret" : "text-ecume/80 hover:bg-ecume/8 hover:text-ecume"}`}
            >
              <Icon aria-hidden size={19} />
              <span className="flex-1">{label}</span>
              {href === "/admin/messages" && unread > 0 && (
                <span className="grid min-w-6 place-items-center rounded-full bg-soleil px-1.5 text-[0.78rem] font-bold text-foret">{unread}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid gap-2 border-t border-ecume/10 pt-5">
        <div className="flex items-center gap-3 px-2">
          <span className="grid size-9 place-items-center rounded-full bg-soleil font-bold text-foret">{s.session.role === "admin" ? "A" : "R"}</span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-semibold">{s.session.name}</span>
            <span className="block text-[0.8rem] text-ecume/60">Session de démonstration</span>
          </span>
        </div>
        <Link href="/" target="_blank" className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-[0.95rem] text-ecume/80 hover:bg-ecume/8">
          <ExternalLink aria-hidden size={17} /> Voir le site
        </Link>
        <button
          type="button"
          onClick={() => update((st) => log({ ...st, session: null }, "Déconnexion"))}
          className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-left text-[0.95rem] text-ecume/80 hover:bg-ecume/8"
        >
          <LogOut aria-hidden size={17} /> Se déconnecter
        </button>
      </div>
    </nav>
  );

  return (
    <ToastProvider>
      <div className="min-h-svh bg-[#eef4f0] text-foret lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-svh lg:block">{sidebar}</aside>

        {/* Barre mobile */}
        <div className="sticky top-0 z-40 flex items-center justify-between bg-foret-900 px-4 py-3 text-ecume lg:hidden">
          <Link href="/admin" className="flex items-center gap-2 font-semibold">
            <Image src="/assets/branding/logo-casamancaise.webp" alt="" width={640} height={647} className="h-9 w-auto" sizes="40px" />
            Administration
          </Link>
          <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full bg-ecume/10" aria-label="Ouvrir le menu" aria-expanded={open}>
            <Menu aria-hidden size={20} />
          </button>
        </div>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu d'administration">
            <button type="button" className="absolute inset-0 bg-foret-900/60" aria-label="Fermer le menu" onClick={() => setOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[280px]">{sidebar}</div>
          </div>
        )}

        <div className="min-w-0">
          <p className="border-b border-foret/10 bg-soleil/25 px-6 py-2 text-[0.85rem] text-foret/80">
            <strong>Concept non officiel proposé par Majeli Connect, non affilié à la SODECA.</strong> <span className="hidden sm:inline">Démonstration : les modifications restent dans ce navigateur et ne sont envoyées nulle part ; les actualités publiées ici apparaissent sur le site, pour vous seul.</span>
          </p>
          <div className="mx-auto w-full max-w-[1280px] px-5 py-8 sm:px-8 lg:py-10">{children}</div>
        </div>
      </div>
    </ToastProvider>
  );
}
