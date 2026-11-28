import type { Metadata } from "next";
import { Suspense } from "react";
import { EditArticle } from "@/components/admin/EditArticle";

export const metadata: Metadata = { title: "Modifier un article" };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <EditArticle />
    </Suspense>
  );
}
