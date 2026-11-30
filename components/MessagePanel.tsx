import type { ReactNode } from "react";

type MessagePanelProps = {
  title?: string;
  children: ReactNode;
};

export default function MessagePanel({
  title,
  children,
}: MessagePanelProps) {
  return (
    <section className="message-panel">
      {title && (
        <h2 className="message-panel__title">
          {title}
        </h2>
      )}

      <div className="message-panel__body">
        {children}
      </div>
    </section>
  );
}
