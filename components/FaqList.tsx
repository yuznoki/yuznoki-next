import type { ReactNode } from "react";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

type FaqListProps = {
  items: FaqItem[];
};

export default function FaqList({
  items,
}: FaqListProps) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details
          className="faq-list__item"
          key={index}
        >
          <summary className="faq-list__question">
            {item.question}
          </summary>

          <div className="faq-list__answer">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}