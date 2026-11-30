import type { ReactNode } from "react";

type ContentListProps = {
  items: ReactNode[];
  ordered?: boolean;
};

export default function ContentList({
  items,
  ordered = false,
}: ContentListProps) {
  const children = items.map((item, index) => (
    <li key={index}>{item}</li>
  ));

  if (ordered) {
    return (
      <ol className="content-list">
        {children}
      </ol>
    );
  }

  return (
    <ul className="content-list">
      {children}
    </ul>
  );
}