"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteNode } from "@/lib/get-site-pages";

type BreadcrumbProps = {
  pages: SiteNode[];
  position?: "top" | "bottom";
};

type BreadcrumbItem = {
  href: string;
  title: string;
};

function normalizeHref(href: string) {
  return href === "/"
    ? "/"
    : `${href.replace(/\/+$/, "")}/`;
}

function findPath(
  nodes: SiteNode[],
  targetHref: string,
  parents: BreadcrumbItem[] = []
): BreadcrumbItem[] | undefined {
  const target = normalizeHref(targetHref);

  for (const node of nodes) {
    const current: BreadcrumbItem = {
      href: node.href,
      title: node.title,
    };

    if (normalizeHref(node.href) === target) {
      return [...parents, current];
    }

    const childPath = findPath(
      node.children,
      target,
      [...parents, current]
    );

    if (childPath) {
      return childPath;
    }
  }

  return undefined;
}

export default function Breadcrumb({
  pages,
  position = "top",
}: BreadcrumbProps) {
  const pathname = usePathname();

  const items = useMemo(() => {
    if (pathname === "/") {
      return [];
    }

    const pagePath =
      findPath(pages, pathname) ?? [];

    return [
      {
        href: "/",
        title: "トップページ",
      },
      ...pagePath.filter(
        (item) =>
          normalizeHref(item.href) !== "/"
      ),
    ];
  }, [pages, pathname]);

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      className={[
        "breadcrumb",
        `breadcrumb--${position}`,
      ].join(" ")}
      aria-label={
        position === "bottom"
          ? "ページ下部のパンくずリスト"
          : "パンくずリスト"
      }
    >
      <div className="site-container">
        <ol className="breadcrumb__list">
          {items.map((item, index) => {
            const isCurrent =
              index === items.length - 1;

            return (
              <li
                className="breadcrumb__item"
                key={item.href}
              >
                {isCurrent ? (
                  <span
                    className="breadcrumb__current"
                    aria-current="page"
                  >
                    {item.title}
                  </span>
                ) : (
                  <Link href={item.href}>
                    {item.title}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}