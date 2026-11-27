import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { qhseCommitments } from "@/data/people";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Politique QHSE", "Les sept engagements qualité, hygiène, sécurité et environnement de la SODECA.");

export default function Page() {
  return (
    <>
      <PageHeader
        theme="dark"
        title="Politique QHSE"
        intro="Qualité, hygiène, sécurité, environnement : sept engagements pris par la direction de la SODECA."
        crumbs={[{ label: "Le groupe", href: "/groupe" }, { label: "Politique QHSE" }]}
      />
      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="engagements-qhse">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="engagements-qhse" className="t-display fs-2 max-w-[12ch]">Nos sept engagements</h2>
            <p className="t-lead mt-5 max-w-[40ch] text-[1.1rem] text-foret/80">
              Le système de management de la SODECA s&apos;appuie sur la norme ISO 22000, en intégrant progressivement les exigences d&apos;ISO 9001.
            </p>
            <Link href="/groupe/notre-savoir-faire" className="link-stroke mt-8">Notre savoir-faire</Link>
          </div>
          <ol className="grid gap-3">
            {qhseCommitments.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.04} className="grid grid-cols-[56px_1fr] items-center gap-4 rounded-[18px_28px_20px_24px] bg-menthe px-6 py-5">
                <span className="t-display text-[2.4rem] leading-none text-casa">{i + 1}</span>
                <span className="text-[1.08rem]">{c}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
