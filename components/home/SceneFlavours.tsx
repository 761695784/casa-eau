"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/animations/gsap";
import { flavours } from "@/data/products";
import { scrollToTarget } from "@/lib/animations/lenis-store";

/** Les 7 saveurs mises en scène dans l'animation officielle (Mangue n'y figure pas). */
const staged = flavours.filter((f) => f.composition);
const sprites = [
  { src: "/assets/sprites/deco-a.webp", w: 230, h: 248, cls: "left-[6%] top-[14%] w-[9vw]", to: { x: "-6vw", y: "-8vh", r: -24 } },
  { src: "/assets/sprites/deco-b.webp", w: 191, h: 130, cls: "left-[38%] top-[8%] w-[8vw]", to: { x: "4vw", y: "-10vh", r: 30 } },
  { src: "/assets/sprites/deco-c.webp", w: 189, h: 129, cls: "left-[14%] bottom-[12%] w-[7vw]", to: { x: "-4vw", y: "10vh", r: -40 } },
  { src: "/assets/sprites/deco-d.webp", w: 152, h: 150, cls: "left-[44%] bottom-[16%] w-[7vw]", to: { x: "6vw", y: "12vh", r: 50 } },
];

/**
 * A05 — Explosion de saveurs.
 * Desktop : scène épinglée ; le fond prend la couleur exacte relevée dans l'animation officielle
 * de chaque saveur, la composition officielle (brique + fruits) entre par la droite.
 * Mobile : carrousel horizontal natif avec scroll-snap.
 */
export function SceneFlavours() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".a05-panel");
        const images = gsap.utils.toArray<HTMLElement>(".a05-image");
        gsap.fromTo(
          ".a05-mint",
          { opacity: 1 },
          { opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true } },
        );
        gsap.set(panels, { autoAlpha: 0 });
        gsap.set(images, { autoAlpha: 0, xPercent: 18, rotate: 4 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${(staged.length + 1) * window.innerHeight * 0.75}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.round(self.progress * staged.length) - 1;
              setActive((prev) => (prev === i ? prev : i));
            },
          },
        });
        st.current = tl.scrollTrigger ?? null;

        // Intro : l'explosion. Pendant l'entrée de la scène, les fruits de la charte jaillissent
        // et le logo Le Jus apparaît ; tout est en place quand la scène s'épingle.
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", end: "top top", scrub: 0.6 } })
          .fromTo(".a05-sprite", { scale: 0.2, xPercent: 120, yPercent: 60, rotate: -30, opacity: 0 }, { scale: 1, xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, stagger: 0.06, ease: "back.out(1.4)" }, 0)
          .fromTo(".a05-intro-logo", { scale: 0.6, rotate: -8, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: "back.out(1.5)" }, 0.1);
        tl.addLabel("intro");

        staged.forEach((f, i) => {
          const label = `f${i}`;
          tl.addLabel(label, i + 1);
          tl.to(".a05-bg", { backgroundColor: f.colors.background, duration: 0.6 }, label + "-=0.6");
          tl.to(".a05-ink", { color: f.colors.ink, duration: 0.6 }, label + "-=0.6");
          if (i === 0) {
            tl.to(".a05-intro", { autoAlpha: 0, y: -40, duration: 0.5 }, label + "-=0.6");
            tl.to(".a05-sprites", { autoAlpha: 0, duration: 0.5 }, label + "-=0.6");
            sprites.forEach((s, k) => {
              tl.to(`.a05-sprite-${k}`, { x: s.to.x, y: s.to.y, duration: 0.6 }, label + "-=0.6");
            });
          } else {
            tl.to(panels[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, label + "-=0.6");
            tl.to(images[i - 1], { autoAlpha: 0, xPercent: -26, rotate: -6, duration: 0.35, ease: "power2.in" }, label + "-=0.6");
          }
          tl.fromTo(panels[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45 }, label + "-=0.3");
          tl.to(images[i], { autoAlpha: 1, xPercent: 0, rotate: 0, duration: 0.5, ease: "power3.out" }, label + "-=0.28");
        });
        tl.addLabel("end", staged.length + 0.3);
      });
    },
    { scope: root },
  );

  const goTo = (index: number) => {
    const trigger = st.current;
    if (!trigger) return;
    const y = trigger.start + ((index + 1) / staged.length) * (trigger.end - trigger.start);
    scrollToTarget(y);
  };

  return (
    <section ref={root} className="relative overflow-hidden" data-nav-theme="light" aria-labelledby="a05-title">
      {/* ---------- Desktop : scène épinglée ---------- */}
      <div className="a05-bg a05-ink relative hidden h-svh bg-[#FFE45C] text-foret lg:block lg:motion-reduce:hidden">
        <div aria-hidden className="a05-mint pointer-events-none absolute inset-0 z-20 bg-menthe" />
        {staged.map((f, i) => (
          <div key={f.slug} className="a05-image pointer-events-none absolute bottom-0 right-0 top-0 aspect-[1120/1080] max-w-[66vw] opacity-0">
            <Image
              src={f.composition!}
              alt={`Composition officielle : brique Casamançaise Le Jus ${f.name} et ses ingrédients`}
              fill
              sizes="66vw"
              className="object-cover object-left [mask-image:linear-gradient(to_right,transparent_0%,transparent_16%,#000_32%)]"
              priority={i === 0}
            />
          </div>
        ))}

        <div aria-hidden className="a05-sprites pointer-events-none absolute inset-0">
          {sprites.map((s, k) => (
            <div key={s.src} className={`a05-sprite a05-sprite-${k} absolute opacity-0 ${s.cls}`}>
              <Image src={s.src} alt="" width={s.w} height={s.h} sizes="10vw" className="h-auto w-full" />
            </div>
          ))}
        </div>

        <div className="shell relative z-10 flex h-full items-center">
          <div className="a05-intro max-w-[36rem]">
            <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} className="a05-intro-logo h-auto w-[min(300px,24vw)]" />
            <h2 id="a05-title" className="t-display fs-1 mt-8">Explosion de saveurs</h2>
            <p className="t-lead fs-lead mt-6 max-w-[32ch]">Le jus au goût du terroir. Huit saveurs, des fruits de chez nous, tey mu neex.</p>
          </div>

          {staged.map((f, i) => (
            <article key={f.slug} className="a05-panel absolute left-[var(--gutter)] top-1/2 w-[min(34vw,32rem)] -translate-y-1/2 opacity-0" aria-hidden={active !== i}>
              <p className="t-title text-[1.4rem] opacity-80">Le Jus</p>
              <h3 className="t-display mt-2 text-[clamp(3.6rem,7.4vw,8rem)]">{f.name}</h3>
              <p className="t-lead fs-lead mt-6 max-w-[30ch]">{f.description}</p>
              {f.fruitContent && <p className="t-small mt-3 opacity-80">Teneur en fruits : {f.fruitContent}</p>}
              <Link href={`/le-jus/${f.slug}`} tabIndex={active === i ? 0 : -1} className="link-stroke mt-8">
                Découvrir {f.name}
              </Link>
            </article>
          ))}
        </div>

        <nav aria-label="Saveurs Le Jus" className="shell absolute inset-x-0 bottom-8 z-10 flex flex-wrap gap-x-5 gap-y-1">
          {staged.map((f, i) => (
            <button
              key={f.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active === i ? "true" : undefined}
              className={`relative min-h-11 text-[0.95rem] font-semibold transition-opacity ${active === i ? "opacity-100" : "opacity-55 hover:opacity-90"}`}
            >
              {f.name}
              <span aria-hidden className={`absolute inset-x-0 bottom-1.5 h-[3px] origin-left rounded bg-current transition-transform duration-500 ${active === i ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
          <Link href="/le-jus/mangue" className="min-h-11 py-2.5 text-[0.95rem] font-semibold opacity-55 hover:opacity-90">Mangue</Link>
        </nav>
      </div>

      {/* ---------- Mobile / mouvement réduit : carrousel natif ---------- */}
      <div className="bg-[#FFE45C] text-foret lg:hidden lg:motion-reduce:block">
        <div className="shell pb-6 pt-24">
          <Image src="/assets/branding/le-jus-logo.webp" alt="Casamançaise Le Jus" width={500} height={356} className="h-auto w-40" />
          <h2 className="t-display fs-1 mt-6">Explosion de saveurs</h2>
          <p className="t-lead fs-lead mt-4 max-w-[32ch]">Le jus au goût du terroir. Huit saveurs, des fruits de chez nous.</p>
          <p className="t-small mt-3 opacity-70">Faites glisser pour parcourir les saveurs.</p>
        </div>
        <ul className="flex snap-x snap-mandatory gap-0 overflow-x-auto overscroll-x-contain [scrollbar-width:none]" aria-label="Saveurs Le Jus">
          {staged.map((f) => (
            <li key={f.slug} className="w-[88vw] shrink-0 snap-start lg:w-[42vw]" style={{ background: f.colors.background, color: f.colors.ink }}>
              <div className="relative aspect-[1120/1080] w-full">
                <Image src={f.compositionSmall!} alt={`Brique Casamançaise Le Jus ${f.name} et ses ingrédients`} fill sizes="88vw" className="object-cover [mask-image:linear-gradient(to_right,transparent_0%,transparent_14%,#000_30%)]" />
              </div>
              <div className="px-6 pb-10 pt-4">
                <h3 className="t-display text-[3.2rem]">{f.name}</h3>
                <p className="mt-3 max-w-[32ch]">{f.description}</p>
                <Link href={`/le-jus/${f.slug}`} className="link-stroke mt-4">Découvrir {f.name}</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
