import type { Metadata } from "next";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoForm } from "@/components/forms/DemoForm";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { contact, socials } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Contact", "Écrire ou appeler la Casamançaise, à Boucotte Diembéring.");

const mapUrl = "https://www.openstreetmap.org/search?query=Boucotte%20Diemb%C3%A9ring%2C%20Ziguinchor%2C%20S%C3%A9n%C3%A9gal";

export default function Page() {
  return (
    <>
      <PageHeader title="Nous contacter" intro="Une question sur nos produits, un partenariat, une commande professionnelle : nos équipes vous répondent." crumbs={[{ label: "Contact" }]} />
      <section className="bg-ecume pb-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-label="Coordonnées et formulaire">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="grid content-start gap-4">
            <div className="rounded-[22px_34px_24px_30px] bg-foret p-7 text-ecume">
              <MapPin aria-hidden size={26} className="text-soleil" />
              <p className="t-title mt-4 text-[1.4rem]">Siège et usine</p>
              <p className="mt-1 text-ecume/85">{contact.address}</p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-soleil underline-offset-4 hover:underline">
                Voir sur la carte <ExternalLink aria-hidden size={14} />
              </a>
            </div>
            <div className="rounded-[22px_34px_24px_30px] bg-menthe p-7">
              <Phone aria-hidden size={24} className="text-casa" />
              <ul className="mt-4 grid gap-1">
                {contact.phones.map((p) => (
                  <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="text-[1.1rem] font-semibold hover:underline">{p}</a></li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px_34px_24px_30px] bg-menthe p-7">
              <Mail aria-hidden size={24} className="text-casa" />
              <dl className="mt-4 grid gap-3">
                <div><dt className="text-[0.92rem] text-foret/75">Informations</dt><dd><a href={`mailto:${contact.emails.general}`} className="font-semibold hover:underline">{contact.emails.general}</a></dd></div>
                <div><dt className="text-[0.92rem] text-foret/75">Commercial</dt><dd><a href={`mailto:${contact.emails.commercial}`} className="font-semibold hover:underline">{contact.emails.commercial}</a></dd></div>
                <div><dt className="text-[0.92rem] text-foret/75">Recrutement</dt><dd><a href={`mailto:${contact.emails.recrutement}`} className="font-semibold hover:underline">{contact.emails.recrutement}</a></dd></div>
              </dl>
            </div>
            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-foret/20 px-4 font-semibold hover:bg-menthe">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t-display fs-3">Écrire un message</h2>
            <div className="mt-5"><DemoBadge>Formulaire de démonstration : rien n&apos;est envoyé ni enregistré.</DemoBadge></div>
            <div className="mt-8">
              <DemoForm
                submitLabel="Envoyer le message"
                successTitle="Message prêt"
                successText="Dans la version en ligne, votre message serait transmis au service concerné."
                fields={[
                  { name: "nom", label: "Nom et prénom", required: true, autoComplete: "name" },
                  { name: "email", label: "Adresse e-mail", type: "email", required: true, autoComplete: "email" },
                  { name: "telephone", label: "Téléphone", type: "tel", autoComplete: "tel" },
                  { name: "objet", label: "Objet", type: "select", required: true, options: ["Question sur un produit", "Partenariat", "Commande professionnelle", "Presse", "Autre"] },
                  { name: "message", label: "Message", type: "textarea", required: true, full: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
