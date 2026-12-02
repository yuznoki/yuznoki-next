import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "千葉県のガレージハウス事情",
  description: "千葉県でガレージハウスを借りる。建てる。買う。貸す。売る。千葉県のガレージハウス事情をお伝えします。",
};

export const sitemapTitle = "千葉県のガレージハウス事情";

export default function Chiba() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/chiba-0-p.webp"
        mobileSrc="/images/chiba-0-s.webp"
        alt="千葉県のガレージハウス事情"
        titleLines={["千葉で、", "ガレージハウス。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Garage House" />
          <PhotoTileGrid items={[
        {
          href: "/garage/house",
          src: "/images/house-0-b.webp",
          alt: "ガレージハウス",
          title: "ガレージハウス",
          text: "ガレージにある家に住む、建てる。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
