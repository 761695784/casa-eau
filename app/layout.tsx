import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { siteMetadata } from "@/lib/seo/metadata";
import { AnnouncementBar, PublicChrome } from "@/components/layout/PublicChrome";

const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-Variable-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3f8f5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>
        <PublicChrome>
          <SmoothScroll />
          <SiteHeader />
        </PublicChrome>
        <main id="contenu">{children}</main>
        <PublicChrome>
          <SiteFooter />
        </PublicChrome>
        <AnnouncementBar />
        <PublicChrome>
          <DemoNotice />
        </PublicChrome>
      </body>
    </html>
  );
}
