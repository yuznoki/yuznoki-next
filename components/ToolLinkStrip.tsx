import Link from "next/link";

export type ToolLinkItem = {
  href: string;
  label: string;
  external?: boolean;
};

type ToolLinkStripProps = {
  items: ToolLinkItem[];
};

export default function ToolLinkStrip({
  items,
}: ToolLinkStripProps) {
  return (
    <nav
      className="tool-link-strip"
      aria-label="関連ツール"
    >
      {items.map((item) =>
        item.external ? (
          <a
            key={item.href}
            href={item.href}
            className="link-button link-button--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className="link-button link-button--secondary"
          >
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}