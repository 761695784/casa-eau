import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Product3D } from "@/components/three/Product3D";
import { OtherUniverses } from "@/components/products/OtherUniverses";
import { flavours, getFlavour } from "@/data/products";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return flavours.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/le-jus/[slug]">): Promise<Metadata> {
  const f = getFlavour((await params).slug);
  return f ? pageMetadata(`Le Jus ${f.name}`, f.description, f.composition ?? f.pack) : {};
}

export default async function Page({ params }: PageProps<"/le-jus/[slug]">) {
  const { slug } = await params;
  const f = getFlavour(slug);
  if (!f) notFound();
  const dark = f.colors.ink === "#F3F8F5";
  const others = flavours.filter((x) => x.slug !== f.slug);

  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ background: `radial-gradient(90% 80% at 70% 50%, ${f.colors.accent}33 0%, ${f.colors.background} 65%)`, color: f.colors.ink }}
        data-nav-theme={dark ? "dark" : "light"}
        aria-labelledby="fiche-title"
      >
        <div className="shell grid gap-8 pb-[clamp(48px,8vh,100px)] pt-[calc(var(--header-h)+clamp(32px,6vh,72px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Breadcrumbs dark={dark} items={[{ label: "Le Jus", href: "/le-jus" }, { label: f.name }]} />
            {f.packLabel && f.packLabel !== f.name && <p className="t-small mt-8 font-semibold opacity-80">{f.packLabel}</p>}
            <h1 id="fiche-title" className="t-display fs-hero mt-2 max-w-[9ch]">{f.name}</h1>
            <p className="t-lead fs-lead mt-6 max-w-[38ch] opacity-90">{f.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/le-jus" className="btn btn-primary">Toutes les saveurs</Link>
              <Link href="/professionnels/devenir-distributeur" className="btn btn-ghost">Distribuer Le Jus</Link>
            </div>
          </div>
          <div className="relative mx-auto h-[60svh] w-full max-w-[520px] lg:h-[78svh]">
            {f.pack ? (
              <Product3D
                model={{ kind: "brick", src: f.pack, side: f.brickSide, aspect: 0.338 }}
                fallback={{ src: f.pack, alt: `Brique Casamançaise Le Jus ${f.name}`, w: 365, h: 1081 }}
                followPointer
                className="h-full w-full"
                cameraZ={6}
              />
            ) : (
              <Image
                src={f.composition!}
                alt={`Composition officielle Casamançaise Le Jus ${f.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-contain [mask-image:linear-gradient(to_right,transparent_0%,transparent_14%,#000_30%)]"
              />
            )}
          </div>
        </div>
      </section>

      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="fiche-details">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 id="fiche-details" className="t-display fs-2">Dans la brique</h2>
            <dl className="mt-10 grid gap-7">
              <div className="border-l-[3px] pl-5" style={{ borderColor: f.colors.accent }}>
                <dt className="font-bold">Format</dt>
                <dd className="mt-1 text-foret/80">Brique de {f.formats.join(", ")}</dd>
              </div>
              {f.fruitContent && (
                <div className="border-l-[3px] pl-5" style={{ borderColor: f.colors.accent }}>
                  <dt className="font-bold">Teneur en fruits</dt>
                  <dd className="mt-1 text-foret/80">{f.fruitContent}</dd>
                </div>
              )}
              <div className="border-l-[3px] pl-5" style={{ borderColor: f.colors.accent }}>
                <dt className="font-bold">Ingrédients</dt>
                <dd className="mt-1 max-w-[60ch] text-foret/80">{f.ingredients ?? "En attente des informations officielles."}</dd>
              </div>
            </dl>
          </div>
          <div>
            {f.nutrition ? (
              <table className="w-full text-[1rem]">
                <caption className="t-title mb-4 text-left text-[1.5rem]">
                  Valeurs nutritionnelles
                  <span className="t-small mt-1 block font-normal text-foret/75">Pour 100 ml, telles que publiées par la marque</span>
                </caption>
                <tbody>
                  {f.nutrition.map((n) => (
                    <tr key={n.label} className="border-t border-foret/15">
                      <th scope="row" className="py-3 text-left font-normal">{n.label}</th>
                      <td className="py-3 text-right font-semibold">{n.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="rounded-[18px_26px_20px_24px] bg-menthe px-6 py-5 text-foret/80">Valeurs nutritionnelles non publiées à ce jour.</p>
            )}
            {f.composition && f.pack && (
              <div className="relative mt-10 aspect-[1120/1080] overflow-hidden rounded-[30px_44px_32px_40px]" style={{ background: f.colors.background }}>
                <Image src={f.composition} alt={`Composition officielle ${f.name} : la brique et ses fruits`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover [mask-image:linear-gradient(to_right,transparent_0%,transparent_14%,#000_30%)]" />
              </div>
            )}
          </div>
        </div>
      </section>

      <nav aria-labelledby="autres-saveurs" className="bg-[#FFF3C4] py-[clamp(64px,10vh,110px)] text-foret" data-nav-theme="light">
        <div className="shell">
          <h2 id="autres-saveurs" className="t-display fs-3">Les autres saveurs</h2>
          <ul className="mt-8 flex gap-3 overflow-x-auto pb-3">
            {others.map((o) => (
              <li key={o.slug} className="shrink-0">
                <Link href={`/le-jus/${o.slug}`} className="flex min-h-12 items-center gap-3 rounded-full px-5 font-semibold transition-transform hover:-translate-y-0.5" style={{ background: o.colors.background, color: o.colors.ink }}>
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <OtherUniverses current="/le-jus" />
    </>
  );
}
