"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { mainNav, productUniverses } from "@/data/navigation";
import { contact } from "@/data/company";

interface Props {
  id: string;
  open: boolean;
  onClose: () => void;
}

/** Menu mobile plein écran, liens en grand corps, univers produits dépliables. */
export function MobileMenu({ id, open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-0 z-[55] flex flex-col overflow-y-auto overscroll-contain bg-foret pb-[calc(24px+var(--safe-bottom))] pt-[var(--safe-top)] text-ecume transition-[clip-path,visibility] duration-700 ease-[var(--ease-expo)] lg:hidden ${
        open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div className="shell flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <Image src="/assets/branding/logo-casamancaise.webp" alt="" width={640} height={647} className="h-12 w-auto" sizes="50px" />
        <button ref={closeRef} type="button" onClick={onClose} className="flex h-11 items-center gap-3 rounded-full px-3 font-semibold">
          Fermer
          <svg aria-hidden width="18" height="18" viewBox="0 0 18 18">
            <path d="M3 3l12 12M15 3 3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav aria-label="Navigation mobile" className="shell mt-6 flex-1">
        <Link href="/" onClick={onClose} className="t-title flex min-h-16 items-center border-b border-ecume/15 text-[2.6rem]">
          Accueil
        </Link>
        <details className="group border-b border-ecume/15 py-2" open>
          <summary className="t-title flex min-h-14 cursor-pointer list-none items-center justify-between text-[2.6rem] [&::-webkit-details-marker]:hidden">
            Nos produits
            <span aria-hidden className="text-soleil transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <ul className="grid grid-cols-3 gap-3 pb-5 pt-2">
            {productUniverses.map((u) => (
              <li key={u.href}>
                <Link href={u.href} onClick={onClose} className="flex flex-col items-center gap-2 rounded-2xl bg-ecume/8 px-2 pb-3 pt-4 text-center">
                  <span className="relative block h-28 w-full">
                    <Image src={u.image} alt="" fill sizes="80px" className="object-contain" />
                  </span>
                  <span className="text-[0.95rem] font-semibold leading-tight">{u.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <ul>
          {mainNav.map((item) => (
            <li key={item.href} className="border-b border-ecume/15">
              <Link href={item.href} onClick={onClose} className="t-title flex min-h-16 items-center text-[2.6rem]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/professionnels" onClick={onClose} className="btn btn-sun mt-8 w-full">
          Espace professionnel
        </Link>
      </nav>

      <div className="shell mt-10 grid gap-1 text-[0.95rem] text-ecume/75">
        <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`} className="py-1">{contact.phones[0]}</a>
        <a href={`mailto:${contact.emails.general}`} className="py-1">{contact.emails.general}</a>
        <p>{contact.address}</p>
      </div>
    </div>
  );
}
