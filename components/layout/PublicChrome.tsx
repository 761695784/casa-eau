"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useState } from "react";
import { useAdminState } from "@/lib/admin/store";

/** Masque l'habillage du site public (en-tête, pied de page, défilement doux) dans l'espace d'administration. */
export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}

/** Bandeau d'information réglé depuis l'admin de démonstration (Paramètres). */
export function AnnouncementBar() {
  const pathname = usePathname();
  const { announcement } = useAdminState();
  const [closed, setClosed] = useState<string | null>(null);
  if (pathname.startsWith("/admin") || !announcement.enabled || !announcement.text.trim() || closed === announcement.text) return null;
  return (
    <div role="region" aria-label="Information" className="fixed inset-x-3 bottom-3 z-[65] mx-auto flex max-w-[760px] items-center gap-3 rounded-full bg-foret px-5 py-3 text-ecume shadow-[0_18px_50px_rgba(1,20,8,0.35)] sm:bottom-5">
      <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-full bg-soleil" />
      <p className="flex-1 text-[0.95rem] font-semibold leading-snug">
        {announcement.text}
        {announcement.href && (
          <Link href={announcement.href} className="ml-2 text-soleil underline underline-offset-4">
            En savoir plus
          </Link>
        )}
      </p>
      <button type="button" onClick={() => setClosed(announcement.text)} aria-label="Fermer l'information" className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-ecume/10">
        <X aria-hidden size={18} />
      </button>
    </div>
  );
}
