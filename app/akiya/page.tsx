import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "空家と相続",
  description: "",
};

export const sitemapTitle = "空家と相続";

export default function Akiya() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/akiya-0-p.webp"
        mobileSrc="/images/akiya-0-s.webp"
        alt="空家と相続"
        titleLines={["新たな土地活用は、", "空家と相続からじはじまる。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>空家と空地が社会問題化している</h2>
          <p>かつては土地神話とまで言われた不動産。<br />今では「負動産」とまで揶揄されるほどに、特に地方では土地建物がお荷物化しています。<br />それでもバブルを知っている世代なら特に、「いつかは」という期待感もあって処分には勇気がいるので、使わないのに持ち続けているというケースも多いのが現状ですね。</p>
          <h2>相続も「争族」と揶揄される時代</h2>
          <p>相続についても空家と似た面があります。本来、我が子や子孫に資産を残すための相続制度。<br />子孫の笑顔を想って残した資産。それが相続。でも現実には災いの元になってしまっているケースがたくさんあります。</p>
          <h2>負動産・争族にしないために</h2>
          <p>放置すれば「負動産」、動かせば「資産」。<br />後回しにすれば「争族」、先手を打てば「円満」。<br />まずは空家と相続に関する正しい知識の整理から。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="" />
          <PhotoTileGrid items={[
        {
          href: "/akiya/law",
          src: "/images/law-0-b.webp",
          alt: "空家の権利と義務",
          title: "空家の権利と義務",
          text: "空き家や空き地に関する法律関係を整理。",
        },
        {
          href: "/akiya/risk",
          src: "/images/risk-0-b.webp",
          alt: "空家とリスク",
          title: "空家とリスク",
          text: "税金や賠償義務、コスト、機会損失など。",
        },
        {
          href: "/akiya/use",
          src: "/images/use-0-b.webp",
          alt: "空家の活用と処分",
          title: "空家の活用と処分",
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
          alt: "空家と相続の相談先",
          title: "空家と相続の相談先",
          text: "司法書士・税理士・弁護士など。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
