import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "空家の活用と処分",
  description: "",
};

export const sitemapTitle = "空家の活用と処分";

export default function Use() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/use-0-p.webp"
        mobileSrc="/images/use-0-s.webp"
        alt="空家の活用と処分"
        titleLines={["空家の活用と処分"]}
        priority
      />
    </PageTheme>
  );
}
