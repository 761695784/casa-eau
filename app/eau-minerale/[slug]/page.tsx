import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OtherUniverses } from "@/components/products/OtherUniverses";
import { fr, getWaterFormat, mineralComposition, waterFormats } from "@/data/products";
import { originFacts } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

const campaigns: Record<string, { src: string; alt: string }> = {
  "1-l": { src: "/assets/images/campagnes/eau-1l.webp", alt: "Visuel de campagne La Casamançaise 1 L « L'élégante »" },
  "1-5-l": { src: "/assets/images/campagnes/eau-1-5l.webp", alt: "Visuel de campagne La Casamançaise 1,5 L « L'incontournable »" },
  "10-l": { src: "/assets/images/campagnes/eau-10l.webp", alt: "Visuel de campagne La Casamançaise 10 L « La généreuse »" },
};

export function generateStaticParams() {
  return waterFormats.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eau-minerale/[slug]">): Promise<Metadata> {
  const f = getWaterFormat((await params).slug);
  return f ? pageMetadata(f.name, `${f.name}, « ${f.tagline} » : l'eau minérale naturelle puisée à Boucotte Diembéring.`, f.poster) : {};
}

export default async function Page({ params }: PageProps<"/eau-minerale/[slug]">) {
  const { slug } = await params;
  const f = getWaterFormat(slug);
  if (!f) notFound();
  const i = waterFormats.indexOf(f);
  const prev = waterFormats[i - 1];
  const next = waterFormats[i + 1];
  const campaign = campaigns[f.slug];

  return (
    <>
      <section className="relative overflow-hidden bg-ecume text-foret" data-nav-theme="light" aria-labelledby="fiche-title">
        <div className="shell grid gap-10 pb-[clamp(56px,10vh,120px)] pt-[calc(var(--header-h)+clamp(32px,6vh,72px))] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <Breadcrumbs items={[{ label: "Eau minérale", href: "/eau-minerale" }, { label: f.capacity }]} />
            <p className="t-display mt-8 text-[clamp(5rem,15vw,13rem)] leading-[0.8] text-casa" aria-hidden>{f.capacity}</p>
            <h1 id="fiche-title" className="t-title mt-4 text-[clamp(2rem,3.4vw,3rem)]">
              {f.tagline}
              <span className="sr-only"> — {f.name}</span>
            </h1>
            <p className="t-lead fs-lead mt-5 max-w-[36ch] text-foret/85">
              {f.name}. Eau minérale naturelle puisée à {originFacts.place}, naturellement filtrée par plusieurs couches de sable fin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/professionnels/devenir-distributeur" className="btn btn-primary">Devenir distributeur</Link>
              <Link href="/eau-minerale" className="btn btn-ghost">Tous les formats</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[640px] overflow-hidden rounded-[28px_44px_30px_40px] bg-[#010a05]">
            {f.video ? (
              <AutoVideo src={f.video} poster={f.poster!} alt={`Film officiel du format ${f.capacity}, « ${f.tagline} »`} className="h-full w-full object-cover" />
            ) : (
              <Image src={f.image!} alt={`Bouteille ${f.name}, photo de la marque`} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            )}
          </div>
        </div>
      </section>

      <section className="bg-menthe py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="fiche-infos">
        <div className={`shell grid gap-12 ${campaign ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center" : ""}`}>
          <div>
            <h2 id="fiche-infos" className="t-display fs-2 max-w-[14ch]">La même eau, à chaque format.</h2>
            <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <div><dt className="font-bold">Contenance</dt><dd className="mt-1 text-foret/80">{f.capacity}</dd></div>
              <div><dt className="font-bold">Signature</dt><dd className="mt-1 text-foret/80">« {f.tagline} »</dd></div>
              <div><dt className="font-bold">Origine</dt><dd className="mt-1 text-foret/80">{originFacts.place}, {originFacts.region}</dd></div>
              <div><dt className="font-bold">Filtration</dt><dd className="mt-1 text-foret/80">Naturelle, par plusieurs couches de sable fin</dd></div>
            </dl>
            <div className="mt-10 rounded-[20px_30px_22px_28px] bg-ecume p-6">
              <p className="font-bold">Composition (mg/l, d&apos;après l&apos;étiquette)</p>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.98rem] sm:grid-cols-4">
                {mineralComposition.rows.map((r) => (
                  <div key={r.label} className="flex justify-between gap-2 border-b border-foret/10 py-1">
                    <dt className="text-foret/80">{r.label}</dt>
                    <dd className="font-semibold">{fr(r.value)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.98rem]">
                {mineralComposition.dryResidue.label} : <strong>{fr(mineralComposition.dryResidue.value)} mg/l</strong>
              </p>
            </div>
          </div>
          {campaign && (
            <div className="relative aspect-square w-full overflow-hidden rounded-[40px_26px_36px_28px]">
              <Image src={campaign.src} alt={campaign.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      <nav aria-label="Autres formats" className="bg-ecume text-foret" data-nav-theme="light">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-10">
          {prev ? (
            <Link href={`/eau-minerale/${prev.slug}`} className="btn btn-ghost"><ArrowLeft aria-hidden size={18} /> {prev.capacity} · {prev.tagline}</Link>
          ) : <span />}
          {next ? (
            <Link href={`/eau-minerale/${next.slug}`} className="btn btn-ghost">{next.capacity} · {next.tagline} <ArrowRight aria-hidden size={18} /></Link>
          ) : <span />}
        </div>
      </nav>

      <OtherUniverses current="/eau-minerale" />
    </>
  );
}
