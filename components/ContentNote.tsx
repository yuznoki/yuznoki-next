import type { ReactNode } from "react";

type ContentNoteProps = {
  children: ReactNode;
  variant?: "default" | "caution";
};

export default function ContentNote({
  children,
  variant = "default",
}: ContentNoteProps) {
  const className =
    variant === "caution"
      ? "content-note content-note--caution"
      : "content-note";

  return (
    <aside className={className}>
      {children}
    </aside>
  );
}