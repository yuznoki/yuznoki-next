"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteNode } from "@/lib/get-site-pages";
import MobileMenu from "@/components/MobileMenu";

type SiteHeaderProps = {
  pages: SiteNode[];
};

type MenuItem = {
  label: string;
  href?: string;
  external?: boolean;
  children?: SiteNode[];
};

function normalizeHref(href: string) {
  return href === "/" ? "/" : `${href.replace(/\/+$/, "")}/`;
}

function findPage(
  pages: SiteNode[],
  href: string
): SiteNode | undefined {
  const target = normalizeHref(href);

  for (const page of pages) {
    if (normalizeHref(page.href) === target) {
      return page;
    }

    const child = findPage(page.children, target);

    if (child) {
      return child;
    }
  }

  return undefined;
}

function getHeaderMode() {
  return document.querySelector(
    ".site-main .page-theme--header-transparent"
  )
    ? "transparent"
    : "standard";
}

export default function SiteHeader({
  pages,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [isAtTop, setIsAtTop] = useState(true);
  const [headerMode, setHeaderMode] = useState<
    "standard" | "transparent"
  >("standard");

  useEffect(() => {
    const updateHeader = () => {
      setIsAtTop(window.scrollY <= 1);
      setHeaderMode(getHeaderMode());
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
      passive: true,
    });

    const main = document.querySelector(".site-main");
    const observer = new MutationObserver(updateHeader);

    if (main) {
      observer.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "data-header-mode"],
      });
    }

    return () => {
      window.removeEventListener("scroll", updateHeader);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [pathname]);

  const menuItems = useMemo<MenuItem[]>(() => {
    const propertyPage = findPage(pages, "/property/");
    const companyPage = findPage(pages, "/company/");

    const fixedTopLevelHrefs = new Set([
      "/",
      "/property/",
      "/company/",
      "/sitemap/",
    ]);

    const contentPages = pages.filter(
      (page) =>
        !fixedTopLevelHrefs.has(normalizeHref(page.href))
    );

    return [
      {
        label: "コンテンツ",
        children: contentPages,
      },
      {
        label: "物件を探す",
        href: propertyPage?.href ?? "/property/",
        children: propertyPage?.children ?? [],
      },
      {
        label: "会社概要",
        href: companyPage?.href ?? "/company/",
        children: companyPage?.children ?? [],
      },
      {
        label: "くうそう人",
        href: "https://kusonin.com/",
        external: true,
      },
      {
        label: "サイトマップ",
        href: "/sitemap/",
      },
    ];
  }, [pages]);

  const isTransparent =
    headerMode === "transparent" && isAtTop;

  const closeDesktopMenu = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  return (
    <header
      className={[
        "site-header",
        isAtTop ? "is-at-top" : "",
        isTransparent
          ? "site-header--transparent"
          : "site-header--standard",
      ]
        .filter(Boolean)
        .join(" ")}
      data-header-mode={headerMode}
    >
      <div className="site-header__main">
        <div className="site-container site-header__inner">
          <Link
            href="/"
            className="site-logo"
            onClick={closeDesktopMenu}
          >
            空相人
          </Link>

          <nav
            className="desktop-nav"
            aria-label="メインメニュー"
          >
            {menuItems.map((item) => {
              const hasChildren =
                item.children && item.children.length > 0;

              return (
                <div
                  className="desktop-nav__item"
                  key={item.label}
                >
                  {item.href ? (
                    item.external ? (
                      <a
                        href={item.href}
                        className="desktop-nav__link"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeDesktopMenu}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="desktop-nav__link"
                        onClick={closeDesktopMenu}
                      >
                        {item.label}
                      </Link>
                    )
                  ) : (
                    <button
                      type="button"
                      className="desktop-nav__button"
                      aria-haspopup="true"
                    >
                      {item.label}
                    </button>
                  )}

                  {hasChildren && (
                    <div className="desktop-nav__dropdown">
                      <ul className="desktop-nav__dropdown-list">
                        {item.children?.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="desktop-nav__dropdown-link"
                              onClick={closeDesktopMenu}
                            >
                              {child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <MobileMenu pages={pages} />
        </div>
      </div>
    </header>
  );
}
