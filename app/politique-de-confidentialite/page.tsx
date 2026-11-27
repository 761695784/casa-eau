import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Politique de confidentialité", "Données personnelles et démonstration non officielle.");

export default function Page() {
  return (
    <LegalPage title="Politique de confidentialité" intro="Cette démonstration ne collecte aucune donnée personnelle.">
      <h2>Formulaires</h2>
      <p>
        Les formulaires de contact, de candidature et de demande de distribution sont des démonstrations : leur contenu est vérifié dans votre navigateur puis effacé. Rien n&apos;est envoyé à un serveur, transmis à la SODECA ni enregistré.
      </p>
      <h2>Mesure d&apos;audience et cookies</h2>
      <p>Aucun outil de mesure d&apos;audience, aucun cookie publicitaire et aucun traceur tiers n&apos;est installé.</p>
      <h2>Contenus externes</h2>
      <p>Les liens vers casamancaise.com, les réseaux sociaux de la marque ou une carte s&apos;ouvrent sur ces services, qui appliquent leur propre politique.</p>
      <h2>Version officielle</h2>
      <p>
        Avant toute mise en ligne, cette page sera rédigée avec la SODECA : responsable du traitement, finalités, durées de conservation et droits des personnes, conformément à la loi sénégalaise sur la protection des données personnelles et aux recommandations de la CDP.
      </p>
    </LegalPage>
  );
}
