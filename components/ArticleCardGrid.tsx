import Link from "next/link";

export type ArticleCardItem = {
  href: string;
  title: string;
  src?: string;
  alt?: string;
  category?: string;
  description?: string;
};

type ArticleCardGridProps = {
  items: ArticleCardItem[];
};

export default function ArticleCardGrid({
  items,
}: ArticleCardGridProps) {
  return (
    <div className="article-card-grid">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="article-card"
        >
          {item.src && (
            <img
              className="article-card__image"
              src={item.src}
              alt={item.alt ?? ""}
              loading="lazy"
            />
          )}

          <div className="article-card__body">
            {item.category && (
              <span className="article-card__category">
                {item.category}
              </span>
            )}

            <h3 className="article-card__title">
              {item.title}
            </h3>

            {item.description && (
              <p className="article-card__description">
                {item.description}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}