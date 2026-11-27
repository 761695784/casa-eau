import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  intro: string;
  phase: 4 | 5;
  /** Contenus vérifiés déjà prêts pour cette page. */
  ready?: string[];
  image?: { src: string; alt: string; w: number; h: number };
  related?: { label: string; href: string }[];
  note?: string;
}

/**
 * Page d'attente des phases 4 et 5 : la route existe déjà (aucun lien cassé),
 * avec les contenus vérifiés qui y seront développés.
 */
export function PagePreview({ title, intro, phase, ready = [], image, related = [], note }: Props) {
  return (
    <section className="relative min-h-svh bg-ecume pb-28 pt-[calc(var(--header-h)+10vh)]" data-nav-theme="light">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
        <div>
          <p className="t-small inline-flex rounded-full bg-menthe px-3 py-1 text-foret/80">
            En préparation · phase {phase}, après validation de l&apos;accueil
          </p>
          <h1 className="t-display fs-1 mt-6 max-w-[14ch]">{title}</h1>
          <p className="t-lead fs-lead mt-6 max-w-[46ch] text-foret/85">{intro}</p>
          {note && <p className="t-small mt-4 max-w-[52ch] text-foret/65">{note}</p>}

          {ready.length > 0 && (
            <div className="mt-12">
              <h2 className="t-title text-[1.5rem]">Contenus vérifiés déjà rassemblés</h2>
              <ul className="mt-5 grid max-w-[56ch] gap-3">
                {ready.map((r) => (
                  <li key={r} className="grid grid-cols-[18px_1fr] gap-3">
                    <span aria-hidden className="mt-[0.7em] h-[3px] w-[14px] rounded bg-soleil" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Retour à l&apos;accueil</Link>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="link-stroke px-2">{r.label}</Link>
            ))}
          </div>
        </div>
        {image && (
          <div className="relative mx-auto w-full max-w-[460px]">
            <Image src={image.src} alt={image.alt} width={image.w} height={image.h} sizes="(min-width: 1024px) 40vw, 90vw" className="h-auto max-h-[70svh] w-full object-contain" />
          </div>
        )}
      </div>
    </section>
  );
}
