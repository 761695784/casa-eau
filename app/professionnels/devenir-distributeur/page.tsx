import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoForm } from "@/components/forms/DemoForm";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { contact } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Devenir distributeur", "Proposer sa candidature pour distribuer les produits de la Casamançaise.");

const regions = ["Dakar", "Diourbel", "Fatick", "Kaffrine", "Kaolack", "Kédougou", "Kolda", "Louga", "Matam", "Saint-Louis", "Sédhiou", "Tambacounda", "Thiès", "Ziguinchor"];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="menthe"
        title="Devenir distributeur"
        intro={<>Présentez votre activité et votre zone. Aujourd&apos;hui, le contact se fait à <a className="underline" href={`mailto:${contact.emails.commercial}`}>{contact.emails.commercial}</a>.</>}
        crumbs={[{ label: "Espace professionnel", href: "/professionnels" }, { label: "Devenir distributeur" }]}
      />
      <section className="bg-ecume py-[clamp(56px,9vh,110px)] text-foret" data-nav-theme="light" aria-label="Formulaire distributeur">
        <div className="shell max-w-[880px]">
          <DemoBadge>Proposition non officielle et formulaire de démonstration : rien n&apos;est envoyé ; une copie reste dans ce navigateur pour l&apos;admin de démonstration.</DemoBadge>
          <div className="mt-8">
            <DemoForm
              submitLabel="Envoyer ma demande"
              successTitle="Demande prête"
              successText="Dans la version en ligne, votre demande serait transmise à la direction commerciale."
              inbox={{ source: "distributeur", subject: "Demande de distribution" }}
              fields={[
                { name: "societe", label: "Raison sociale", required: true, autoComplete: "organization" },
                { name: "contact", label: "Nom du contact", required: true, autoComplete: "name" },
                { name: "email", label: "Adresse e-mail", type: "email", required: true, autoComplete: "email" },
                { name: "telephone", label: "Téléphone", type: "tel", required: true, autoComplete: "tel" },
                { name: "region", label: "Région", type: "select", required: true, options: regions },
                { name: "activite", label: "Activité", type: "select", required: true, options: ["Grossiste", "Demi-grossiste", "Boutique", "Grande distribution", "Hôtel, café, restaurant", "Autre"] },
                { name: "produits", label: "Produits concernés", type: "select", options: ["Eau minérale", "La Gazeuse", "Le Jus", "Toute la gamme"], full: true },
                { name: "message", label: "Votre activité en quelques lignes", type: "textarea", full: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
