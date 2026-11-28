"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { lockScroll } from "@/lib/animations/lenis-store";

type Theme = "light" | "dark";

/**
 * Barre de navigation : transparente sur les scènes, opaque au scroll,
 * s'adapte au fond (data-nav-theme) et se retire au scroll descendant.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("light");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const megaButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // Fermer les menus au changement de route (ajustement d'état pendant le rendu).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 80);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
      const stack = document.elementsFromPoint(window.innerWidth / 2, 36);
      for (const el of stack) {
        if (headerRef.current?.contains(el)) continue;
        const owner = (el as HTMLElement).closest<HTMLElement>("[data-nav-theme]");
        if (owner) {
          setTheme(owner.dataset.navTheme === "dark" ? "dark" : "light");
          break;
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    lockScroll(mobileOpen);
    return () => lockScroll(false);
  }, [mobileOpen]);

  const closeMega = useCallback((returnFocus = false) => {
    setMegaOpen(false);
    if (returnFocus) megaButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMega(true);
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMega();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen, closeMega]);

  const solid = scrolled || megaOpen;
  const onDark = theme === "dark" && !megaOpen;
  const ink = onDark ? "text-ecume" : "text-foret";
  const surface = solid ? (onDark ? "bg-foret/80 backdrop-blur-md" : "bg-ecume/88 backdrop-blur-md") : "bg-transparent";

  const hoverOpen = (open: boolean) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMegaOpen(open), open ? 90 : 220);
  };

  return (
    <>
      <a
        href="#contenu"
        className="sr-only-focusable fixed left-4 top-4 z-[60] rounded-md bg-soleil px-4 py-3 font-semibold text-foret"
      >
        Aller au contenu
      </a>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 pt-[var(--safe-top)] transition-[transform,background-color] duration-500 ease-[var(--ease-expo)] ${surface} ${ink} ${
          hidden && !megaOpen && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        }`}
        onMouseLeave={() => hoverOpen(false)}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 flex shrink-0 items-center" aria-label="La Casamançaise — accueil">
            <Image
              src="/assets/branding/logo-casamancaise.webp"
              alt=""
              width={640}
              height={647}
              priority
              className="h-12 w-auto sm:h-[54px]"
              sizes="60px"
            />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            <Link href="/" className="link-stroke px-3" aria-current={pathname === "/" ? "page" : undefined} onMouseEnter={() => hoverOpen(false)}>
              Accueil
            </Link>
            <button
              ref={megaButtonRef}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-produits"
              onClick={() => setMegaOpen((v) => !v)}
              onMouseEnter={() => hoverOpen(true)}
              className="link-stroke px-3"
            >
              Nos produits
              <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}>
                <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-stroke px-3"
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                onMouseEnter={() => hoverOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/professionnels" className={`btn hidden !min-h-[44px] !px-5 text-[0.95rem] sm:inline-flex ${onDark ? "btn-sun" : "btn-primary"}`}>
              Espace professionnel
            </Link>
            <button
              type="button"
              className="flex h-11 items-center gap-3 rounded-full px-3 font-semibold lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              onClick={() => setMobileOpen(true)}
            >
              <span>Menu</span>
              <span aria-hidden className="flex w-6 flex-col gap-[5px]">
                <span className="h-[2px] w-full rounded bg-current" />
                <span className="h-[2px] w-2/3 rounded bg-current" />
              </span>
            </button>
          </div>
        </div>

        <MegaMenu id="mega-produits" open={megaOpen} onNavigate={() => closeMega()} onMouseEnter={() => hoverOpen(true)} />
      </header>

      <MobileMenu id="menu-mobile" open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
