import { Info } from "lucide-react";

/** Rappel explicite qu'un service ou un contenu est une proposition de démonstration. */
export function DemoBadge({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex max-w-[60ch] items-start gap-3 rounded-2xl px-4 py-3 text-[0.95rem] ${dark ? "bg-soleil/15 text-ecume" : "bg-soleil/25 text-foret"}`}>
      <Info aria-hidden size={18} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
