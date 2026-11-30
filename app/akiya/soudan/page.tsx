import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "空家と相続の相談先",
  description: "",
};

export const sitemapTitle = "空家と相続の相談先";

export default function Soudan() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/soudan-0-p.webp"
        mobileSrc="/images/soudan-0-s.webp"
        alt="空家と相続の相談先"
        titleLines={["空家と相続の相談先"]}
        priority
      />
    </PageTheme>
  );
}
