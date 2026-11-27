import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { productUniverses } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Nos produits",
  "Eau minérale naturelle, eau gazeuse et Casamançaise Le Jus : les produits de la Casamançaise.",
);

const looks = [
  { bg: "bg-foret", ink: "text-ecume", nav: "dark", cta: "Découvrir l'eau minérale" },
  { bg: "bg-menthe", ink: "text-foret", nav: "light", cta: "Découvrir l'eau gazeuse" },
  { bg: "bg-[#FA9F01]", ink: "text-foret", nav: "light", cta: "Découvrir Le Jus" },
] as const;

export default function Page() {
  return (
    <>
      <PageHeader
        title="Nos produits"
        intro="Trois univers nés en Casamance : l'eau minérale naturelle, La Gazeuse et Casamançaise Le Jus."
        crumbs={[{ label: "Nos produits" }]}
      />
      {productUniverses.map((u, i) => {
        const l = looks[i];
        return (
          <section key={u.href} className={`${l.bg} ${l.ink} overflow-hidden`} data-nav-theme={l.nav} aria-labelledby={`u-${i}`}>
            <div className={`shell grid items-center gap-10 py-[clamp(64px,10vh,120px)] lg:grid-cols-2`}>
              <div className={i % 2 ? "lg:order-2" : ""}>
                <h2 id={`u-${i}`} className="t-display fs-1">{u.label}</h2>
                <p className="t-lead fs-lead mt-5 max-w-[34ch] opacity-90">{u.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {u.links.map((k) => (
                    <li key={k.href}>
                      <Link href={k.href} className="inline-flex min-h-11 items-center rounded-full bg-current/10 px-4 font-semibold transition-colors hover:bg-current/20">
                        {k.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={u.href} className={`btn mt-9 ${l.nav === "dark" ? "btn-sun" : "btn-primary"}`}>
                  {l.cta} <ArrowRight aria-hidden size={18} />
                </Link>
              </div>
              <div className="relative mx-auto h-[min(64svh,620px)] w-full max-w-[420px]">
                <Image src={u.image} alt={u.imageAlt} fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.25)]" />
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
