import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "",
};

export const sitemapTitle = "お問い合わせ";

export default function Contact() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/contact-0-p.webp"
        mobileSrc="/images/contact-0-s.webp"
        alt="お問い合わせ"
        titleLines={["お問い合わせ"]}
        priority
      />
    </PageTheme>
  );
}
