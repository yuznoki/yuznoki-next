import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "バイクガレージ",
  description: "俺のバイクに触るんじゃねぇ！盗難やイタズラからバイクを守るバイクガレージ",
};

export const sitemapTitle = "バイクガレージ";

export default function Bike() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/bike-0-p.webp"
        mobileSrc="/images/bike-0-s.webp"
        alt="バイクガレージ"
        titleLines={["俺のバイクに", "触るんじゃねぇ！"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>バイクガレージ</h2>
          <p>盗難やイタズラから大切なバイクを守る。<br />シャッター付きガレージがあれば実現する。</p>
          <div className="content-image-text">
            <img className="content-image-text__image" src="/images/bike-1.webp" alt="バイク盗難" />
            <div><h3>おい！こら！</h3><p>俺のバイク、どこ持って行きやがる！</p></div>
          </div>
          <div className="content-image-text">
            <img className="content-image-text__image" src="/images/bike-2.webp" alt="バイクガレージ" />
            <div><h3>バイクガレージ</h3><p>盗難やイタズラから守れる。<br />バイクと一緒に過ごす時間。<br />いっそ家よりここに住みたい。</p></div>
          </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="どうやって実現する？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/annex",
          src: "/images/annex-0-b.webp",
          alt: "ガレージ建築",
          title: "ガレージ建築",
          text: "車と住むなら",
        },
        {
          href: "/garage/monthly",
          src: "/images/monthly-0-b.webp",
          alt: "月極ガレージ",
          title: "月極ガレージ",
          text: "ともかくガレージだけ確保したい。",
        },
        {
          href: "/garage/house",
          src: "/images/house-0-b.webp",
          alt: "ガレージハウス",
          title: "ガレージハウス",
          text: "ガレージのある家に住む。建てる。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
