import type { ReactNode } from "react";

export type SpecListItem = {
  label: ReactNode;
  value: ReactNode;
};

type SpecListProps = {
  items: SpecListItem[];
};

export default function SpecList({
  items,
}: SpecListProps) {
  return (
    <dl className="spec-list">
      {items.map((item, index) => (
        <div
          className="spec-list__row"
          key={index}
        >
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}