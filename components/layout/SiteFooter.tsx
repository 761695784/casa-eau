import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/data/navigation";
import { contact, socials } from "@/data/company";

const columns = [
  { title: "Nos univers", links: footerNav.univers },
  { title: "Le groupe", links: footerNav.groupe },
  { title: "Utile", links: footerNav.utile },
];

/** Footer : canopée de palmiers de la charte, coordonnées officielles, mention de démonstration. */
export function SiteFooter() {
  return (
    <footer className="relative bg-[#2a6535] text-ecume" data-nav-theme="dark">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-[clamp(48px,9vw,130px)] overflow-hidden">
        <Image
          src="/assets/branding/canopee.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="shell grid gap-14 pb-28 pt-16 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-8">
          <div className="flex items-end gap-6">
            <Image src="/assets/branding/logo-casamancaise.webp" alt="La Casamançaise, eau minérale naturelle" width={640} height={647} className="h-24 w-auto" sizes="96px" />
            <Image src="/assets/branding/sodeca-mise-en-bouteille.webp" alt="Mise en bouteille par la SODECA" width={290} height={67} className="mb-2 h-10 w-auto" sizes="180px" />
          </div>
          <p className="t-title max-w-[18ch] text-[clamp(1.8rem,3vw,2.6rem)]">Pure et légère, un retour aux racines africaines.</p>
          <address className="grid gap-1 not-italic text-ecume/85">
            <span>{contact.address}</span>
            {contact.phones.slice(0, 1).map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="py-1 hover:text-[#ffd84a]">{p}</a>
            ))}
            <a href={`mailto:${contact.emails.general}`} className="py-1 hover:text-[#ffd84a]">{contact.emails.general}</a>
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 text-[0.95rem] font-semibold text-[#ffd84a]">{col.title}</h2>
              <ul className="grid gap-0.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 text-ecume/85 hover:text-ecume">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <h2 className="mb-3 text-[0.95rem] font-semibold text-[#ffd84a]">Suivre la Casamançaise</h2>
            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 shadow-[inset_0_0_0_1.5px_rgba(243,248,245,0.35)] hover:bg-ecume hover:text-foret">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-ecume/15 py-6 pb-[calc(64px+var(--safe-bottom))] text-[0.85rem] text-ecume/85 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Démonstration non officielle conçue par Majeli Connect. Marques, produits et contenus : © SODECA. Sources : casamancaise.com.
        </p>
        <ul className="flex gap-5">
          {footerNav.legal.map((l) => (
            <li key={l.href}><Link href={l.href} className="py-2 hover:text-ecume">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
