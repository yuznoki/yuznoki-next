import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import ContentBody from "@/components/ContentBody";
import ContentHeading from "@/components/ContentHeading";
import SiteMapList from "@/components/SiteMapList";
import { getSiteTree } from "@/lib/get-site-pages";

export const metadata: Metadata = {
  title: "サイトマップ",
};

export const sitemapTitle = "サイトマップ";

export default function SitemapPage() {
  const pages = getSiteTree();

  return (
    <>
      <Breadcrumb pages={pages} />

      <ContentBody>
        <ContentHeading level={2}>
          サイトマップ
        </ContentHeading>

        <SiteMapList pages={pages} />
      </ContentBody>
    </>
  );
}