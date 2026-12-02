import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "ガレージハウス",
  description: "愛車と暮らす。それが、最高の贅沢。",
};

export const sitemapTitle = "ガレージハウス";

export default function House() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/house-0-p.webp"
        mobileSrc="/images/house-0-s.webp"
        alt="ガレージハウス"
        titleLines={["愛車と暮らす。", "それが、最高の贅沢。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h3>ガレージハウスとは</h3>
          <p>ガレージハウスとは、住まいとガレージが一体になった住宅。車やバイクを「しまう」場所ではなく、「見せて楽しむ」空間として暮らしに組み込む家。</p>
          <h3>ガレージハウスという選択</h3>
          <p>愛車をガレージに置いて、住まいの空間に帰る。それが普通の選択。そうではなく、住まいの空間に愛車を取り込む。それを選択するのが、ガレージハウスに住むということ。</p>
          <h3>ガレージハウスの魅力</h3>
          <div className="content-table-wrap" style={{ maxWidth: "960px", marginInline: "auto" }}>
            <table className="content-table">
              <tbody>
                <tr><th style={{ backgroundColor: "rgba(66, 107, 85, 0.2)", color: "inherit" }}>趣味を極める</th><th style={{ backgroundColor: "rgba(66, 107, 85, 0.2)", color: "inherit" }}>愛車を守る</th><th style={{ backgroundColor: "rgba(66, 107, 85, 0.2)", color: "inherit" }}>空間の楽しさ</th></tr>
                <tr><td>工具や部品を自分好みに並べたり、天気を気にせず整備や手入れに没頭できる。</td><td>雨風・盗難・紫外線から守り、乗り出しもスムーズ。</td><td>リビングから愛車を眺められ、車がインテリアの一部になる。</td></tr>
              </tbody>
            </table>
          </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="どんなガレージハウスをお探しですか？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/rent",
          src: "/images/rent-0-b.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "買う・建てるには踏み切れない。",
        },
        {
          href: "/garage/build",
          src: "/images/build-0-b.webp",
          alt: "ガレージハウス注文建築",
          title: "ガレージハウス注文建築",
          text: "こだわり、余すところなく形にする。",
        },
        {
          href: "/garage/sale",
          src: "/images/sale-0-b.webp",
          alt: "分譲ガレージハウス",
          title: "分譲ガレージハウス",
          text: "手ごろな価格でガレージハウス。",
        },
        {
          href: "/garage/used",
          src: "/images/used-0-b.webp",
          alt: "中古ガレージハウス",
          title: "中古ガレージハウス",
          text: "予算がなくても、諦めない。",
        },
        {
          href: "/garage/rentout",
          src: "/images/rentout-0-b.webp",
          alt: "ガレージハウス賃貸経営",
          title: "ガレージハウス賃貸経営",
          text: "ガレージハウスを貸したい。",
        },
        {
          href: "/garage/tokyo",
          src: "/images/tokyo-0-b.webp",
          alt: "東京のガレージハウス事情",
          title: "東京のガレージハウス事情",
          text: "東京のガレージハウスは今。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
