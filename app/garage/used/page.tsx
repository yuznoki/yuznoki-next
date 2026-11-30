import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "中古ガレージハウス",
  description: "",
};

export const sitemapTitle = "中古ガレージハウス";

export default function Used() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/used-0-p.webp"
        mobileSrc="/images/used-0-s.webp"
        alt="中古ガレージハウス"
        titleLines={["予算がなくても、諦めない。"]}
        priority
      />
    </PageTheme>
  );
}
