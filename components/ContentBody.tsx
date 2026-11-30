import type { ReactNode } from "react";

type ContentBodyProps = {
  children: ReactNode;
  className?: string;
};

export default function ContentBody({
  children,
  className,
}: ContentBodyProps) {
  const classes = [
    "content-body",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes}>
      {children}
    </article>
  );
}