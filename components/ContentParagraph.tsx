import type { ReactNode } from "react";

type ContentParagraphProps = {
  children: ReactNode;
  className?: string;
};

export default function ContentParagraph({
  children,
  className,
}: ContentParagraphProps) {
  const classes = [
    "content-paragraph",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p className={classes}>
      {children}
    </p>
  );
}