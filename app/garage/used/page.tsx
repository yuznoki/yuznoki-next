import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "中古ガレージハウス",
  description: "",
};

export const sitemapTitle = "中古ガレージハウス";

export default function Used() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/used-0-p.webp"
        mobileSrc="/images/used-0-s.webp"
        alt="中古ガレージハウス"
        titleLines={["予算がなくても、諦めない。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>中古ガレージハウスという選択</h2>
          <p>究極のガレージハウスは、やはり注文建築でしょう。</p><p>自分の理想を完璧に形にすることができる唯一の選択です。予算が許すなら、それが一番に決まっています。ただ、建物に全財産をつぎ込み、そこでの暮らしを切り詰めなければならなくなっては本末転倒です。</p><p>過去に誰かが徹底的にこだわって建てたガレージハウス。単なる戸建て住宅と違って、尖ったこだわりも多く取り入れてあるのが注文建築のガレージハウスですが、色んな事情で手放さざるを得なくなった物件があります。</p>
          <h3>中古ガレージハウスのほうが有利な点</h3>
          <p>注文建築と比べて、中古のほうが有利な点がいくつかあります。</p><p>価格が抑えられる点。すぐに暮らし始められる点。税負担も軽くなり、建てた後のリスクに前もって気付けるということもあります。</p><p>ですが最も大きな利点と個人的に思うのは、立地です。<br /></p>
          <h3>好立地を狙うなら中古一択</h3>
          <p>注文建築が中古に絶対に勝てないのは、立地です。ガレージハウスを注文建築で建てようとすれば、まとまった広さの土地が必要です。地方の人気のない立地であればいくらでも確保できますが、人気の土地を更地で手に入れるのは簡単ではありません。仮に売りに出ていたとしても、建築条件が付いていたり、やはり需要がある場合はそうやって販売業者が抱き合わせで商売しようと考えるものです。空き家を狙うのは好立地の更地をゲットする賢い手法ではありますが、昨今空きやビジネスが活発化しており、好立地の空き家を手に入れるハードルも高いです。</p><p>中古であれば、これらのハードルを一気にクリアできます。もちろん、そういう狙いで中古ガレージハウスも競争率は高いです。売りに出ているのを見つけたら即動かないと、好条件のガレージハウスはすぐに売れてしまいます。<br /></p>
          <h3>欲しい条件を事前に決めておく</h3>
          <p>自分がガレージハウスに何を求めているのか。</p>
          <ul className="content-list">
            <li>ガレージに必要な寸法</li>
            <li>最低限必要な設備</li>
            <li>あれば嬉しい装備</li>
            <li>居住空間に求める条件</li>
            <li>買ってそのまま使うか、リノベ前提か</li>
            <li>立地の条件</li>
            <li>総予算</li>
            <li>各条件の優先順位</li>
          </ul>
          <p>こういったことを、あらかじめ決めておく。これが非常に大事です。物件が出てから迷っていると、好条件の中古ガレージハウスはすぐになくなってしまいます。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="写真から選ぶ" />
          <PhotoTileGrid items={[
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
          href: "/garage/rent",
          src: "/images/rent-0-b.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "買う・建てるには踏み切れない。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
