"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Briefcase, Megaphone, ShoppingBasket, UserRound } from "lucide-react";
import { DemoForm, type Field } from "@/components/forms/DemoForm";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { contact } from "@/data/company";

const base: Field[] = [
  { name: "nom", label: "Nom et prénom", required: true, autoComplete: "name" },
  { name: "email", label: "Adresse e-mail", type: "email", required: true, autoComplete: "email" },
  { name: "telephone", label: "Téléphone", type: "tel", autoComplete: "tel" },
];

const profiles = [
  {
    id: "particulier",
    label: "Particulier",
    Icon: UserRound,
    to: contact.emails.general,
    intro: "Une question sur nos eaux, nos jus, un point de vente près de chez vous ?",
    fields: [
      ...base,
      { name: "sujet", label: "Sujet", type: "select", required: true, options: ["Question sur un produit", "Trouver nos produits", "Suggestion", "Autre"] },
      { name: "message", label: "Message", type: "textarea", required: true, full: true },
    ] as Field[],
  },
  {
    id: "pro",
    label: "Professionnel",
    Icon: ShoppingBasket,
    to: contact.emails.commercial,
    intro: "Boutique, grande distribution, hôtel, restaurant, entreprise ou événement : parlons volumes et livraisons.",
    fields: [
      { name: "societe", label: "Établissement ou société", required: true, autoComplete: "organization" },
      ...base,
      { name: "activite", label: "Activité", type: "select", required: true, options: ["Boutique", "Grande distribution", "Hôtel, café, restaurant", "Entreprise", "Événement", "Autre"] },
      { name: "message", label: "Votre besoin", type: "textarea", required: true, full: true, hint: "Produits, formats, quantités estimées, zone de livraison." },
    ] as Field[],
  },
  {
    id: "presse",
    label: "Presse et partenariats",
    Icon: Megaphone,
    to: contact.emails.general,
    intro: "Journalistes, associations, organisateurs : présentez votre projet.",
    fields: [
      ...base,
      { name: "organisation", label: "Média ou organisation", required: true, autoComplete: "organization" },
      { name: "message", label: "Votre projet", type: "textarea", required: true, full: true },
    ] as Field[],
  },
  {
    id: "emploi",
    label: "Emploi et stage",
    Icon: Briefcase,
    to: contact.emails.recrutement,
    intro: "Les candidatures ont leur propre parcours.",
    fields: null,
  },
] as const;

/** Formulaire qui s'adapte au profil et indique l'adresse officielle qui recevra la demande. */
export function ContactRouter() {
  const [id, setId] = useState<(typeof profiles)[number]["id"]>("particulier");
  const reduce = useReducedMotion();
  const p = profiles.find((x) => x.id === id)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div>
        <h2 id="demande" className="t-display fs-2 max-w-[12ch]">Votre demande</h2>
        <p className="t-lead mt-4 max-w-[36ch] text-[1.1rem] text-foret/80">Dites-nous qui vous êtes : le formulaire s&apos;adapte et vous indique le bon interlocuteur.</p>
        <div
          role="radiogroup"
          aria-labelledby="demande"
          onKeyDown={(e) => {
            const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            const i = profiles.findIndex((x) => x.id === id);
            const next = profiles[(i + dir + profiles.length) % profiles.length];
            setId(next.id);
            document.getElementById(`profil-${next.id}`)?.focus();
          }}
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {profiles.map(({ id: pid, label, Icon }) => {
            const on = pid === id;
            return (
              <button
                key={pid}
                id={`profil-${pid}`}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setId(pid)}
                className={`group flex min-h-16 items-center gap-4 rounded-[18px_26px_20px_24px] px-5 text-left text-[1.05rem] font-semibold transition-colors duration-300 ${
                  on ? "bg-foret text-ecume" : "bg-menthe text-foret hover:bg-bulle/60"
                }`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${on ? "bg-soleil text-foret" : "bg-ecume text-casa"}`}>
                  <Icon aria-hidden size={20} />
                </span>
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[28px_44px_30px_40px] bg-white p-[clamp(20px,3.4vw,44px)] shadow-[0_40px_80px_-50px_rgba(5,57,29,0.5)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="t-title text-[1.6rem]">{p.label}</p>
            <p className="mt-2 max-w-[50ch] text-foret/80">{p.intro}</p>
            <p className="mt-3 text-[0.95rem] text-foret/80">
              Adresse officielle : <a href={`mailto:${p.to}`} className="font-semibold text-casa underline underline-offset-4">{p.to}</a>
            </p>
            <div className="mt-6">
              {p.fields ? (
                <>
                  <DemoBadge>Formulaire de démonstration : rien n&apos;est envoyé ; une copie reste dans ce navigateur pour l&apos;admin de démonstration.</DemoBadge>
                  <div className="mt-6">
                    <DemoForm
                      fields={p.fields}
                      submitLabel="Envoyer ma demande"
                      successTitle="Demande prête"
                      successText={`Dans la version en ligne, votre demande serait transmise à ${p.to}.`}
                      inbox={{ source: "contact", subject: `Contact — ${p.label}` }}
                    />
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <Link href="/carrieres/offres" className="btn btn-primary">Voir les offres</Link>
                  <Link href="/carrieres/candidature-spontanee" className="btn btn-ghost">Candidature spontanée</Link>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
