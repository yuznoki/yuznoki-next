import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "相続と法律",
  description: "",
};

export const sitemapTitle = "相続と法律";

export default function Probate() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/probate-0-p.webp"
        mobileSrc="/images/probate-0-s.webp"
        alt="相続と法律"
        titleLines={["相続と法律"]}
        priority
      />
    </PageTheme>
  );
}
