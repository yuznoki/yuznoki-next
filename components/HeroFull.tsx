import type { ReactNode } from "react";

type HeroFullProps = {
  src: string;
  alt: string;

  /*
   * 推奨：
   * エディタでは1行ずつ配列として管理する。
   * 例 ["ガレージと暮らす。", "それが、最高の贅沢。"]
   */
  titleLines?: string[];

  /*
   * 既存ページとの互換用。
   * titleLinesが指定されていない場合だけ使用する。
   */
  title?: ReactNode;

  mobileSrc?: string;
  tone?: "dark" | "light";
  priority?: boolean;
};

export default function HeroFull({
  src,
  alt,
  titleLines,
  title,
  mobileSrc,
  tone = "dark",
  priority = false,
}: HeroFullProps) {
  return (
    <section
      className={`hero-full hero-full--${tone}`}
    >
      <picture className="hero-full__picture">
        {mobileSrc && (
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            srcSet={mobileSrc}
          />
        )}

        <img
          className="hero-full__image"
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={
            priority ? "high" : "auto"
          }
        />
      </picture>

      <div className="hero-full__title-wrap">
        <div className="site-container">
          <div className="hero-full__title-panel">
            <h1 className="hero-full__title">
              {titleLines
                ? titleLines.map(
                    (line, index) => (
                      <span
                        className="hero-full__title-line"
                        key={`${line}-${index}`}
                      >
                        {line}
                      </span>
                    )
                  )
                : title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}