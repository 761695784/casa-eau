import type { ReactNode } from "react";

/** Titre de section : grand titre condensé + texte d'appui optionnel aligné à droite. */
export function SectionTitle({ title, children, id, light = false }: { title: string; children?: ReactNode; id?: string; light?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
      <h2 id={id} className="t-display fs-2 max-w-[16ch]">{title}</h2>
      {children && <div className={`t-lead max-w-[46ch] text-[1.1rem] lg:justify-self-end ${light ? "text-ecume/85" : "text-foret/80"}`}>{children}</div>}
    </div>
  );
}
