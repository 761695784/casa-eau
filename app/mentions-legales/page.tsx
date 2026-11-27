import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Mentions légales", "Mentions légales de la démonstration non officielle conçue par Majeli Connect.");

export default function Page() {
  return (
    <LegalPage title="Mentions légales" intro="Ce site est une démonstration non officielle. Il n'est ni édité ni validé par la SODECA.">
      <h2>Nature du site</h2>
      <p>
        Cette maquette est un concept de refonte proposé à titre indépendant par Majeli Connect, agence digitale basée à Dakar. Elle n&apos;a pas été commandée par la Société d&apos;Embouteillage Casamançaise (SODECA) et n&apos;engage pas l&apos;entreprise.
      </p>
      <h2>Accès</h2>
      <p>Le site est protégé par un accès restreint et n&apos;est pas indexé par les moteurs de recherche. Il ne doit pas être diffusé publiquement sans l&apos;accord de la SODECA.</p>
      <h2>Propriété intellectuelle</h2>
      <p>
        Les marques La Casamançaise et Casamançaise Le Jus, les logos, les emballages, les films et les photographies présentés appartiennent à leurs titulaires. Ils sont utilisés uniquement pour illustrer cette proposition. Les textes d&apos;actualité sont résumés ; les articles complets restent consultables sur <a href="https://www.casamancaise.com" target="_blank" rel="noopener noreferrer">casamancaise.com</a>.
      </p>
      <h2>Conception</h2>
      <p>Direction artistique, design et développement : Majeli Connect.</p>
      <h2>Informations à compléter</h2>
      <p>Dans la version officielle, cette page indiquera l&apos;éditeur (raison sociale, siège, immatriculation), le directeur de la publication et l&apos;hébergeur, sur la base des informations fournies par la SODECA.</p>
    </LegalPage>
  );
}
