import type { Metadata } from "next";
import { ArticlesTable } from "@/components/admin/ArticlesTable";

export const metadata: Metadata = { title: "Actualités" };

export default function Page() {
  return <ArticlesTable />;
}
