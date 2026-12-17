import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import ArticleCardGrid from "@/components/ArticleCardGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "空き家とリスク",
  description: "",
};

export const sitemapTitle = "空き家とリスク";

export default function Akiyarisk() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/risk-0-p.webp"
        mobileSrc="/images/risk-0-s.webp"
        alt="空き家とリスク"
        titleLines={["空き家とリスク"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>空き家とリスク</h2>
          <p>空き家を放置することは、非常にリスクが高い行為です。以前はそれほどでもありませんでした。だから放置する人が多く、地域も国も困っていました。「不動産は価値がある。だから放置するなんてもったいないこと、するはずがない。」そんな前提で制度を設計していたのでしょう。<br />そこで国はこれを問題視して、ついに2014年、空家等対策の推進に関する特別措置法（空家特措法）を制定しました。さらにその後、空家特措法の改正の他にも、民法その他の改正も行われ、一通り、仕組みの設計は完了しています。これから実運用がはじまるという段階になっています。以下、主な法改正ごとにリスクを見ていきましょう。</p>
          <h3>空家等対策の推進に関する特別措置法</h3>
          <p></p>
          <h3>空き家と不動産登記法</h3>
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
          description: "小美玉市の空き家と相続事情",
        },
        {
          href: "/akiya/ibaraki/ishioka",
          src: "/images/akiya-ishioka-0-c.webp",
          alt: "石岡市の空き家と相続事情",
          title: "石岡市の空き家と相続事情",
          description: "石岡市の空き家と相続事情説明",
        },
        {
          href: "/akiya/ibaraki/kasumigaura",
          src: "/images/akiya-kasumigaura-0-c.webp",
          alt: "かすみがうら市の空き家と相続事情",
          title: "かすみがうら市の空家と相続",
          description: "かすみがうら市の空き家と相続事情",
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
