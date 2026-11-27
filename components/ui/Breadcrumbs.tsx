import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

/** Fil d'Ariane accessible. */
export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9rem] ${dark ? "text-ecume/85" : "text-foret/85"}`}>
        <li>
          <Link href="/" className="hover:underline">Accueil</Link>
        </li>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {c.href && i < items.length - 1 ? (
              <Link href={c.href} className="hover:underline">{c.label}</Link>
            ) : (
              <span aria-current="page" className={dark ? "text-ecume" : "text-foret"}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
