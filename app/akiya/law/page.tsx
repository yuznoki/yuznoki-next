import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "空家の権利と義務",
  description: "空き家や空き地に関する法律関係を整理。",
};

export const sitemapTitle = "空家の権利と義務";

export default function Law() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/law-0-p.webp"
        mobileSrc="/images/law-0-s.webp"
        alt="空家の権利と義務"
        titleLines={["空家の権利と義務"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>空き家・空き地の権利</h2>
          <p></p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="" />
          <PhotoTileGrid items={[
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
          text: "賃貸・リノベ・解体・処分など。",
        },
        {
          href: "/akiya/probate",
          src: "/images/probate-0-b.webp",
          alt: "相続と法律",
          title: "相続と法律",
          text: "遺産分割・遺言・共有・税金・控除など。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
