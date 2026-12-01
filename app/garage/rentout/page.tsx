import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "ガレージハウス賃貸経営",
  description: "",
};

export const sitemapTitle = "ガレージハウス賃貸経営";

export default function Rentout() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/rentout-0-p.webp"
        mobileSrc="/images/rentout-0-s.webp"
        alt="ガレージハウス賃貸経営"
        titleLines={["こだわりの詰まった", "この物件を、届けたい。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="やっぱりこっち？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/rent",
          src: "/images/rent-0-b.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "賃貸ガレージハウスを借りる。",
        },
        {
          href: "/garage/monthly-rentout",
          src: "/images/monthly-rentout-0-b.webp",
          alt: "月極ガレージ賃貸経営",
          title: "月極ガレージ賃貸経営",
          text: "月極ガレージを貸す。",
        },
        {
          href: "/garage/parking-rentout",
          src: "/images/parking-rentout-0-b.webp",
          alt: "貸駐車場賃貸経営",
          title: "貸駐車場賃貸経営",
          text: "屋根なし駐車場を貸す。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
