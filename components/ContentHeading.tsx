import type { ReactNode } from "react";

type ContentHeadingProps = {
  children: ReactNode;
  level?: 2 | 3;
  id?: string;
};

export default function ContentHeading({
  children,
  level = 2,
  id,
}: ContentHeadingProps) {
  if (level === 3) {
    return (
      <h3
        id={id}
        className="content-heading content-heading--h3"
      >
        {children}
      </h3>
    );
  }

  return (
    <h2
      id={id}
      className="content-heading content-heading--h2"
    >
      {children}
    </h2>
  );
}