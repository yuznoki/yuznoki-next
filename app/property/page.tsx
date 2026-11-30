import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";

export const metadata: Metadata = {
  title: "物件を探す",
  description: "",
};

export const sitemapTitle = "物件を探す";

export default function Property() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="default" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/property-0-p.webp"
        mobileSrc="/images/prpperty-0-s.webp"
        alt="物件を探す"
        titleLines={[]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h3>準備中</h3>
          <p>現在、準備中につき、しばらくお待ちください。</p>
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
