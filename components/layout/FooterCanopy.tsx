"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Première couleur de fond opaque en remontant depuis l'élément. */
function opaqueBackground(el: Element | null): string | null {
  while (el && el !== document.documentElement) {
    const c = getComputedStyle(el).backgroundColor;
    if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) return c;
    el = el.parentElement;
  }
  return null;
}

/**
 * Canopée du pied de page, dans le flux (elle ne recouvre jamais de contenu).
 * Son fond reprend la couleur de la fin de la page : les palmiers semblent posés
 * sur la dernière section, quelle qu'elle soit.
 */
export function FooterCanopy() {
  const pathname = usePathname();
  const [bg, setBg] = useState<string>("var(--color-ecume)");

  useEffect(() => {
    const read = () => {
      const main = document.getElementById("contenu");
      if (!main) return;
      // Dernier élément visible de la page (on ignore scripts, gabarits et éléments masqués).
      const last = [...main.querySelectorAll(":scope > *")]
        .reverse()
        .find((el) => !["SCRIPT", "TEMPLATE", "STYLE", "LINK"].includes(el.tagName) && (el as HTMLElement).offsetHeight > 0);
      // Point le plus bas de cette section : on lit la couleur réellement affichée.
      const rect = last?.getBoundingClientRect();
      const probe = rect ? document.elementFromPoint(Math.min(window.innerWidth - 2, rect.left + 2), Math.max(0, Math.min(window.innerHeight - 1, rect.bottom - 2))) : null;
      const color = (probe && last?.contains(probe) ? opaqueBackground(probe) : null) ?? opaqueBackground(last ?? null) ?? getComputedStyle(document.body).backgroundColor;
      setBg(color);
    };
    read();
    const ro = new ResizeObserver(read);
    const main = document.getElementById("contenu");
    if (main) ro.observe(main);
    return () => ro.disconnect();
  }, [pathname]);

  return (
    <div aria-hidden className="pointer-events-none relative h-[clamp(48px,9vw,130px)] overflow-hidden" style={{ background: bg }}>
      <Image src="/assets/branding/canopee.webp" alt="" fill sizes="100vw" className="object-cover object-top" />
    </div>
  );
}
