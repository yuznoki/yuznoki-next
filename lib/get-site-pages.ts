import fs from "node:fs";
import path from "node:path";

export type SiteNode = {
  href: string;
  title: string;
  children: SiteNode[];
};

type FlatPage = {
  href: string;
  title: string;
  segments: string[];
};

const APP_DIRECTORY = path.join(process.cwd(), "app");

const EXCLUDED_SEGMENTS = new Set(["api", "sitemap"]);

const PAGE_FILE_PATTERN = /^page\.(tsx|ts|jsx|js)$/;

const isRouteGroup = (segment: string) =>
  segment.startsWith("(") && segment.endsWith(")");

const isHidden = (segment: string) =>
  segment.startsWith("_") || segment.startsWith(".");

const isDynamic = (segment: string) =>
  segment.startsWith("[") && segment.endsWith("]");

const visibleSegments = (segments: string[]) =>
  segments.filter((segment) => !isRouteGroup(segment));

function toHref(segments: string[]) {
  const visible = visibleSegments(segments);

  if (visible.length === 0) {
    return "/";
  }

  return `/${visible.join("/")}/`;
}

function fallbackTitle(href: string) {
  if (href === "/") {
    return "トップページ";
  }

  const lastSegment = href
    .split("/")
    .filter(Boolean)
    .at(-1);

  if (!lastSegment) {
    return href;
  }

  return decodeURIComponent(lastSegment).replace(/[-_]+/g, " ");
}

function readTitle(filePath: string, href: string) {
  const source = fs.readFileSync(filePath, "utf8");

  const sitemapTitle = source.match(
    /export\s+const\s+sitemapTitle\s*=\s*["'`]([^"'`]+)["'`]/
  )?.[1];

  if (sitemapTitle) {
    return sitemapTitle.trim();
  }

  const metadataTitle = source.match(
    /(?:export\s+const\s+metadata[\s\S]*?)title\s*:\s*["'`]([^"'`]+)["'`]/
  )?.[1];

  if (metadataTitle) {
    return metadataTitle.trim();
  }

  const h1Title = source.match(
    /<h1(?:\s[^>]*)?>\s*([^<{]+?)\s*<\/h1>/
  )?.[1];

  if (h1Title) {
    return h1Title.trim();
  }

  return fallbackTitle(href);
}

function walk(
  directory: string,
  segments: string[],
  pages: FlatPage[]
) {
  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    if (isHidden(entry.name)) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      if (
        EXCLUDED_SEGMENTS.has(entry.name) ||
        isDynamic(entry.name)
      ) {
        continue;
      }

      walk(fullPath, [...segments, entry.name], pages);
      continue;
    }

    if (!PAGE_FILE_PATTERN.test(entry.name)) {
      continue;
    }

    const href = toHref(segments);

    pages.push({
      href,
      title: readTitle(fullPath, href),
      segments: visibleSegments(segments),
    });
  }
}

function parentHrefFor(page: FlatPage) {
  if (page.segments.length <= 1) {
    return undefined;
  }

  const parentSegments = page.segments.slice(0, -1);

  return `/${parentSegments.join("/")}/`;
}

function sortTree(nodes: SiteNode[]) {
  nodes.sort((a, b) =>
    a.href.localeCompare(b.href, "ja", {
      numeric: true,
    })
  );

  for (const node of nodes) {
    sortTree(node.children);
  }

  return nodes;
}

export function getSiteTree(): SiteNode[] {
  if (!fs.existsSync(APP_DIRECTORY)) {
    return [];
  }

  const pages: FlatPage[] = [];

  walk(APP_DIRECTORY, [], pages);

  const uniquePages = [
    ...new Map(
      pages.map((page) => [page.href, page])
    ).values(),
  ];

  const nodes = new Map<string, SiteNode>();

  for (const page of uniquePages) {
    nodes.set(page.href, {
      href: page.href,
      title: page.title,
      children: [],
    });
  }

  const roots: SiteNode[] = [];

  for (const page of uniquePages) {
    const node = nodes.get(page.href);

    if (!node) {
      continue;
    }

    const parentHref = parentHrefFor(page);
    const parent = parentHref
      ? nodes.get(parentHref)
      : undefined;

    if (parent) {
      parent.children.push(node);
    } else {
      roots.push(node);
    }
  }

  return sortTree(roots);
}

export function getSitePages(): SiteNode[] {
  const flatten = (nodes: SiteNode[]): SiteNode[] =>
    nodes.flatMap((node) => [
      node,
      ...flatten(node.children),
    ]);

  return flatten(getSiteTree());
}

export function findSiteNode(
  href: string
): SiteNode | undefined {
  const normalizedHref =
    href === "/" ? "/" : `${href.replace(/\/+$/, "")}/`;

  return getSitePages().find(
    (page) => page.href === normalizedHref
  );
}