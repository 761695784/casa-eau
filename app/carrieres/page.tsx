import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { contact } from "@/data/company";
import { voices } from "@/data/people";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Carrières", "Rejoindre la SODECA, de Boucotte-Village à Dakar.");

const metiers = ["Production", "Contrôle qualité", "Logistique et quai", "Commercial et promotion", "Trade marketing", "Achats", "Informatique", "Santé au travail"];

export default function Page() {
  const featured = voices.filter((v) => ["Djiby Gueye", "Dieynaba Ba", "Thierry Sossou", "Famara Sagna"].includes(v.name));
  return (
    <>
      <PageHeader
        theme="dark"
        title="Rejoindre la SODECA"
        intro="Plus de 400 emplois créés à ce jour, de l'usine de Boucotte-Village aux équipes commerciales de tout le pays."
        crumbs={[{ label: "Carrières" }]}
        image={{ src: "/assets/images/sodeca/engagement-humain.webp", alt: "Un technicien de la SODECA sur le site de production" }}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/carrieres/offres" className="btn btn-sun">Voir les offres</Link>
          <Link href="/carrieres/candidature-spontanee" className="btn btn-ghost">Candidature spontanée</Link>
        </div>
      </PageHeader>

      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="metiers">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <h2 id="metiers" className="t-display fs-2 max-w-[12ch]">Des métiers variés</h2>
            <p className="t-lead mt-5 max-w-[40ch] text-[1.1rem] text-foret/80">
              Les collaborateurs de la série « La voix de l&apos;eau » le racontent : de la production à la promotion en point de vente.
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-3">
            {metiers.map((m) => (
              <li key={m} className="rounded-full bg-menthe px-5 py-3 text-[1.05rem] font-semibold">{m}</li>
            ))}
          </ul>
        </div>
        <ul className="shell mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v) => (
            <li key={v.name} className="rounded-[22px_34px_24px_30px] bg-ciel p-6">
              <p className="text-[0.95rem] text-foret/70">{v.role}</p>
              <p className="t-display mt-6 text-[1.9rem] leading-[0.95]">{v.name}</p>
              <p className="mt-2 text-foret/80">{v.line}</p>
            </li>
          ))}
        </ul>
        <div className="shell mt-8">
          <Link href="/groupe/la-voix-de-leau" className="link-stroke">Toutes les voix de l&apos;eau</Link>
        </div>
      </section>

      <section className="bg-menthe text-foret" data-nav-theme="light" aria-labelledby="postuler">
        <div className="shell grid items-center gap-10 py-[clamp(64px,10vh,120px)] lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="postuler" className="t-display fs-2 max-w-[18ch]">Une offre, un stage, une candidature spontanée ?</h2>
            <p className="t-lead mt-4 max-w-[50ch] text-[1.1rem] text-foret/80">
              Les candidatures sont reçues par l&apos;équipe recrutement à l&apos;adresse officielle.
            </p>
          </div>
          <a href={`mailto:${contact.emails.recrutement}`} className="btn btn-primary">
            <Mail aria-hidden size={18} /> {contact.emails.recrutement}
          </a>
        </div>
      </section>
    </>
  );
}
