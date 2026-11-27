import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CloudRain, Layers, Factory, ShieldCheck, Truck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Notre savoir-faire", "De la source de Boucotte Diembéring à la bouteille : le savoir-faire de la SODECA.");

const steps = [
  { icon: CloudRain, title: "Une source préservée", text: "L'eau est puisée à Boucotte Diembéring, au cœur de la Casamance, dans une source régénérée par des pluies abondantes." },
  { icon: Layers, title: "Une filtration naturelle", text: "Elle traverse plusieurs couches de sable fin, qui lui donnent une minéralisation équilibrée et un goût doux." },
  { icon: Factory, title: "Une mise en bouteille sur place", text: "La SODECA embouteille l'eau Casamançaise depuis 2016 sur son site de Boucotte-Village." },
  { icon: ShieldCheck, title: "Un contrôle à chaque étape", text: "Un système de management fondé sur ISO 22000, avec l'intégration progressive d'ISO 9001, et une équipe dédiée au contrôle qualité." },
  { icon: Truck, title: "Partout au Sénégal", text: "Des équipes commerciales et logistiques acheminent les produits dans tout le pays ; les chauffeurs-livreurs sont formés à la conduite préventive." },
];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="menthe"
        title="Notre savoir-faire"
        intro="De la goutte de pluie à la bouteille, une eau qui reste en Casamance jusqu'à sa mise en bouteille."
        crumbs={[{ label: "Le groupe", href: "/groupe" }, { label: "Notre savoir-faire" }]}
        image={{ src: "/assets/images/sodeca/engagement-humain.webp", alt: "Un technicien de la SODECA sur le site de production" }}
      />
      <section className="bg-ecume py-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-labelledby="etapes">
        <div className="shell">
          <h2 id="etapes" className="t-display fs-2">De la source à la bouteille</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[26px_40px_28px_36px] bg-foret/12 md:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="flex flex-col bg-ecume p-7">
                <span className="flex items-center justify-between">
                  <s.icon aria-hidden size={32} strokeWidth={1.5} className="text-casa" />
                  <span className="t-display text-[2.2rem] text-foret/15">{i + 1}</span>
                </span>
                <h3 className="t-title mt-6 text-[1.35rem]">{s.title}</h3>
                <p className="mt-2 text-[0.98rem] text-foret/80">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-foret text-ecume" data-nav-theme="dark" aria-labelledby="usine">
        <div className="shell grid items-center gap-10 py-[clamp(72px,11vh,130px)] lg:grid-cols-2">
          <div className="relative aspect-[547/365] overflow-hidden rounded-[30px_48px_32px_44px]">
            <Image src="/assets/images/sodeca/usine.webp" alt="Des opératrices sur une ligne d’embouteillage de la SODECA" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 id="usine" className="t-display fs-2 max-w-[14ch]">Le choix de la Casamance</h2>
            <p className="t-lead mt-5 max-w-[44ch] text-[1.1rem] text-ecume/85">
              Le siège et l&apos;usine sont à Boucotte-Village, près du Cap Skirring, plutôt qu&apos;à Dakar. Le plus gros investissement privé en Basse-Casamance depuis quarante ans.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/groupe/politique-qhse" className="btn btn-sun">Politique QHSE</Link>
              <Link href="/eau-minerale" className="btn btn-ghost">L&apos;eau minérale</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
