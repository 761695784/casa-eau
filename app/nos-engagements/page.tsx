import type { Metadata } from "next";
import Image from "next/image";
import { Leaf, HeartHandshake, Users, Landmark } from "lucide-react";
import { EngagementsHero } from "@/components/news/EngagementsHero";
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
      <EngagementsHero />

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
