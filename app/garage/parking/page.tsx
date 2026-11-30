import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "貸駐車場",
  description: "貸駐車場とは、車を停めるスペースを時間貸しや月極等、料金を支払って借りること。ここでは主に月極の青空駐車場を想定しています。",
};

export const sitemapTitle = "貸駐車場";

export default function Parking() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/parking-0-p.webp"
        mobileSrc="/images/parking-0-s.webp"
        alt="貸駐車場"
        titleLines={["とにかく、置き場所を確保する。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>貸駐車場</h2>
          <p>貸駐車場とは、車を停めるスペースを時間貸しや月極等、料金を支払って借りること。ここでは主に月極の青空駐車場を想定しています。<br />青空はちょっと・・・という方の場合は<a href="/garage/monthly">月極ガレージ</a>をご参照ください。</p>
          <h3>貸駐車場は空き情報が命</h3>
          <p>貸駐車場は、空き情報が命です。<br />ガレージハウスやガレージを建築するのと違い、空きがあるかどうかのマッチングが全てです。先に誰かに借りられてしまえば終わりです。昨今、駐車場用地の確保が難しく、簡単には借りられないエリアがたくさんあります。空き情報をいち早くキャッチすることが何より重要です。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="やっぱりこっち？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/monthly",
          src: "/images/monthly-0-b.webp",
          alt: "月極ガレージ",
          title: "月極ガレージ",
          text: "やっぱり屋根が欲しい。",
        },
        {
          href: "/garage/annex",
          src: "/images/annex-0-b.webp",
          alt: "ガレージ建築",
          title: "ガレージ建築",
          text: "付属ガレージを建築する。",
        },
        {
          href: "/garage/bike",
          src: "/images/bike-0-b.webp",
          alt: "バイクガレージ",
          title: "バイクガレージ",
          text: "盗難・イタズラからバイクを守りたい。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
