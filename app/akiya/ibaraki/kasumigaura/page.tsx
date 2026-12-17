import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import ArticleCardGrid from "@/components/ArticleCardGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "かすみがうら市の空き家と相続事情",
  description: "石岡市で親から相続した実家や、使わなくなった自宅の処分・活用でお悩みの方へ。",
};

export const sitemapTitle = "かすみがうら市の空き家と相続事情";

export default function Akiyakasumigaura() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/akiya-kasumigaura-0-p.webp"
        mobileSrc="/images/akiya-kasumigaura-0-s.webp"
        alt="かすみがうら市の空き家と相続事情"
        titleLines={["かすみがうらの空き家を、どうする？"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>かすみがうら市の空き家の現状</h2>
          <p></p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Area Guide" />
          <ArticleCardGrid items={[
        {
          href: "/akiya/ibaraki/omitama",
          src: "/images/akiya-omitama-0-c.webp",
          alt: "小美玉市の空き家と相続事情",
          title: "小美玉市の空き家と相続事情",
          description: "小美玉市の空き家は、相続した実家と、東京都民所有の昭和期に分譲されて廃墟化した別荘物件が混在。市の補助金は市外からの転入者向け。",
        },
        {
          href: "/akiya/ibaraki/ishioka",
          src: "/images/akiya-ishioka-0-c.webp",
          alt: "石岡市の空き家と相続事情",
          title: "石岡市の空家と相続事情",
          description: "石岡市の空き家と相続事情",
        },
        {
          href: "/akiya/ibaraki",
          src: "/images/akiya-ibaraki-0-c.webp",
          alt: "茨城県の空き家と相続事情",
          title: "茨城県の空き家と相続事情",
          description: "茨城県の空き家は、まだ使える。農村部特有の事情と、東京通勤圏の異なる事情が混在するエリア。自治体ごとの制度の違いに注目する重要性。",
        }
      ]} />
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="Akiya Guide" />
          <PhotoTileGrid items={[
        {
          href: "/akiya/law",
          src: "/images/law-0-b.webp",
          alt: "空き家の権利と義務",
          title: "空き家の権利と義務",
          text: "空き家や空き地に関する法律関係を整理。",
        },
        {
          href: "/akiya/risk",
          src: "/images/risk-0-b.webp",
          alt: "空き家とリスク",
          title: "空き家とリスク",
          text: "税金や賠償義務、コスト、機会損失など。",
        },
        {
          href: "/akiya/use",
          src: "/images/use-0-b.webp",
          alt: "空き家の活用と処分",
          title: "空き家の活用と処分",
          text: "賃貸・リノベ・解体・売却など。",
        },
        {
          href: "/akiya/probate",
          src: "/images/probate-0-b.webp",
          alt: "相続と法律",
          title: "相続と法律",
          text: "遺産分割・遺言・共有・税金・控除など。",
        },
        {
          href: "/akiya/obli",
          src: "/images/obli-0-b.webp",
          alt: "相続の義務と期限",
          title: "相続の義務と期限",
          text: "登記・税申告・相続放棄など。",
        },
        {
          href: "/akiya/soudan",
          src: "/images/soudan-0-b.webp",
          alt: "空き家と相続の相談先",
          title: "空き家と相続の相談先",
          text: "司法書士・税理士・弁護士など。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
