import type { ReactNode } from "react";

type ContentImageTextProps = {
  src: string;
  alt: string;
  children: ReactNode;
  imagePosition?: "left" | "right";
};

export default function ContentImageText({
  src,
  alt,
  children,
  imagePosition = "left",
}: ContentImageTextProps) {
  const className =
    imagePosition === "right"
      ? "content-image-text content-image-text--right"
      : "content-image-text";

  return (
    <div className={className}>
      <img
        className="content-image-text__image"
        src={src}
        alt={alt}
        loading="lazy"
      />

      <div className="content-image-text__body">
        {children}
      </div>
    </div>
  );
}