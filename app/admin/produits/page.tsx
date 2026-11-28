import type { Metadata } from "next";
import { ProductsView } from "@/components/admin/ProductsView";

export const metadata: Metadata = { title: "Produits" };

export default function Page() {
  return <ProductsView />;
}
