import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "茨城県のガレージハウス事情",
  description: "茨城県でガレージハウスを借りる。建てる。買う。貸す。売る。茨城県のガレージハウス事情をお伝えします。",
};

export const sitemapTitle = "茨城県のガレージハウス事情";

export default function Ibaraki() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/ibaraki-0-p.webp"
        mobileSrc="/images/ibaraki-0-s.webp"
        alt="茨城県のガレージハウス事情"
        titleLines={["茨城で、", "ガレージハウス。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Garage House" />
          <PhotoTileGrid items={[
        {
          href: "/garage/ibaraki/tsukuba",
          src: "/images/tsukuba-0-b.webp",
          alt: "つくば市のガレージハウス",
          title: "つくば市のガレージハウス",
          text: "つくばのガレージハウスは今。",
        },
        {
          href: "/garage/ibaraki/omitama",
          src: "/images/omitama-0-b.webp",
          alt: "小美玉市のガレージハウス",
          title: "小美玉市のガレージハウス",
          text: "小美玉のガレージハウスは今。",
        },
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
