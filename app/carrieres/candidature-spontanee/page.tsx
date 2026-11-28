import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoForm } from "@/components/forms/DemoForm";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { contact } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Candidature spontanée", "Proposer sa candidature à la SODECA.");

export default function Page() {
  return (
    <>
      <PageHeader
        title="Candidature spontanée"
        intro={<>Présentez-vous en quelques lignes. Aujourd&apos;hui, les candidatures se font par e-mail à <a className="underline" href={`mailto:${contact.emails.recrutement}`}>{contact.emails.recrutement}</a>.</>}
        crumbs={[{ label: "Carrières", href: "/carrieres" }, { label: "Candidature spontanée" }]}
      />
      <section className="bg-ecume pb-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-label="Formulaire de candidature">
        <div className="shell max-w-[880px]">
          <DemoBadge>Formulaire de démonstration : rien n&apos;est envoyé ; une copie reste dans ce navigateur pour l&apos;admin de démonstration. N&apos;y saisissez pas de vraies données personnelles.</DemoBadge>
          <div className="mt-8">
            <DemoForm
              submitLabel="Envoyer ma candidature"
              successTitle="Candidature prête"
              successText="Dans la version en ligne, votre candidature serait transmise à l'équipe recrutement."
              inbox={{ source: "candidature", subject: "Candidature spontanée" }}
              fields={[
                { name: "nom", label: "Nom et prénom", required: true, autoComplete: "name" },
                { name: "email", label: "Adresse e-mail", type: "email", required: true, autoComplete: "email" },
                { name: "telephone", label: "Téléphone", type: "tel", autoComplete: "tel" },
                { name: "type", label: "Type de candidature", type: "select", required: true, options: ["Emploi", "Stage", "Alternance"] },
                { name: "domaine", label: "Domaine souhaité", type: "select", options: ["Production", "Qualité", "Logistique", "Commercial", "Marketing", "Fonctions support"] },
                { name: "ville", label: "Ville", autoComplete: "address-level2" },
                { name: "message", label: "Présentation", type: "textarea", required: true, full: true, hint: "Votre parcours et ce que vous aimeriez apporter. Le CV pourra être joint dans la version en ligne." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
