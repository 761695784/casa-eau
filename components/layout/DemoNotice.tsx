/** Mention permanente : concept non officiel. Ne pas supprimer pendant la démonstration. */
export function DemoNotice() {
  return (
    <p
      className="fixed bottom-[calc(12px+var(--safe-bottom))] left-3 z-40 max-w-[calc(100vw-24px)] rounded-full bg-foret/85 px-3.5 py-1.5 text-[0.75rem] leading-tight text-ecume backdrop-blur-sm sm:left-5"
      style={{ fontVariationSettings: '"opsz" 12, "wdth" 92' }}
    >
      <span className="sm:hidden">Concept non officiel · Majeli Connect</span>
      <span className="hidden sm:inline">Concept non officiel proposé par Majeli Connect · non affilié à la SODECA</span>
    </p>
  );
}
