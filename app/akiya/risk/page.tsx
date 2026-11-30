import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "空家とリスク",
  description: "",
};

export const sitemapTitle = "空家とリスク";

export default function Risk() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/risk-0-p.webp"
        mobileSrc="/images/risk-0-s.webp"
        alt="空家とリスク"
        titleLines={["空家とリスク"]}
        priority
      />
    </PageTheme>
  );
}
