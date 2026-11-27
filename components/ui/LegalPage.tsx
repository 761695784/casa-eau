import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

/** Gabarit des pages juridiques : colonne de lecture confortable. */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} crumbs={[{ label: title }]} />
      <section className="bg-ecume pb-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light">
        <div className="legal shell max-w-[820px] [&_h2]:mt-12 [&_h2]:text-[1.6rem] [&_p]:mt-3 [&_p]:text-[1.05rem] [&_p]:leading-relaxed [&_p]:text-foret/85 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1 [&_a]:underline">
          {children}
        </div>
      </section>
    </>
  );
}
