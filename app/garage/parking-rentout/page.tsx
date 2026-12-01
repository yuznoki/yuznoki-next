import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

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
        src="/images/parking-rentout-0-p.webp"
        mobileSrc="/images/parking-rentout-0-s.webp"
        alt="駐車場賃貸経営"
        titleLines={["駐車場を貸したい。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="その土地をどう活かすか" />
          <PhotoTileGrid items={[
        {
          href: "/garage/monthly-rentout",
          src: "/images/monthly-rentout-0-b.webp",
          alt: "月極ガレージ賃貸経営",
          title: "月極ガレージ賃貸経営",
          text: "月極ガレージを貸したい。",
        },
        {
          href: "/garage/rentout",
          src: "/images/rentout-0-b.webp",
          alt: "ガレージハウス賃貸経営",
          title: "ガレージハウス賃貸経営",
          text: "ガレージハウスを貸したい。",
        },
        {
          href: "/garage/parking",
          src: "/images/parking-0-b.webp",
          alt: "貸駐車場",
          title: "貸駐車場",
          text: "貸すため、借りる側をリサーチ。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
