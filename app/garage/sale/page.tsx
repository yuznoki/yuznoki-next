import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "分譲ガレージハウス",
  description: "",
};

export const sitemapTitle = "分譲ガレージハウス";

export default function Sale() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/sale-0-p.webp"
        mobileSrc="/images/sale-0-s.webp"
        alt="分譲ガレージハウス"
        titleLines={["手ごろな価格で実現するガレージライフ。"]}
        priority
      />
    </PageTheme>
  );
}
