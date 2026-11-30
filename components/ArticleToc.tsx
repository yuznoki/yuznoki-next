"use client";

import { useState } from "react";

export type ArticleTocItem = {
  id: string;
  label: string;
};

type ArticleTocProps = {
  items: ArticleTocItem[];
  title?: string;
};

export default function ArticleToc({
  items,
  title = "目次",
}: ArticleTocProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <nav
      className="article-toc"
      aria-label="目次"
    >
      <button
        type="button"
        className="article-toc__toggle"
        aria-expanded={isOpen}
        onClick={() =>
          setIsOpen((current) => !current)
        }
      >
        {title}
        <span aria-hidden="true">
          {isOpen ? "▲" : "▼"}
        </span>
      </button>

      <ol
        className="article-toc__list"
        hidden={!isOpen}
      >
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}