import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import SiteFooter from "@/components/SiteFooter";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { getSiteTree } from "@/lib/get-site-pages";

export const metadata: Metadata = {
  title: {
    default: "空相人",
    template: "%s｜空相人",
  },
  description: "空相人のWebサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pages = getSiteTree();

  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <body>
        <PageTheme>
          <SiteHeader pages={pages} />
          <main className="site-main">{children}</main>
          <Breadcrumb pages={pages} position="bottom" />
          <SiteFooter />
        </PageTheme>
        <GoogleAnalytics gaId="G-9L2RBNQ72Y" />
        <ClarityAnalytics />
      </body>
    </html>
  );
}
