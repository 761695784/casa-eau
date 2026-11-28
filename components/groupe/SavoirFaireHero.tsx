import Image from "next/image";
import Link from "next/link";
import { CloudRain, Factory, Layers, ShieldCheck, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const journey = [
  { icon: CloudRain, title: "La pluie", text: "Une source régénérée par des pluies abondantes" },
  { icon: Layers, title: "Le sable fin", text: "Une filtration naturelle, couche après couche" },
  { icon: Factory, title: "L'usine", text: "Mise en bouteille sur place, à Boucotte-Village" },
  { icon: ShieldCheck, title: "Le contrôle", text: "Un système qualité fondé sur ISO 22000" },
  { icon: Truck, title: "Le Sénégal", text: "Livrée dans tout le pays" },
];

/**
 * En-tête « Notre savoir-faire » : la goutte sur la feuille, et le trajet de l'eau
 * qu'une goutte parcourt en boucle, de la pluie jusqu'aux étals du pays.
 */
export function SavoirFaireHero() {
  return (
    <header className="relative overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
      <Image
        src="/assets/images/casamance/goutte.webp"
        alt="Une goutte d'eau perle au bout d'une feuille"
        fill
        priority
        sizes="100vw"
        className="sf-photo object-cover object-[60%_50%]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-foret-900/95 via-foret-900/60 to-foret-900/30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-foret-900/80 via-transparent to-foret-900/50" />

      <div className="shell relative grid min-h-[min(94svh,920px)] items-center gap-12 pb-14 pt-[calc(var(--header-h)+28px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <Breadcrumbs dark items={[{ label: "Le groupe", href: "/groupe" }, { label: "Notre savoir-faire" }]} />
          <h1 className="t-display mt-8 text-[clamp(3.2rem,8.4vw,8rem)] leading-[0.84]">
            <span className="sr-only">Notre savoir-faire : </span>
            <span className="vw-rise block">De la goutte</span>
            <span className="vw-rise block text-soleil" style={{ animationDelay: "0.12s" }}>
              à la bouteille.
            </span>
          </h1>
          <p className="vw-rise mt-7 max-w-[44ch] text-[clamp(1.05rem,1.5vw,1.3rem)] text-ecume/85" style={{ animationDelay: "0.28s" }}>
            Une eau qui reste en Casamance jusqu&apos;à sa mise en bouteille : puisée à Boucotte Diembéring, filtrée par la nature, contrôlée à chaque étape.
          </p>
          <div className="vw-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.4s" }}>
            <a href="#etapes" className="btn btn-sun">Suivre le parcours</a>
            <Link href="/groupe/politique-qhse" className="btn btn-ghost text-ecume">Politique QHSE</Link>
          </div>
        </div>

        <div className="vw-rise relative rounded-[28px_44px_30px_40px] border border-ecume/15 bg-foret-900/55 p-6 backdrop-blur-md sm:p-8" style={{ animationDelay: "0.5s" }}>
          <p className="text-[0.95rem] font-semibold text-bulle">Le trajet d&apos;une goutte</p>
          <ol className="relative mt-6 grid gap-6">
            {/* Le fil d'eau et la goutte qui le parcourt */}
            <span aria-hidden className="absolute bottom-6 left-[22px] top-6 w-[2px] rounded-full bg-ecume/15">
              <span className="sf-drop absolute left-1/2 size-4 -translate-x-1/2 rounded-full rounded-tl-none bg-bulle shadow-[0_0_18px_6px_rgba(158,209,182,0.55)]" style={{ rotate: "45deg" }} />
            </span>
            {journey.map((j, i) => (
              <li key={j.title} className="relative flex items-start gap-4">
                <span className="sf-step relative grid size-11 shrink-0 place-items-center rounded-full border border-ecume/20 bg-foret-900" style={{ animationDelay: `${i * 1.2}s` }}>
                  <j.icon aria-hidden size={20} strokeWidth={1.8} />
                </span>
                <span>
                  <span className="t-title block text-[1.25rem] leading-tight">{j.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] text-ecume/70">{j.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </header>
  );
}
