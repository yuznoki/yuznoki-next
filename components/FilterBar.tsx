"use client";

export type FilterBarItem = {
  value: string;
  label: string;
};

type FilterBarProps = {
  items: FilterBarItem[];
  value?: string;
  onChange?: (value: string) => void;
};

export default function FilterBar({
  items,
  value = "",
  onChange,
}: FilterBarProps) {
  return (
    <div
      className="filter-bar"
      role="group"
      aria-label="絞り込み"
    >
      {items.map((item) => {
        const isActive = item.value === value;

        return (
          <button
            key={item.value}
            type="button"
            className={`filter-bar__button${
              isActive ? " is-active" : ""
            }`}
            aria-pressed={isActive}
            onClick={() => onChange?.(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}