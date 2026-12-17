import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import ArticleCardGrid from "@/components/ArticleCardGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "茨城県の空き家と相続事情",
  description: "茨城県の空き家と相続事情",
};

export const sitemapTitle = "茨城県の空き家と相続事情";

export default function Akiyaibaraki() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/akiya-ibaraki-0-p.webp"
        mobileSrc="/images/akiya-ibaraki-0-s.webp"
        alt="茨城県の空き家と相続事情"
        titleLines={["茨城の空き家を、どうする？"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>茨城県の空き家は、まだ使える</h2>
          <p>茨城県は、空き家は多いが、まだ使える空き家が多い地域だと言えます。<br />データ（<a href="https://www.e-stat.go.jp/stat-search/database?page=1&amp;toukei=00200522&amp;kikan=00200&amp;tstat=000001207800" target="_blank" rel="noopener noreferrer">令和５年住宅・土地統計調査</a>）で見てみると、県内の空き家は約19万6千戸（空き家率14.1%・全国平均13.8%超）です。全国平均より、やや空き家は多い地域です。<br />ただ、「賃貸・売却用及び二次的住宅を除く空き家」（93,200戸）のうち、「腐朽・破損のない空き家」が、71,100戸あります。つまり空き家の7割以上はまだ使える空き家ということです。<br />※<a href="https://www.pref.ibaraki.jp/doboku/jutaku/minkan/06kodate/akiyatoutaisaku.html" target="_blank" rel="noopener noreferrer">茨城県空家等対策ページ</a>内、<a href="https://www.pref.ibaraki.jp/doboku/jutaku/minkan/akiya/akiya.html" target="_blank" rel="noopener noreferrer">「空き家活用施策検討業務」の結果について</a></p><p></p>
          <h3>使えるのに、使わない理由</h3>
          <p>建物自体はまだ使えるのに、使っていないのには理由があります。<br />敷地が広すぎる。畑や山林（農地）がセットになっている。そういう事情が絡んでいる物件が多く、農地法の手続きや、境界・接道の整理がネックとなって、市場に出せずに塩漬けになっているようなケースが多くみられます。</p>
          <h3>TX沿線と、それ以外の地域</h3>
          <p>ただ、茨城県の空き家事情を考える上で、東京通勤圏と、それ以外では完全に分けて考える必要があります。<br />東京通勤圏では、空き家は少なく、特につくばエクスプレス沿線では極めて空き家率は低くなっています。ですから同じ茨城県内とは言え、そのエリアによって事情は大きく違います。それによって各自治体の方針も違ってきますので、市町村別に事情を詳しく見ておく必要があります。</p>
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
          description: "石岡市の空き家と相続事情",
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
