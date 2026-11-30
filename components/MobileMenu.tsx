"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteNode } from "@/lib/get-site-pages";

type MobileMenuProps = {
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

function flattenPages(pages: SiteNode[]): SiteNode[] {
  return pages.flatMap((page) => [
    page,
    ...flattenPages(page.children),
  ]);
}

export default function MobileMenu({
  pages,
}: MobileMenuProps) {
  const pathname = usePathname();
  const scrollPosition = useRef(0);

  const [isOpen, setIsOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<
    Record<string, boolean>
  >({});

  const allPages = useMemo(
    () => flattenPages(pages),
    [pages]
  );

  const currentPage = useMemo(() => {
    const currentHref = normalizeHref(pathname);

    return allPages.find(
      (page) =>
        normalizeHref(page.href) === currentHref
    );
  }, [allPages, pathname]);

  const menuItems = useMemo<MenuItem[]>(() => {
    const propertyPage = findPage(pages, "/property/");
    const companyPage = findPage(pages, "/company/");

    const fixedHrefs = new Set([
      "/",
      "/property/",
      "/company/",
      "/sitemap/",
    ]);

    const contentPages = pages.filter(
      (page) =>
        !fixedHrefs.has(normalizeHref(page.href))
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

  const openMenu = () => {
    scrollPosition.current = window.scrollY;

    document.body.classList.add("mobile-menu-open");

    setIsOpen(true);
  };

  const closeMenu = () => {
    const restorePosition = scrollPosition.current;

    setIsOpen(false);
    setOpenGroups({});

    document.body.classList.remove("mobile-menu-open");

    requestAnimationFrame(() => {
      window.scrollTo({
        top: restorePosition,
        left: 0,
        behavior: "auto",
      });
    });
  };

  const toggleGroup = (label: string) => {
    setOpenGroups((current) => ({
      ...current,
      [label]: !current[label],
    }));
  };

  useEffect(() => {
    return () => {
      document.body.classList.remove(
        "mobile-menu-open"
      );
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [isOpen]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu__button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu-overlay"
        aria-label="メニューを開く"
        onClick={openMenu}
      >
        <span aria-hidden="true">☰</span>
      </button>

      {isOpen && (
        <div
          id="mobile-menu-overlay"
          className="mobile-menu__overlay"
        >
          <div className="mobile-menu__top">
            <Link href="/" onClick={closeMenu}>
              空相人
            </Link>

            <button
              type="button"
              className="mobile-menu__button"
              aria-label="メニューを閉じる"
              onClick={closeMenu}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="mobile-menu__current">
            現在地：
            {currentPage?.title ?? "トップページ"}
          </div>

          <nav
            className="mobile-menu__nav"
            aria-label="モバイルメニュー"
          >
            {menuItems.map((item) => {
              const hasChildren =
                (item.children?.length ?? 0) > 0;

              const isGroupOpen =
                openGroups[item.label] ?? false;

              return (
                <div
                  className="mobile-menu__group"
                  key={item.label}
                >
                  <div className="mobile-menu__row">
                    {item.href ? (
                      item.external ? (
                        <a
                          href={item.href}
                          className="mobile-menu__link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="mobile-menu__link"
                          onClick={closeMenu}
                        >
                          {item.label}
                        </Link>
                      )
                    ) : (
                      <button
                        type="button"
                        className="mobile-menu__link"
                        onClick={() =>
                          toggleGroup(item.label)
                        }
                      >
                        {item.label}
             </button>
                    )}

                    {hasChildren && (
                      <button
                        type="button"
                        className="mobile-menu__toggle"
                        aria-expanded={isGroupOpen}
                        aria-label={`${item.label}の項目を${
                          isGroupOpen
                            ? "閉じる"
                            : "開く"
                        }`}
                        onClick={() =>
                          toggleGroup(item.label)
                        }
                      >
                        <span aria-hidden="true">
                          {isGroupOpen ? "▲" : "▼"}
                        </span>
                      </button>
                    )}
                  </div>

                  {hasChildren && (
                    <ul
                      className="mobile-menu__subnav"
                      hidden={!isGroupOpen}
                    >
                      {item.children?.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={closeMenu}
                          >
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}