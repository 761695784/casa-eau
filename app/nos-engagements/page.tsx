import type { Metadata } from "next";
import Image from "next/image";
import { Leaf, HeartHandshake, Users, Landmark, Award } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { Reveal } from "@/components/ui/Reveal";
import { rseArticles, rseThemes } from "@/data/news";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Nos engagements",
  "Environnement, engagement sociétal, engagement humain et développement local : les actions RSE de la SODECA.",
  "/assets/images/rse/partenariat-diembering.webp",
);

const pillars = [
  { theme: "Environnement", icon: Leaf, text: "Un programme de tri et de gestion des déchets sur l'ensemble du site." },
  { theme: "Engagement sociétal", icon: HeartHandshake, text: "Dons, distributions d'eau et soutien aux familles, aux mères et aux enfants." },
  { theme: "Engagement humain", icon: Users, text: "Formations, moments partagés et leadership féminin au sein des équipes." },
  { theme: "Développement local", icon: Landmark, text: "Des projets menés avec la commune de Diembéring et les acteurs du territoire." },
] as const;

export default function Page() {
  return (
    <>
      <PageHeader
        theme="dark"
        title="Nos engagements"
        intro="Une croissance inclusive et durable, ancrée en Casamance : les actions RSE de la SODECA, telles que publiées par l'entreprise."
        crumbs={[{ label: "Nos engagements" }]}
        image={{ src: "/assets/images/rse/don-dalal-jamm.webp", alt: "L'équipe SODECA en tee-shirts verts autour des dons pour l'hôpital Dalal Jamm" }}
      />

      <section className="bg-menthe py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="piliers">
        <div className="shell">
          <h2 id="piliers" className="t-display fs-2 max-w-[16ch]">Quatre façons d&apos;agir</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => {
              const count = rseArticles.filter((a) => a.theme === p.theme).length;
              return (
                <Reveal as="li" key={p.theme} delay={i * 0.06} className="rounded-[22px_34px_24px_30px] bg-ecume p-7">
                  <p.icon aria-hidden size={30} className="text-casa" strokeWidth={1.6} />
                  <h3 className="t-title mt-5 text-[1.5rem]">{p.theme}</h3>
                  <p className="mt-2 text-foret/80">{p.text}</p>
                  <p className="mt-5 text-[0.92rem] font-semibold text-casa">{count} action{count > 1 ? "s" : ""} publiée{count > 1 ? "s" : ""}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-foret text-ecume" data-nav-theme="dark" aria-labelledby="label-rse">
        <div className="shell grid items-center gap-10 py-[clamp(64px,10vh,120px)] lg:grid-cols-[auto_1fr]">
          <Award aria-hidden size={88} strokeWidth={1.2} className="text-soleil" />
          <div>
            <h2 id="label-rse" className="t-display fs-2 max-w-[20ch]">Label RSE CNP, niveau 2</h2>
            <p className="t-lead mt-4 max-w-[56ch] text-[1.1rem] text-ecume/85">
              Le 27 juin 2024, lors des Assises de l&apos;Entreprise à Dakar, le Conseil National du Patronat a distingué la gouvernance RSE de la SODECA.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="actions">
        <div className="shell">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <h2 id="actions" className="t-display fs-2">Toutes les actions</h2>
            <div className="relative hidden h-24 w-56 overflow-hidden rounded-[18px_28px_20px_24px] lg:block">
              <Image src="/assets/images/rse/tri-des-dechets.webp" alt="" fill sizes="224px" className="object-cover" />
            </div>
          </div>
          <NewsBrowser items={rseArticles} mode="rse" themes={[...rseThemes]} />
        </div>
      </section>
    </>
  );
}
