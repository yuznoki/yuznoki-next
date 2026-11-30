import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "利用規約",
  description: "",
};

export const sitemapTitle = "利用規約";

export default function Terms() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/terms-0-p.webp"
        mobileSrc="/images/terms-0-s.webp"
        alt="利用規約"
        titleLines={["利用規約"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>利用規約</h2>
          <p>このサイトはまだ準備中です。会社として準備中の段階で事前準備として構築しているWebサイトです。<br /></p>
          <h3>禁止事項</h3>
          <p>本サイト内のコンテンツは全て個人利用に限って利用を許可するものとし、無断転載や悪用は一切禁止とします。運営者のあらゆる権利の侵害、サイトに対する攻撃、迷惑行為、その他法令や公序良俗に反する行為、または運営者が不適切と判断する一切の行為を禁じます。</p>
          <h3>プライバシーポリシー</h3>
          <p>当サイトは、お問い合わせ時にご提供いただいた個人情報を回答・連絡の目的でのみ利用し、アクセス解析ツール（Cookie等）で収集したデータはサイト改善の目的でのみ利用します。取得した情報は適切に管理し、法令に基づく場合を除き第三者へ提供することはありません。個人情報の開示・削除のご要望は<a href="/company/contact">お問い合わせ</a>までご連絡ください。</p>
          <h3>免責事項</h3>
          <p>当サイトの掲載情報は一般的な情報提供を目的としており、その正確性や最新性を保証するものではありません。当サイトの情報に基づいて生じた損害等について、当サイトは一切の責任を負いかねますのであらかじめご了承ください。なお、掲載内容やリンク先の情報は、予告なく変更・削除されることがあります。</p>
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
