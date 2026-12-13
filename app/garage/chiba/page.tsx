import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import ArticleCardGrid from "@/components/ArticleCardGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "千葉県のガレージハウス事情",
  description: "千葉県でガレージハウスを借りる。建てる。買う。貸す。売る。千葉県のガレージハウス事情をお伝えします。",
};

export const sitemapTitle = "千葉県のガレージハウス事情";

export default function Chiba() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/chiba-0-p.webp"
        mobileSrc="/images/chiba-0-s.webp"
        alt="千葉県のガレージハウス事情"
        titleLines={["千葉で、", "ガレージハウス。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>千葉のガレージハウス事情</h2>
          <p>千葉県のガレージハウス需要は幅広く、都市部の単身居住者向けや、マリンレジャー地域のセカンドハウス向けに加え、郊外型の定住用までさまざまです。さらに都市部では事業向け・法人契約型も普及しています。</p>
          </div>
        </div>
      </section>

      <HeroFull
        src="/images/chiba-1-p.webp"
        mobileSrc="/images/chiba-1-s.webp"
        alt="千葉の海のレジャー/サーフィン"
        titleLines={[]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h3>千葉は定住とレジャー天国</h3>
          <p>千葉はサーフィン等のマリンレジャー天国です。サーフィンの他にもカヤックやダイビング・シュノーケリング、釣り・クルージング、海水浴、潮干狩り等、実に様々なレジャーがあります。九十九里は広大な砂浜を擁し、初心者にも安心して楽しめる環境。外房はダイナミックな岩場と入り江を持つ外海。内房は東京湾内の穏やかな環境。実に変化に富んだ魅力的なマリンレジャーの地です。しかも東京都心部からのアクセスが良く日帰りも可能。滞在地としても充分な魅力ある館山や鴨川といったリゾート拠点。<br />その一方で湘南等の神奈川方面の海と比べて圧倒的に安い土地。リゾート型ガレージハウスの候補地として申し分ないエリアです。</p>
          </div>
        </div>
      </section>

      <HeroFull
        src="/images/chiba-2-p.webp"
        mobileSrc="/images/chiba-2-s.webp"
        alt="千葉の海のレジャー/シュノーケリング"
        titleLines={[]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h3>千葉の都市部は東京と直結</h3>
          <p>一方で、浦安市、市川市、船橋市、千葉市、木更津市といった千葉県西部は東京と直結しており、東京通勤圏内であると同時に千葉側自体もしっかりした都市です。そのため自宅としての居住用ガレージハウス需要も確実にあります。賃貸ガレージハウスにおいては、法人契約となるケースも多く、自宅のほか、事務所や倉庫、店舗としての需要もあります。大工さん等の職人層が自宅兼倉庫兼車庫兼作業場として活用しているケースも多々あります。</p>
          </div>
        </div>
      </section>

      <HeroFull
        src="/images/chiba-3-p.webp"
        mobileSrc="/images/chiba-3-s.webp"
        alt="大工の自宅兼倉庫兼車庫兼作業場としても人気のガレージハウス"
        titleLines={[]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h3>千葉の海沿いガレージハウス</h3>
          <p>海沿いガレージハウスには、セカンドハウス需要に加えて定住需要もあります。都内や千葉西部の都市部の自宅とは別に週末利用の別荘として使うケースと、リゾート定住型でこちらに居を構えるケースがあります。ガレージハウスの設備等において明確に違いがありますので、区別したほうが良いです。</p>
          <p>それと注意点ですが、ガレージハウスに限らず、海沿いには塩害があります。家も車も、金属は潮風で錆びます。建物は耐塩害仕様のものを使う必要があり、車やバイクはこまめに水洗いできるよう外回りの便利な位置への水栓の設置は必須です。海岸線に建てる場合だけでなく、海岸線から数kmの範囲では考慮したほうが良いです。</p>
          <h3>千葉のガレージハウスの賃貸・売買事情</h3>
          <p>千葉のガレージハウスを借りたり貸したり、また買ったり売ったりする際に気をつけるべきこと。それは用途をきっちり想定すること。車好きの会社員が自宅として求めるものと、都会の富裕層サーファーが求めるもの、田舎暮らしの定住者が求めるものでは、同じガレージハウスでも全く違うものになります。結果的に、入口も出口も、全然違うものになったりするものです。そういう需要と供給の入口・出口をしっかり見極めてマッチングさせられるかどうか。借りるも貸すも、買うも売るも、それ次第で結果が大きく変わってきます。面倒だけれども面白い。これもガレージハウスの魅力です。</p>
          <p><span style={{ display: "block", width: "100%", maxWidth: "860px", marginInline: "auto", textAlign: "right", lineHeight: "1.8" }}>公開：2026年12月2日</span><span style={{ display: "block", width: "100%", maxWidth: "860px", marginInline: "auto", textAlign: "right", lineHeight: "1.8" }}>最終更新：2026年12月3日</span></p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Other Area" />
          <ArticleCardGrid items={[
        {
          href: "/garage/tokyo",
          src: "/images/tokyo-0-c.webp",
          alt: "東京のガレージハウス事情",
          title: "東京のガレージハウス事情",
          description: "東京のガレージハウスは今、土地が高く法規制が厳しいものの、富裕層を中心とした高需要から極めて活況。郊外化の流れがあります。",
        },
        {
          href: "/garage/saitama",
          src: "/images/saitama-0-c.webp",
          alt: "埼玉のガレージハウス事情",
          title: "埼玉のガレージハウス事情",
          description: "埼玉のガレージハウスは今、高速道路のIC付近を中心に賃貸ガレージハウス建設が盛ん。東京からの需要・供給が流れてきている。",
        },
        {
          href: "/garage/ibaraki",
          src: "/images/ibaraki-0-c.webp",
          alt: "茨城のガレージハウス事情",
          title: "茨城のガレージハウス事情",
          description: "茨城のガレージハウスは今、つくば・水戸周辺の賃貸需要と、地元民による注文建築需要の二本立て。建売はこれから伸びるかどうか工夫次第か。",
        }
      ]} />
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Garage House" />
          <PhotoTileGrid items={[
        {
          href: "/garage/house",
          src: "/images/house-0-b.webp",
          alt: "ガレージハウス",
          title: "ガレージハウス",
          text: "ガレージとともにある家。",
        },
        {
          href: "/garage/build",
          src: "/images/build-0-b.webp",
          alt: "ガレージハウス注文建築",
          title: "ガレージハウス注文建築",
          text: "こだわり、余すところなく形にする。",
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
