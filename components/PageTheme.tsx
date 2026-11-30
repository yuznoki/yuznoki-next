"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

export type PageThemeName =
  | "default"
  | "garage"
  | "family"
  | "single";

export type HeaderMode =
  | "standard"
  | "transparent";

type PageThemeProps = {
  children: ReactNode;
  theme?: PageThemeName;
  headerMode?: HeaderMode;
};

export default function PageTheme({
  children,
  theme = "default",
  headerMode = "standard",
}: PageThemeProps) {
  useEffect(() => {
    document.body.dataset.headerMode = headerMode;

    return () => {
      document.body.dataset.headerMode = "standard";
    };
  }, [headerMode]);

  return (
    <div
      className={[
        "page-theme",
        `page-theme--${theme}`,
        `page-theme--header-${headerMode}`,
      ].join(" ")}
      data-theme={theme}
      data-header-mode={headerMode}
    >
      {children}
    </div>
  );
}