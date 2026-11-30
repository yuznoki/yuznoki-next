import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "空相人",
  description: "空家と相続の人が書いた空家と相続とガレージハウスの教科書。",
};

export const sitemapTitle = "空相人";

export default function Top() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/top-0-p.webp"
        mobileSrc="/images/top-0-s.webp"
        alt="空相人"
        titleLines={["家のこと。", "土地のこと。", "これからのこと。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="" />
          <PhotoTileGrid items={[
        {
          href: "/akiya",
          src: "/images/akiya-0-b.webp",
          alt: "空家と相続",
          title: "空家と相続",
          text: "負動産や争族にしないために。",
        },
        {
          href: "/garage",
          src: "/images/garage-0-b.webp",
          alt: "ガレージ",
          title: "ガレージ",
          text: "男の憧れ、ガレージライフ。",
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
