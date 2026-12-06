"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Repeat } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { voicePoster, voices, voicesIntro, type VoiceTeam } from "@/data/people";

type Episode = { name: string; role: string; line: string; video: string; team?: VoiceTeam };
const episodes: Episode[] = [{ name: voicesIntro.title, role: "La SODECA", line: voicesIntro.line, video: voicesIntro.video }, ...voices];
const teams: ("Tous" | VoiceTeam)[] = ["Tous", "Sur le terrain", "Logistique et production", "Qualité et technique", "Fonctions support"];

/** Barres d'onde sonore : hauteurs fixes (pas de hasard au rendu), animées en CSS. */
function Waveform({ bars = 72, className = "" }: { bars?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-between gap-[3px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => {
        const h = 18 + Math.abs(Math.sin(i * 0.47) * 52 + Math.sin(i * 1.31) * 26);
        return (
          <span
            key={i}
            className="vw-bar block w-full max-w-[7px] rounded-full bg-current"
            style={{ height: `${Math.min(100, h)}%`, animationDelay: `${(i % 12) * -0.11}s`, animationDuration: `${1.1 + (i % 5) * 0.17}s` }}
          />
        );
      })}
    </div>
  );
}

export function VoixDeLeau() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [team, setTeam] = useState<(typeof teams)[number]>("Tous");
  const video = useRef<HTMLVideoElement>(null);
  const theater = useRef<HTMLElement>(null);
  const ep = episodes[index];

  const list = useMemo(() => episodes.map((e, i) => ({ ...e, i })).filter((e) => team === "Tous" || e.team === team), [team]);

  const go = (i: number, play = true) => {
    setIndex((i + episodes.length) % episodes.length);
    setFailed(false);
    setPlaying(play);
  };

  // Lecture déclenchée par un geste de l'utilisateur ; la vidéo n'est jamais chargée avant.
  useEffect(() => {
    const v = video.current;
    if (!v || !playing) return;
    v.play().catch(() => setPlaying(false));
  }, [index, playing]);

  const select = (i: number) => {
    go(i);
    theater.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* En-tête */}
      <header className="relative overflow-hidden bg-foret-900 text-ecume" data-nav-theme="dark">
        <Waveform className="vw-hero absolute inset-x-[-2%] top-1/2 h-[46%] -translate-y-1/2 text-casa/45" bars={96} />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent,rgba(1,10,5,0.85))]" />
        <div className="shell relative flex min-h-[min(92svh,900px)] flex-col justify-between pb-12 pt-[calc(var(--header-h)+28px)]">
          <Breadcrumbs dark items={[{ label: "Le groupe", href: "/groupe" }, { label: "La voix de l'eau" }]} />
          <div className="py-10 text-center">
            <p className="vw-rise text-[clamp(1rem,1.4vw,1.2rem)] font-semibold text-soleil">Série vidéo · décembre 2023</p>
            <h1 className="t-display vw-rise mx-auto mt-4 max-w-[12ch] text-[clamp(3.6rem,11vw,10.5rem)] leading-[0.82]" style={{ animationDelay: "0.1s" }}>
              La voix de l&apos;eau
            </h1>
            <p className="vw-rise mx-auto mt-7 max-w-[52ch] text-[clamp(1.05rem,1.5vw,1.3rem)] text-ecume/85" style={{ animationDelay: "0.25s" }}>
              Un collaborateur par jour, en compte à rebours jusqu&apos;à Noël : magasiniers, promoteurs, contrôleurs qualité, chefs de quai racontent leur métier. Ce sont eux, la voix de l&apos;eau.
            </p>
            <div className="vw-rise mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "0.4s" }}>
              <button type="button" onClick={() => select(0)} className="btn btn-sun">
                <Play aria-hidden size={18} fill="currentColor" /> Lancer la série
              </button>
              <a href="#portraits" className="btn btn-ghost text-ecume">Voir les portraits</a>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-ecume/15 pt-6 text-center">
            {[
              ["24", "collaborateurs"],
              ["25", "vidéos"],
              ["1 par jour", "jusqu'à Noël 2023"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="t-display text-[clamp(1.6rem,3.4vw,3rem)] leading-none">{v}</dd>
                <dd className="mt-1 text-[0.9rem] text-ecume/65">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Salle de projection */}
      <section ref={theater} className="scroll-mt-[var(--header-h)] bg-[#010a05] py-[clamp(56px,9vh,110px)] text-ecume" data-nav-theme="dark" aria-label="Lecteur de la série">
        <div className="shell grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[28px_44px_30px_40px] bg-foret-900 shadow-[0_40px_120px_-30px_rgba(43,168,74,0.45)]">
            {playing && !failed ? (
              <video
                key={ep.video}
                ref={video}
                src={ep.video}
                poster={voicePoster(ep.video)}
                controls
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full bg-black object-contain"
                onEnded={() => autoNext && go(index + 1)}
                onError={() => setFailed(true)}
              >
                <track kind="captions" />
              </video>
            ) : (
              <button type="button" onClick={() => go(index)} className="group absolute inset-0 flex flex-col justify-between p-7 text-left" aria-label={`Lire : ${ep.name}`}>
                <Image key={ep.video} src={voicePoster(ep.video)} alt="" fill sizes="(min-width: 1024px) 520px, 90vw" className="vw-cover object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,10,5,0.55)_0%,rgba(1,10,5,0.05)_35%,rgba(1,10,5,0.15)_60%,rgba(1,10,5,0.85)_100%)]" />
                <Waveform className="absolute inset-x-6 bottom-[24%] h-[14%] text-soleil/55" bars={48} />
                <span className="relative text-[0.95rem] text-ecume/60">Épisode {index + 1} / {episodes.length}</span>
                <span className="relative grid place-items-center">
                  <span className="grid size-24 place-items-center rounded-full bg-soleil text-foret shadow-[0_0_0_14px_rgba(255,198,0,0.15)] transition-transform duration-300 group-hover:scale-110">
                    <Play aria-hidden size={38} fill="currentColor" className="translate-x-0.5" />
                  </span>
                </span>
                <span className="relative">
                  <span className="t-display block text-[clamp(2rem,3vw,2.8rem)] leading-[0.92]">{ep.name}</span>
                  <span className="mt-1 block text-ecume/70">{ep.role}</span>
                </span>
              </button>
            )}
            {failed && (
              <div className="absolute inset-0 grid place-items-center p-8 text-center">
                <div>
                  <p className="t-title text-[1.4rem]">Vidéo indisponible ici</p>
                  <p className="mt-2 text-ecume/70">Elle reste visible sur le site officiel.</p>
                  <a href="https://www.casamancaise.com/la-voix-de-leau/" target="_blank" rel="noopener noreferrer" className="btn btn-sun mt-5">
                    Voir sur casamancaise.com <ExternalLink aria-hidden size={16} />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="flex items-center gap-3 text-[0.95rem] text-ecume/60">
              <span className="inline-flex items-center gap-2 rounded-full bg-ecume/8 px-3 py-1 font-semibold text-soleil">
                {playing ? <span className="vw-live size-2 rounded-full bg-soleil" /> : <Pause aria-hidden size={13} />}
                {playing ? "En lecture" : "Prêt"}
              </span>
              Épisode {index + 1} sur {episodes.length}
            </p>
            <h2 className="t-display mt-5 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.9]" aria-live="polite">
              {ep.name}
            </h2>
            <p className="mt-3 text-[1.15rem] font-semibold text-bulle">{ep.role}</p>
            <p className="mt-5 max-w-[46ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-ecume/85">{ep.line}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => go(index - 1)} className="grid size-12 place-items-center rounded-full border border-ecume/25 hover:border-ecume" aria-label="Épisode précédent">
                <ChevronLeft aria-hidden size={22} />
              </button>
              <button type="button" onClick={() => go(index)} className="btn btn-sun">
                <Play aria-hidden size={18} fill="currentColor" /> {playing ? "Reprendre au début" : "Lire"}
              </button>
              <button type="button" onClick={() => go(index + 1)} className="grid size-12 place-items-center rounded-full border border-ecume/25 hover:border-ecume" aria-label="Épisode suivant">
                <ChevronRight aria-hidden size={22} />
              </button>
              <label className="ml-1 inline-flex cursor-pointer items-center gap-2 text-[0.95rem] text-ecume/75">
                <input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} className="size-4 accent-[#FFC600]" />
                <Repeat aria-hidden size={15} /> Enchaîner les épisodes
              </label>
            </div>
            <p className="mt-10 text-[0.9rem] text-ecume/55">À suivre</p>
            <ol className="mt-3 grid gap-2">
              {[1, 2, 3].map((k) => {
                const n = episodes[(index + k) % episodes.length];
                return (
                  <li key={n.video}>
                    <button type="button" onClick={() => go((index + k) % episodes.length)} className="group flex w-full items-center gap-4 rounded-2xl px-3 py-2 text-left hover:bg-ecume/6">
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-casa"><Image src={voicePoster(n.video)} alt="" fill sizes="48px" className="object-cover object-[50%_35%]" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold">{n.name}</span>
                        <span className="block truncate text-[0.88rem] text-ecume/60">{n.role}</span>
                      </span>
                      <Play aria-hidden size={16} className="text-ecume/50 group-hover:text-soleil" />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Tous les portraits */}
      <section id="portraits" className="scroll-mt-[var(--header-h)] bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="portraits-title">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="portraits-title" className="t-display fs-2 max-w-[14ch]">Les visages de la série</h2>
            <div role="group" aria-label="Filtrer par équipe" className="flex flex-wrap gap-2">
              {teams.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={team === t}
                  onClick={() => setTeam(t)}
                  className={`min-h-11 rounded-full px-4 font-semibold transition-colors ${team === t ? "bg-foret text-ecume" : "bg-menthe text-foret hover:bg-bulle/60"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {list.map((e) => {
              const active = e.i === index;
              return (
                <li key={e.video}>
                  <button
                    type="button"
                    onClick={() => select(e.i)}
                    className={`group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-[22px_34px_24px_30px] p-5 text-left text-ecume transition-transform duration-300 hover:-translate-y-1 bg-foret-900 ${active ? "ring-4 ring-soleil ring-offset-2 ring-offset-ecume" : ""}`}
                    aria-label={`Lire le portrait de ${e.name}, ${e.role}`}
                  >
                    <Image
                      src={voicePoster(e.video)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 19vw, (min-width: 768px) 30vw, 46vw"
                      className="object-cover object-[50%_40%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                    <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,10,5,0.55)_0%,rgba(1,10,5,0)_28%,rgba(1,10,5,0)_48%,rgba(1,10,5,0.88)_100%)] transition-opacity duration-500 group-hover:opacity-80" />
                    <span className="relative flex items-center justify-between text-[0.85rem] opacity-80">
                      <span>{String(e.i + 1).padStart(2, "0")}</span>
                      {active && playing ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-foret-900 px-2.5 py-1 font-semibold text-soleil">
                          <span className="vw-live size-2 rounded-full bg-soleil" /> En lecture
                        </span>
                      ) : (
                        <span className="grid size-10 place-items-center rounded-full bg-soleil text-foret shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110">
                          <Play aria-hidden size={15} fill="currentColor" />
                        </span>
                      )}
                    </span>
                    <span className="relative">
                      <span className="t-display block text-[clamp(1.35rem,1.9vw,1.85rem)] leading-[0.95]">{e.name}</span>
                      <span className="mt-2 block text-[0.85rem] leading-snug opacity-80">{e.role}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px_44px_30px_40px] bg-foret p-8 text-ecume sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="t-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[0.95]">Et si la prochaine voix était la vôtre ?</p>
              <p className="mt-2 text-ecume/75">Plus de 400 emplois, de l&apos;usine de Boucotte aux équipes commerciales de tout le pays.</p>
            </div>
            <Link href="/carrieres" className="btn btn-sun shrink-0">Rejoindre la SODECA</Link>
          </div>
          <p className="t-small mt-6 text-foret/60">
            Vidéos de la série publiée sur{" "}
            <a href="https://www.casamancaise.com/la-voix-de-leau/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              casamancaise.com
            </a>{" "}
            ; elles ne se chargent qu&apos;au moment où vous lancez la lecture.
          </p>
        </div>
      </section>
    </>
  );
}
