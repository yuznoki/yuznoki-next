import Link from "next/link";
import type { SiteNode } from "@/lib/get-site-pages";

type SiteMapListProps = {
  pages: SiteNode[];
};

function SiteMapBranch({
  nodes,
}: {
  nodes: SiteNode[];
}) {
  return (
    <ul className="sitemap-list">
      {nodes.map((node) => (
        <li key={node.href}>
          <Link href={node.href}>
            {node.title}
          </Link>

          {node.children.length > 0 && (
            <SiteMapBranch nodes={node.children} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default function SiteMapList({
  pages,
}: SiteMapListProps) {
  return <SiteMapBranch nodes={pages} />;
}