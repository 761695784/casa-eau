import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Store, Truck, UtensilsCrossed, Building2, CalendarDays, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { contact } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Espace professionnel", "Distributeurs, revendeurs, hôtels, cafés, restaurants et entreprises : un parcours dédié aux professionnels.");

const audiences = [
  { icon: Truck, title: "Distributeurs", text: "Rejoindre le réseau qui achemine la Casamançaise partout au Sénégal.", href: "/professionnels/devenir-distributeur" },
  { icon: Store, title: "Boutiques et grande distribution", text: "Référencer l'eau minérale, La Gazeuse et Le Jus en rayon." },
  { icon: UtensilsCrossed, title: "Hôtels, cafés, restaurants", text: "Le circuit CHR, avec un interlocuteur dédié côté SODECA." },
  { icon: Building2, title: "Entreprises", text: "L'eau des bureaux et des équipes, jusqu'au format 10 L." },
  { icon: CalendarDays, title: "Événements", text: "Courses, tournois, salons : la Casamançaise accompagne déjà de nombreux rendez-vous." },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Espace professionnel"
        intro="Distributeurs, commerçants, CHR, entreprises, organisateurs : un point d'entrée unique vers les équipes commerciales."
        crumbs={[{ label: "Espace professionnel" }]}
        image={{ src: "/assets/images/campagnes/ndoxu-reewmi.webp", alt: "Campagne « Ndoxu reewmi » : un car rapide chargé de bouteilles traverse la carte du Sénégal", aspect: "1640 / 856" }}
      >
        <div className="mt-8">
          <DemoBadge>Proposition non officielle de Majeli Connect : ce parcours n&apos;existe pas encore sur le site de la marque.</DemoBadge>
        </div>
      </PageHeader>

      <section className="bg-ecume pb-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="profils">
        <div className="shell">
          <h2 id="profils" className="t-display fs-2">Vous êtes</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((a) => {
              const inner = (
                <>
                  <a.icon aria-hidden size={30} strokeWidth={1.6} className="text-casa" />
                  <span className="t-title mt-6 block text-[1.35rem]">{a.title}</span>
                  <span className="mt-2 block text-[0.98rem] text-foret/80">{a.text}</span>
                </>
              );
              return (
                <li key={a.title}>
                  {a.href ? (
                    <Link href={a.href} className="block h-full rounded-[22px_34px_24px_30px] bg-soleil p-6 transition-transform hover:-translate-y-1">{inner}</Link>
                  ) : (
                    <div className="h-full rounded-[22px_34px_24px_30px] bg-menthe p-6">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-foret text-ecume" data-nav-theme="dark" aria-labelledby="gamme-pro">
        <div className="shell grid items-center gap-10 py-[clamp(72px,11vh,130px)] lg:grid-cols-2">
          <div>
            <h2 id="gamme-pro" className="t-display fs-2 max-w-[14ch]">Une gamme complète</h2>
            <p className="t-lead mt-5 max-w-[42ch] text-[1.1rem] text-ecume/85">
              Eau minérale de 330 ml à 10 L, La Gazeuse en 750 ml, Casamançaise Le Jus en brique de 1 L et huit saveurs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/professionnels/devenir-distributeur" className="btn btn-sun">Devenir distributeur</Link>
              <a href={`mailto:${contact.emails.commercial}`} className="btn btn-ghost"><Mail aria-hidden size={18} /> {contact.emails.commercial}</a>
            </div>
          </div>
          <div className="relative aspect-square">
            <Image src="/assets/products/gamme-eau.webp" alt="La gamme d'eau minérale La Casamançaise" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain" />
          </div>
        </div>
      </section>
    </>
  );
}
