import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactRouter } from "@/components/contact/ContactRouter";
import { contact, socials } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Contact", "Écrire, appeler ou venir voir la Casamançaise, à Boucotte Diembéring.");

const mapUrl = "https://www.openstreetmap.org/search?query=Boucotte%20Diemb%C3%A9ring%2C%20Ziguinchor%2C%20S%C3%A9n%C3%A9gal";

export default function Page() {
  return (
    <>
      <header className="relative flex min-h-[min(92svh,860px)] flex-col justify-end overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
        <Image
          src="/assets/images/casamance/ponton-trait.webp"
          alt="Cinq jeunes hommes assis sur un ponton face au bolong, traversés par le trait d'or de la marque"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0.55)_0%,rgba(3,36,15,0.15)_40%,rgba(3,36,15,0.92)_100%)]" />
        <div className="shell relative z-10 pb-[clamp(120px,18vh,190px)] pt-[calc(var(--header-h)+32px)]">
          <Breadcrumbs dark items={[{ label: "Contact" }]} />
          <h1 className="t-display mt-6 text-[clamp(4rem,13vw,13rem)] leading-[0.8]">Parlons-en.</h1>
          <p className="t-lead mt-6 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.3rem)] text-ecume/90">
            Une question sur nos produits, une commande professionnelle, un partenariat : nos équipes vous répondent, de Boucotte Diembéring à Dakar.
          </p>
        </div>
      </header>

      {/* Trois façons de nous joindre, à cheval sur l'image */}
      <section aria-label="Nous joindre" className="relative z-10 -mt-[clamp(80px,12vh,130px)] text-foret">
        <ul className="shell grid gap-4 md:grid-cols-3">
          <li className="rounded-[24px_36px_26px_32px] bg-soleil p-7 shadow-[0_30px_60px_-30px_rgba(3,36,15,0.6)]">
            <Phone aria-hidden size={28} strokeWidth={1.8} />
            <h2 className="t-title mt-5 text-[1.6rem]">Appeler</h2>
            <ul className="mt-3 grid gap-1">
              {contact.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="text-[1.15rem] font-semibold underline-offset-4 hover:underline">{p}</a></li>
              ))}
            </ul>
          </li>
          <li className="rounded-[36px_24px_32px_26px] bg-ecume p-7 shadow-[0_30px_60px_-30px_rgba(3,36,15,0.6)]">
            <Mail aria-hidden size={28} strokeWidth={1.8} className="text-casa" />
            <h2 className="t-title mt-5 text-[1.6rem]">Écrire</h2>
            <dl className="mt-3 grid gap-2">
              {[
                ["Informations", contact.emails.general],
                ["Commercial", contact.emails.commercial],
                ["Recrutement", contact.emails.recrutement],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="text-[0.88rem] text-foret/75">{k}</dt>
                  <dd><a href={`mailto:${v}`} className="font-semibold underline-offset-4 hover:underline">{v}</a></dd>
                </div>
              ))}
            </dl>
          </li>
          <li className="rounded-[26px_32px_24px_36px] bg-casa p-7 text-ecume shadow-[0_30px_60px_-30px_rgba(3,36,15,0.6)]">
            <MapPin aria-hidden size={28} strokeWidth={1.8} className="text-soleil" />
            <h2 className="t-title mt-5 text-[1.6rem]">Nous rendre visite</h2>
            <p className="mt-3 text-[1.1rem]">{contact.address}</p>
            <p className="mt-1 text-ecume/85">Siège et usine de la SODECA, près du Cap Skirring.</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-soleil underline-offset-4 hover:underline">
              Ouvrir la carte <ExternalLink aria-hidden size={15} />
            </a>
          </li>
        </ul>
      </section>

      <section className="bg-ecume pt-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="demande">
        <div className="shell">
          <ContactRouter />
        </div>
      </section>

      <section className="overflow-hidden bg-ecume pb-[clamp(64px,10vh,120px)] pt-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="suivre">
        <div className="shell flex flex-col gap-8 border-t-[3px] border-foret pt-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="suivre" className="t-display fs-2 max-w-[12ch]">Suivre la Casamançaise</h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 t-display text-[clamp(1.8rem,3vw,2.8rem)] hover:text-casa">
                  {s.label}
                  <ExternalLink aria-hidden size={18} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
