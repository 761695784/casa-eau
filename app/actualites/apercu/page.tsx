import type { Metadata } from "next";
import { Suspense } from "react";
import { LocalArticlePreview } from "@/components/news/LocalArticlePreview";

export const metadata: Metadata = { title: "Aperçu d'article", robots: { index: false, follow: false } };

/** Articles créés dans l'admin de démonstration : ils n'existent que dans le navigateur. */
export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-ecume" />}>
      <LocalArticlePreview />
    </Suspense>
  );
}
