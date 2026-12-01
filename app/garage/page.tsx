import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "ガレージ",
  description: "",
};

export const sitemapTitle = "ガレージ";

export default function Garage() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/garage-0-p.webp"
        mobileSrc="/images/garage-0-s.webp"
        alt="ガレージ"
        titleLines={["男の憧れ、ガレージライフ。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Garage Menu" />
          <PhotoTileGrid items={[
        {
          href: "/garage/house",
          src: "/images/house-0-p.webp",
          alt: "ガレージハウス",
          title: "ガレージハウス",
          text: "ガレージのある家に住む。建てる。",
        },
        {
          href: "/garage/rent",
          src: "/images/rent-0-p.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "買う・建てるには踏み切れない。",
        },
        {
          href: "/garage/bike",
          src: "/images/bike-0-p.webp",
          alt: "バイクガレージ",
          title: "バイクガレージ",
          text: "盗難・イタズラからバイクを守りたい。",
        },
        {
          href: "/garage/build",
          src: "/images/build-0-p.webp",
          alt: "ガレージハウス注文建築",
          title: "ガレージハウス注文建築",
          text: "こだわり、余すところなく形にする。",
        },
        {
          href: "/garage/sale",
          src: "/images/sale-0-p.webp",
          alt: "分譲ガレージハウス",
          title: "分譲ガレージハウス",
          text: "手ごろな価格でガレージハウス。",
        },
        {
          href: "/garage/used",
          src: "/images/used-0-p.webp",
          alt: "中古ガレージハウス",
          title: "中古ガレージハウス",
          text: "予算がなくても、諦めない。",
        },
        {
          href: "/garage/annex",
          src: "/images/annex-0-p.webp",
          alt: "ガレージ建築",
          title: "ガレージ建築",
          text: "付属ガレージを建築する。",
        },
        {
          href: "/garage/monthly",
          src: "/images/monthly-0-p.webp",
          alt: "月極ガレージ",
          title: "月極ガレージ",
          text: "ともかくガレージだけ確保したい。",
        },
        {
          href: "/garage/parking",
          src: "/images/parking-0-p.webp",
          alt: "貸駐車場",
          title: "貸駐車場",
          text: "屋根なしでも構わない。",
        }
      ]} tone="overlay" />
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="For Owner" />
          <PhotoTileGrid items={[
        {
          href: "/garage/rentout",
          src: "/images/rentout-0-b.webp",
          alt: "ガレージハウス賃貸経営",
          title: "ガレージハウス賃貸経営",
          text: "ガレージハウスを貸したい。",
        },
        {
          href: "/garage/monthly-rentout",
          src: "/images/monthly-rentout-0-b.webp",
          alt: "月極ガレージ賃貸経営",
          title: "月極ガレージ賃貸経営",
          text: "月極ガレージを貸したい。",
        },
        {
          href: "/garage/parking-rentout",
          src: "/images/parking-rentout-0-b.webp",
          alt: "貸駐車場賃貸経営",
          title: "貸駐車場賃貸経営",
          text: "貸駐車場を貸したい。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
