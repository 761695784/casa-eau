import type { Metadata } from "next";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

export const metadata: Metadata = { title: "Médiathèque" };

export default function Page() {
  return <MediaLibrary />;
}
