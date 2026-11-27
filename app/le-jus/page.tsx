import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JusHero } from "@/components/products/JusHero";
import { BrickShowcase } from "@/components/products/BrickShowcase";
import { FlavourExplorer } from "@/components/products/FlavourExplorer";
import { PourSequence } from "@/components/products/PourSequence";
import { OtherUniverses } from "@/components/products/OtherUniverses";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { FilmDialog } from "@/components/immersive/FilmDialog";
import { Reveal } from "@/components/ui/Reveal";
import { flavours, getFlavour, juiceRangeFacts } from "@/data/products";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Le Jus",
  "Casamançaise Le Jus : le jus au goût du terroir, huit saveurs nées des fruits de nos régions. Tey mu neex.",
  "/assets/products/gamme-jus.webp",
);

export default function Page() {
  const maad = getFlavour("maad-mangue")!;
  return (
    <>
      <JusHero />
      <BrickShowcase flavour={maad} />

      {/* J03 — Des fruits de nos régions */}
      <section className="relative overflow-hidden bg-foret py-[clamp(80px,13vh,150px)] text-ecume" data-nav-theme="dark" aria-labelledby="j03-title">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
          <Reveal>
            <h2 id="j03-title" className="t-display fs-1 max-w-[11ch]">Des fruits de nos régions.</h2>
            <p className="t-lead fs-lead mt-6 max-w-[38ch] text-ecume/85">
              Maad, bissap, ditax, pain de singe, mangue : des fruits que l&apos;on connaît depuis l&apos;enfance, réunis dans une brique.
            </p>
            <ul className="mt-10 grid gap-4">
              {juiceRangeFacts.map((f) => (
                <li key={f} className="flex gap-4 text-[1.05rem]">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-soleil" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="relative aspect-[1920/1080] overflow-hidden rounded-[30px_48px_32px_44px]">
            <Image
              src="/assets/flavours/tey-mu-neex.webp"
              alt="Visuel de campagne « Tey mu neex » : la gamme Casamançaise Le Jus entourée de ses fruits"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FlavourExplorer />
      <PourSequence />

      {/* J08 — Dooleel sunu baykat yi */}
      <section className="relative flex min-h-[90svh] items-end overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark" aria-labelledby="j08-title">
        <AutoVideo
          src="/assets/videos/jus-vergers.mp4"
          poster="/assets/videos/jus-vergers-poster.webp"
          alt="Extrait du film officiel : un cultivateur traverse un champ"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0.1)_30%,rgba(3,36,15,0.85)_100%)]" />
        <div className="shell relative z-10 grid w-full gap-10 pb-[clamp(56px,10vh,110px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 id="j08-title" className="t-display fs-1 max-w-[12ch]">Dooleel sunu baykat yi.</h2>
            <p className="t-lead fs-lead mt-6 max-w-[40ch] text-ecume/90">
              Renforcer nos cultivateurs : des partenariats avec les producteurs pour des récoltes stables et une rémunération juste.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <FilmDialog src="/assets/videos/jus-film.mp4" poster="/assets/videos/jus-film-poster.webp" title="Film Casamançaise Le Jus" label="Voir le film Le Jus" />
            <Link href="/nos-engagements" className="btn btn-ghost">Nos engagements</Link>
          </div>
        </div>
      </section>

      {/* J09 — Toute la gamme */}
      <section className="bg-[#FFF3C4] py-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-labelledby="j09-title">
        <div className="shell">
          <h2 id="j09-title" className="t-display fs-2">Les huit saveurs</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {flavours.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/le-jus/${f.slug}`}
                  className="group flex h-full flex-col items-center rounded-[22px_34px_24px_30px] px-4 pb-6 pt-8 text-center transition-transform duration-300 hover:-translate-y-1"
                  style={{ background: f.colors.background, color: f.colors.ink }}
                >
                  <span className="relative block h-[clamp(150px,22vw,250px)] w-full">
                    {f.pack ? (
                      <Image src={f.pack} alt="" fill sizes="(min-width: 640px) 20vw, 45vw" className="object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:rotate-[-4deg]" />
                    ) : (
                      <Image src={f.compositionSmall!} alt="" fill sizes="(min-width: 640px) 20vw, 45vw" className="object-cover object-right [mask-image:linear-gradient(to_right,transparent_0%,transparent_16%,#000_34%)]" />
                    )}
                  </span>
                  <span className="t-display mt-5 text-[clamp(1.3rem,1.8vw,1.8rem)]">{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OtherUniverses current="/le-jus" />
    </>
  );
}
