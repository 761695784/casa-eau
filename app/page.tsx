import type { Metadata } from "next";
import { SceneAwakening } from "@/components/home/SceneAwakening";
import { SceneWaterReveal } from "@/components/home/SceneWaterReveal";
import { SceneFormats } from "@/components/home/SceneFormats";
import { SceneSparkling } from "@/components/home/SceneSparkling";
import { SceneFlavours } from "@/components/home/SceneFlavours";
import { SceneCasamance } from "@/components/home/SceneCasamance";
import { SceneLandToProduct } from "@/components/home/SceneLandToProduct";
import { SceneSodeca } from "@/components/home/SceneSodeca";
import { SceneCommitments } from "@/components/home/SceneCommitments";
import { SceneCommunity } from "@/components/home/SceneCommunity";
import { SceneFinale } from "@/components/home/SceneFinale";

export const metadata: Metadata = {
  title: { absolute: "La Casamançaise — Naturelle comme j'aime" },
  description:
    "Eau minérale naturelle puisée au cœur de la Casamance, à Boucotte Diembéring. Eau gazeuse et Casamançaise Le Jus. Concept de refonte non officiel.",
};

/** Accueil immersif : scènes A01 → A11 (storyboard dans docs/creative-direction.md). */
export default function HomePage() {
  return (
    <>
      <SceneAwakening />
      <SceneWaterReveal />
      <SceneFormats />
      <SceneSparkling />
      <SceneFlavours />
      <SceneCasamance />
      <SceneLandToProduct />
      <SceneSodeca />
      <SceneCommitments />
      <SceneCommunity />
      <SceneFinale />
    </>
  );
}
