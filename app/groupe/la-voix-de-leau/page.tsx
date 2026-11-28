import type { Metadata } from "next";
import { VoixDeLeau } from "@/components/groupe/VoixDeLeau";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "La voix de l'eau",
  "La série vidéo « La voix de l'eau » : vingt-quatre collaborateurs de la SODECA racontent leur métier, un par jour jusqu'à Noël 2023.",
);

export default function Page() {
  return <VoixDeLeau />;
}
