import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "月極ガレージ",
  description: "屋根と壁とシャッターで囲まれた盗難やイタズラから守れる貸駐車場。",
};

export const sitemapTitle = "月極ガレージ";

export default function Monthly() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/monthly-0-p.webp"
        mobileSrc="/images/monthly-0-s.webp"
        alt="月極ガレージ"
        titleLines={["秘密の隠れ家を手軽に。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>月極ガレージ</h2>
          <p>リビングから愛車を眺めて暮らしたいわけではない。<br />車から降りずに家に入りたいなんて贅沢言うこともない。<br />単に車を買うのに車庫が必要。<br />それなら<a href="/garage/parking">貸駐車場</a>を借りれば済む話かもしれません。</p><p></p>
          <h3>愛車は大切にしたい</h3>
          <p>いや、青空駐車場はちょっと。やっぱり愛車は大切したいんだ。趣味は洗車だ。<br />そんな人には月極ガレージがおすすめ。単なる駐車場とは違い、雨風をしのげるだけでなく盗難やイタズラからも守られます。<br /></p>
          <h3>電動シャッター物件も</h3>
          <p>物件によっては、車を停めても充分スペースに余裕があるガレージもあります。<br />そういう物件にはもちろん電源もあり、照明もあり、そこで車のメンテナンスやDIYをすることも可能。<br />そうなるとそこはただの駐車場ではなく、作業場や趣味のスペースともなり得ます。</p>
          <h3>要は居住スペースがないガレージハウス</h3>
          <p>そうなってくるともはやそこはガレージハウスのガレージ部分と遜色ありません。<br />自宅をガレージハウスにする人もいらっしゃいますが、別宅としてガレージハウスを建てたり借りたりする方も多くいらっしゃいます。<br />自宅から離れた別荘のようなガレージハウスが希望なら違いますが、家族としばし離れて車いじりや趣味に興じることが希望なら、もしかしたらガレージハウスである必要はないかもしれません。<br />実際最近この月極ガレージの人気が急上昇中なのです。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="やっぱりこっち？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/rent",
          src: "/images/rent-0-b.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "やっぱり居住空間もセットで欲しい。",
        },
        {
          href: "/garage/bike",
          src: "/images/bike-0-b.webp",
          alt: "バイクガレージ",
          title: "バイクガレージ",
          text: "盗難・イタズラからバイクを守りたい。",
        },
        {
          href: "/garage/parking",
          src: "/images/parking-0-b.webp",
          alt: "貸駐車場",
          title: "貸駐車場",
          text: "屋根なしでも構わない。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
