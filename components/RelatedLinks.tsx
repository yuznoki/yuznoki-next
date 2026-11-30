import Link from "next/link";

export type RelatedLinkItem = {
  href: string;
  label: string;
  external?: boolean;
};

type RelatedLinksProps = {
  title?: string;
  items: RelatedLinkItem[];
};

export default function RelatedLinks({
  title = "関連リンク",
  items,
}: RelatedLinksProps) {
  return (
    <aside className="related-links">
      <h2 className="related-links__title">
        {title}
      </h2>

      <ul className="related-links__list">
        {items.map((item) => (
          <li key={item.href}>
            {item.external ? (
              <a
                href={item.href}
                className="related-links__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            ) : (
              <Link
                href={item.href}
                className="related-links__link"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}