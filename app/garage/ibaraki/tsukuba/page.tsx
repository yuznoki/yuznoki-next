import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "つくば市のガレージハウス事情",
  description: "つくば市でガレージハウスを借りる。建てる。買う。貸す。売る。つくば市のガレージハウス事情をお伝えします。",
};

export const sitemapTitle = "つくば市のガレージハウス事情";

export default function Tsukuba() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/tsukuba-0-p.webp"
        mobileSrc="/images/tsukuba-0-s.webp"
        alt="つくば市のガレージハウス事情"
        titleLines={["つくばで、", "ガレージハウス。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Garage House" />
          <PhotoTileGrid items={[
        {
          href: "/garage/ibaraki",
          src: "/images/ibaraki-0-b.webp",
          alt: "茨城県のガレージハウス",
          title: "茨城県のガレージハウス",
          text: "茨城のガレージハウスは今。",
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
