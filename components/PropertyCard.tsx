import Link from "next/link";

type PropertyCardProps = {
  href: string;
  src: string;
  alt: string;
  title: string;
  price: string;
  location?: string;
  description?: string;
};

export default function PropertyCard({
  href,
  src,
  alt,
  title,
  price,
  location,
  description,
}: PropertyCardProps) {
  return (
    <article className="property-card">
      <Link
        href={href}
        className="property-card__link"
      >
        <img
          className="property-card__image"
          src={src}
          alt={alt}
          loading="lazy"
        />

        <div className="property-card__body">
          <h3 className="property-card__title">
            {title}
          </h3>

          <p className="property-card__price">
            {price}
          </p>

          {location && (
            <p className="property-card__location">
              {location}
            </p>
          )}

          {description && (
            <p className="property-card__description">
              {description}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}