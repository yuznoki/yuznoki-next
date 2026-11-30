import Link from "next/link";

export type PhotoTileItem = {
  href: string;
  src: string;
  alt: string;
  title: string;
  text?: string;
  price?: string;
};

type PhotoTileGridProps = {
  items: PhotoTileItem[];
  tone?: "overlay" | "white-layer";
};

export default function PhotoTileGrid({
  items,
  tone = "overlay",
}: PhotoTileGridProps) {
  return (
    <div className="photo-tile-grid">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`photo-tile photo-tile--${tone}`}
        >
          <img
            className="photo-tile__image"
            src={item.src}
            alt={item.alt}
            loading="lazy"
          />

          <div className="photo-tile__content">
            <h3 className="photo-tile__title">
              {item.title}
            </h3>

            {item.text && (
              <p className="photo-tile__text">
                {item.text}
              </p>
            )}

            {item.price && (
              <p className="photo-tile__price">
                {item.price}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}