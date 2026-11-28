"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle, Share2 } from "lucide-react";

/** Partage : copie du lien, WhatsApp, LinkedIn, Facebook (liens de partage, aucun script tiers). */
export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window === "undefined" ? "" : window.location.href);
  const open = (base: string) => window.open(base, "_blank", "noopener,noreferrer");
  const btn = "inline-flex min-h-11 items-center gap-2 rounded-full border border-foret/20 px-4 text-[0.95rem] font-semibold text-foret transition-colors hover:border-foret hover:bg-white";

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className={btn}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        {copied ? <Check aria-hidden size={16} /> : <Link2 aria-hidden size={16} />}
        <span aria-live="polite">{copied ? "Lien copié" : "Copier le lien"}</span>
      </button>
      <button type="button" className={btn} onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`)}>
        <MessageCircle aria-hidden size={16} /> WhatsApp
      </button>
      <button type="button" className={btn} onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`)}>
        <Share2 aria-hidden size={16} /> LinkedIn
      </button>
      <button type="button" className={btn} onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`)}>
        <Share2 aria-hidden size={16} /> Facebook
      </button>
    </div>
  );
}
