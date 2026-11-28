import type { Metadata } from "next";
import { NewArticle } from "@/components/admin/NewArticle";

export const metadata: Metadata = { title: "Nouvel article" };

export default function Page() {
  return <NewArticle />;
}
