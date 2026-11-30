import Link from "next/link";
import type { ReactNode } from "react";

export type CtaBandLink = {
  href: string;
  label: string;
  external?: boolean;
};

type CtaBandProps = {
  title: string;
  text?: ReactNode;
  links: CtaBandLink[];
};

export default function CtaBand({
  title,
  text,
  links,
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="site-container cta-band__inner">
        <div className="cta-band__content">
          <h2 className="cta-band__title">
            {title}
          </h2>

          {text && (
            <div className="cta-band__text">
              {text}
            </div>
          )}
        </div>

        <div className="cta-band__buttons">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="link-button link-button--secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="link-button link-button--secondary"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}