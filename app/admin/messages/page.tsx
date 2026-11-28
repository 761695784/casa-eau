import type { Metadata } from "next";
import { InboxView } from "@/components/admin/InboxView";

export const metadata: Metadata = { title: "Messages" };

export default function Page() {
  return <InboxView />;
}
