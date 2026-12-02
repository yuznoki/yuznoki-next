import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "埼玉県のガレージハウス事情",
  description: "埼玉県でガレージハウスを借りる。建てる。買う。貸す。売る。埼玉県のガレージハウス事情をお伝えします。",
};

export const sitemapTitle = "埼玉県のガレージハウス事情";

export default function Saitama() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/saitama-0-p.webp"
        mobileSrc="/images/saitama-0-s.webp"
        alt="埼玉県のガレージハウス事情"
        titleLines={["埼玉で、", "ガレージハウス。"]}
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
          text: "ガレージのある家に住む、建てる。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
