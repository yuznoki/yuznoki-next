import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "相続の義務と期限",
  description: "",
};

export const sitemapTitle = "相続の義務と期限";

export default function Obli() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/obli-0-p.webp"
        mobileSrc="/images/obli-0-s.webp"
        alt="相続の義務と期限"
        titleLines={["相続の義務と期限"]}
        priority
      />
    </PageTheme>
  );
}
