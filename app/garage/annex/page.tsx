import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "ガレージ建築",
  description: "",
};

export const sitemapTitle = "ガレージ建築";

export default function Annex() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/annex-0-p.webp"
        mobileSrc="/images/annex-0-s.webp"
        alt="ガレージハウス建築"
        titleLines={["ガレージハウスなんて、", "そんなお金どこにあんのよ！"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>付属ガレージを建てる</h2>
          <p>雨に濡れずに家に入れる。<br />そのメリットは、必ずしもガレージハウスでなければ実現しないわけではありません。ガレージに扉を設け、既存の家とガレージポーチで繋げば雨には濡れません。</p>
          <p>また、別棟で設計することで、家全体を大開口に合わせた構造設計とする必要がなくなります。ガレージを家と別にすることには様々なメリットもあるんです。</p>
          <p>ただ、リビングからガラスごしに愛車を眺めるという夢はやや実現が遠のきます。家の掃き出し窓の位置によっては出来なくもなかったりしますが、それでも床の高さが合わないとか、ちょっと距離が出来るとか、一体設計ではない難しさはもちろんあります。</p>
          <p>いずれの場合も一長一短ありますので、じっくり検討して決めたいところです。既存の家や土地の状況をしっかり精査してから判断したいですね。今一度、<a href="/garage/build">ガレージハウス注文建築</a>とも比較してみることをおすすめします。そういう検討自体が、一番楽しい時間でもあります。</p>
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
          text: "ともかくガレージだけ確保したい。",
        },
        {
          href: "/garage/parking",
          src: "/images/parking-0-b.webp",
          alt: "貸駐車場",
          title: "貸駐車場",
          text: "屋根なしでも構わない。",
        },
        {
          href: "/garage/house",
          src: "/images/house-0-b.webp",
          alt: "ガレージハウス",
          title: "ガレージハウス",
          text: "やっぱりガレージハウスがいい。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
