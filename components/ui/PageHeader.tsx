import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface Props {
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  theme?: "light" | "dark" | "menthe" | "ciel";
  image?: { src: string; alt: string; aspect?: string };
  children?: ReactNode;
}

const themes = {
  light: { bg: "bg-ecume", ink: "text-foret", nav: "light" },
  menthe: { bg: "bg-menthe", ink: "text-foret", nav: "light" },
  ciel: { bg: "bg-ciel", ink: "text-foret", nav: "light" },
  dark: { bg: "bg-foret", ink: "text-ecume", nav: "dark" },
} as const;

/** En-tête éditorial des pages institutionnelles : grand titre, chapô, image optionnelle. */
export function PageHeader({ title, intro, crumbs, theme = "light", image, children }: Props) {
  const t = themes[theme];
  return (
    <header className={`relative overflow-hidden ${t.bg} ${t.ink}`} data-nav-theme={t.nav}>
      <div className={`shell relative z-10 grid gap-10 pb-[clamp(56px,9vh,110px)] pt-[calc(var(--header-h)+clamp(48px,9vh,110px))] ${image ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end" : ""}`}>
        <div>
          <Breadcrumbs items={crumbs} dark={theme === "dark"} />
          <h1 className="t-display fs-1 mt-6 max-w-[14ch]">{title}</h1>
          {intro && <div className="t-lead fs-lead mt-6 max-w-[46ch] opacity-90">{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[26px_40px_28px_36px]" style={image.aspect ? { aspectRatio: image.aspect } : undefined}>
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </header>
  );
}
