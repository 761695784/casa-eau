import Image from "next/image";
import { Award } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { rseArticles, rseThemes } from "@/data/news";

const withImage = rseArticles.filter((a) => a.image);
const columns = [0, 1, 2].map((c) => withImage.filter((_, i) => i % 3 === c));

/**
 * En-tête Nos engagements : un mur vivant de vraies photos d'actions RSE qui défile en trois colonnes
 * (sens alternés), face au titre et aux quatre thèmes. Défilement CSS pur, arrêté en mouvement réduit
 * et au survol.
 */
export function EngagementsHero() {
  return (
    <header className="relative overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
      <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="shell relative z-10 flex flex-col justify-end pb-[clamp(40px,8vh,96px)] pt-[calc(var(--header-h)+clamp(32px,6vh,72px))] lg:pr-10">
          <Breadcrumbs dark items={[{ label: "Nos engagements" }]} />
          <h1 className="t-display mt-6 text-[clamp(3.2rem,7.4vw,7.6rem)] leading-[0.86]">
            Nos
            <span className="block text-bulle">engagements</span>
          </h1>
          <p className="t-lead mt-6 max-w-[42ch] text-[clamp(1.05rem,1.3vw,1.25rem)] text-ecume/85">
            Une croissance inclusive et durable, ancrée en Casamance : les actions RSE de la SODECA, telles que publiées par l&apos;entreprise.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {rseThemes.map((t) => {
              const n = rseArticles.filter((a) => a.theme === t).length;
              return (
                <li key={t} className="flex items-center gap-2 rounded-full border border-ecume/25 px-4 py-2 text-[0.95rem]">
                  {t}
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-soleil px-1.5 text-[0.8rem] font-bold text-foret">{n}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 flex items-center gap-3 text-[0.98rem] text-ecume/90">
            <Award aria-hidden size={28} strokeWidth={1.5} className="shrink-0 text-soleil" />
            Label RSE CNP niveau 2, reçu en juin 2024
          </p>
        </div>

        {/* Mur de photos */}
        <div aria-hidden className="group relative h-[62svh] overflow-hidden lg:h-auto">
          <div className="absolute inset-0 grid grid-cols-3 gap-3 px-3 [mask-image:linear-gradient(180deg,transparent,#000_14%,#000_86%,transparent)]">
            {columns.map((col, c) => (
              <div key={c} className="relative overflow-hidden">
                <div
                  className={`flex flex-col gap-3 motion-safe:animate-[wall_var(--d)_linear_infinite] group-hover:[animation-play-state:paused] ${c === 1 ? "[animation-direction:reverse]" : ""}`}
                  style={{ "--d": `${38 + c * 7}s` } as React.CSSProperties}
                >
                  {[...col, ...col].map((a, i) => (
                    <div key={`${a.slug}-${i}`} className="relative aspect-[4/5] overflow-hidden rounded-[18px_26px_20px_24px]">
                      <Image src={a.image!} alt="" fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-foret-900 to-transparent lg:block" />
        </div>
      </div>
    </header>
  );
}
