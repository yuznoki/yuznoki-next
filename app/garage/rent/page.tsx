import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "賃貸ガレージハウス",
  description: "",
};

export const sitemapTitle = "賃貸ガレージハウス";

export default function Rent() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/rent-0-p.webp"
        mobileSrc="/images/rent-0-s.webp"
        alt="賃貸ガレージハウス"
        titleLines={["賃貸でも、妥協しない。"]}
        priority
      />
    </PageTheme>
  );
}
