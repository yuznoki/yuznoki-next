import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "会社概要",
  description: "空相人のページです。",
};

export const sitemapTitle = "会社概要";

export default function Company() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/company-0-p.webp"
        mobileSrc="/images/company-0-s.webp"
        alt="会社概要"
        titleLines={["空相人"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>空相人とは？</h2>
          <p>空家と相続を専門とする人です。<br />「空家」と「相続」の頭文字を取りました。<br />読みは「くうそうにん」です。<br /></p>
          <h3>具体的には？</h3>
          <p>空家と相続にお困りの方に、色んな知識を共有しております。<br />このサイト内の隅々までお読み頂ければ、空家と相続に関するお困りごとなら、もう大抵のことは、どうすれば良いかご自身で判断できるようになっていることと思います。<br />それでもどうしても解決できない難解な壁にぶつかってしまったら、遠慮なくご相談ください。出来る範囲でお力になります。</p>
          <h3>くうそう人との関係は？</h3>
          <p>知り合いではありますが、同一人物ではありません。<br />くうそう人はシャイな人なので、空相人以外とは会いません。<br />そのため連絡役のようなことをやったりはしております。</p>
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
