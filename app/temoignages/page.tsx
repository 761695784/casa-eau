import type { Metadata } from "next";
import { TemoignagesView } from "@/components/community/TemoignagesView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Témoignages", "Ce que disent celles et ceux qui boivent la Casamançaise, et les partenaires de la marque.");

export default function Page() {
  return <TemoignagesView />;
}
