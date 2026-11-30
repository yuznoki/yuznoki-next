import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "賃貸ガレージハウス",
  description: "",
};

export const sitemapTitle = "賃貸ガレージハウス";

export default function Rent() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/rent-0-p.webp"
        mobileSrc="/images/rent-0-s.webp"
        alt="賃貸ガレージハウス"
        titleLines={["賃貸でも、妥協しない。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>ガレージハウスを借りて暮らす</h2>
          <p>ガレージハウスに憧れるものの、初めてのガレージハウスで、どんな間取りにすればいいのか。建ててから後悔しても、また気軽に建て替えられるというものではありません。そんな時は、まず賃貸ガレージハウスを借りてみるのはどうでしょう？</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="こちらのガレージも参考に" />
          <PhotoTileGrid items={[
        {
          href: "/garage/sale",
          src: "/images/sale-0-b.webp",
          alt: "分譲ガレージハウス",
          title: "分譲ガレージハウス",
          text: "低予算で買うなら。",
        },
        {
          href: "/garage/used",
          src: "/images/used-0-b.webp",
          alt: "中古ガレージハウス",
          title: "中古ガレージハウス",
          text: "案外掘り出し物があるかも。",
        },
        {
          href: "/garage/bike",
          src: "/images/bike-0-b.webp",
          alt: "バイクガレージ",
          title: "バイクガレージ",
          text: "愛車がバイクなら、こちらも。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
