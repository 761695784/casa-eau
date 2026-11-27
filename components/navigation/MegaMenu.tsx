"use client";

import Image from "next/image";
import Link from "next/link";
import { productUniverses } from "@/data/navigation";

interface Props {
  id: string;
  open: boolean;
  onNavigate: () => void;
  onMouseEnter: () => void;
}

/** Méga-menu éditorial « Nos produits » : trois univers, une vraie miniature chacun. */
export function MegaMenu({ id, open, onNavigate, onMouseEnter }: Props) {
  return (
    <div
      id={id}
      onMouseEnter={onMouseEnter}
      inert={!open}
      className={`absolute inset-x-0 top-full hidden origin-top bg-ecume text-foret shadow-[0_30px_60px_-40px_rgba(5,57,29,0.45)] transition-[opacity,transform,clip-path] duration-500 ease-[var(--ease-expo)] lg:block ${
        open ? "visible opacity-100 [clip-path:inset(0_0_0_0)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div className="shell grid grid-cols-[1.1fr_1fr_1.25fr] gap-10 pb-12 pt-6">
        {productUniverses.map((u, i) => (
          <section key={u.href} className={`grid grid-cols-[110px_1fr] gap-6 ${i > 0 ? "border-l border-foret/15 pl-10" : ""}`}>
            <Link href={u.href} onClick={onNavigate} className="relative block h-[230px]" tabIndex={-1} aria-hidden>
              <Image src={u.image} alt="" fill sizes="110px" className="object-contain object-bottom" />
            </Link>
            <div className="flex flex-col">
              <Link href={u.href} onClick={onNavigate} className="t-title text-[1.9rem] hover:text-casa">
                {u.label}
              </Link>
              <p className="t-small mt-2 max-w-[28ch] text-foret/75">{u.description}</p>
              <ul className={`mt-5 grid gap-x-5 gap-y-1 ${u.links.length > 5 ? "grid-cols-2" : "grid-cols-1"}`}>
                {u.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onNavigate} className="inline-block py-1 text-[0.98rem] text-foret/85 hover:text-casa">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={u.href} onClick={onNavigate} className="link-stroke mt-auto self-start pt-4 text-[0.95rem]">
                Explorer l&apos;univers
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
