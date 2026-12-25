import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Root as MdastRoot, Blockquote, Paragraph } from "mdast";
import type { Root as HastRoot, Element, Parent } from "hast";
import { FILE_ROUTES, MCP_ANCHOR_ROUTES } from "./nav";

export type RenderOptions = {
  /** Rewrite the source file's own `#anchor` links through the MCP page map. */
  mcpAnchors?: boolean;
};

function rewriteHref(
  url: string,
  options: RenderOptions,
): string | null {
  if (url.startsWith("#")) {
    if (options.mcpAnchors) {
      const target = MCP_ANCHOR_ROUTES[url];
      if (target) return target;
    }
    return null;
  }
  const mdMatch = /^(?:\.\/)?([a-z0-9-]+\.md)(?:#(.+))?$/.exec(url);
  if (!mdMatch) return null;
  const [, file, hash] = mdMatch;
  if (file === "mcp-tools.md" && hash) {
    const route = MCP_ANCHOR_ROUTES[`#${hash}`] ?? "/mcp";
    return route === "/mcp" ? `/mcp#${hash}` : `${route}#${hash}`;
  }
  const route = FILE_ROUTES[file];
  if (!route) return null;
  return hash ? `${route}#${hash}` : route;
}

/** Rewrite relative markdown links to documentation routes. */
function remarkDocsLinks(options: RenderOptions) {
  return (tree: MdastRoot) => {
    visit(tree, "link", (node) => {
      const next = rewriteHref(node.url, options);
      if (next) node.url = next;
    });
    visit(tree, "definition", (node) => {
      const next = rewriteHref(node.url, options);
      if (next) node.url = next;
    });
  };
}

const ALERT_LABELS: Record<string, string> = {
  note: "Note",
  tip: "Tip",
  warning: "Warning",
  important: "Important",
};

/** GitHub-style alerts: `> [!NOTE]` becomes a styled callout. */
function remarkAlerts() {
  return (tree: MdastRoot) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const first = node.children[0];
      if (!first || first.type !== "paragraph") return;
      const firstChild = first.children[0];
      if (!firstChild || firstChild.type !== "text") return;
      const match = /^\[!(NOTE|TIP|WARNING|IMPORTANT)\]\s*/i.exec(
        firstChild.value,
      );
      if (!match) return;
      const kind = match[1].toLowerCase();
      firstChild.value = firstChild.value.slice(match[0].length);
      if (firstChild.value === "") first.children.shift();
      const label: Paragraph = {
        type: "paragraph",
        data: { hProperties: { className: ["callout-label"] } },
        children: [{ type: "text", value: ALERT_LABELS[kind] }],
      };
      node.children.unshift(label);
      node.data = {
        ...(node.data ?? {}),
        hName: "div",
        hProperties: { className: ["callout", `callout-${kind}`] },
      };
    });
  };
}

/** Add stable section anchor links to headings. */
function rehypeHeadingAnchors() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if (!/^h[1-4]$/.test(node.tagName)) return;
      const id = node.properties?.id;
      if (typeof id !== "string") return;
      node.properties = {
        ...node.properties,
        className: ["heading-with-anchor"],
      };
      node.children.push({
        type: "element",
        tagName: "a",
        properties: {
          href: `#${id}`,
          className: ["heading-anchor"],
          ariaHidden: "true",
          tabIndex: -1,
        },
        children: [{ type: "text", value: "#" }],
      });
    });
  };
}

/** Wrap code blocks with a header, language label and copy button. */
function rehypeCodeBlocks() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element, index, parent: Parent | undefined) => {
      if (node.tagName !== "pre" || !parent || typeof index !== "number") {
        return;
      }
      const code = node.children.find(
        (child): child is Element =>
          child.type === "element" && child.tagName === "code",
      );
      if (!code) return;
      const classes = Array.isArray(code.properties?.className)
        ? (code.properties.className as string[])
        : [];
      const langClass = classes.find((c) => c.startsWith("language-"));
      const lang = langClass ? langClass.slice("language-".length) : "text";
      const wrapper: Element = {
        type: "element",
        tagName: "div",
        properties: { className: ["code-block"] },
        children: [
          {
            type: "element",
            tagName: "div",
            properties: { className: ["code-head"] },
            children: [
              {
                type: "element",
                tagName: "span",
                properties: { className: ["code-lang"] },
                children: [{ type: "text", value: lang }],
              },
              {
                type: "element",
                tagName: "button",
                properties: {
                  type: "button",
                  className: ["copy-btn"],
                  dataCopy: "",
                  ariaLabel: "Copy code",
                },
                children: [{ type: "text", value: "Copy" }],
              },
            ],
          },
          node,
        ],
      };
      parent.children[index] = wrapper;
    });
  };
}

/** Wrap wide tables in a keyboard-focusable horizontal scroll region. */
function rehypeTables() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element, index, parent: Parent | undefined) => {
      if (node.tagName !== "table" || !parent || typeof index !== "number") {
        return;
      }
      const parentEl = parent as Element;
      if (
        parentEl.type === "element" &&
        Array.isArray(parentEl.properties?.className) &&
        (parentEl.properties.className as string[]).includes("table-scroll")
      ) {
        return;
      }
      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: { className: ["table-scroll"], tabIndex: 0 },
        children: [node],
      };
    });
  };
}

export function renderMarkdown(
  markdown: string,
  options: RenderOptions = {},
): string {
  const file = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkDocsLinks, options)
    .use(remarkAlerts)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeHeadingAnchors)
    .use(rehypeHighlight, { detect: false, ignoreMissing: true })
    .use(rehypeCodeBlocks)
    .use(rehypeTables)
    .use(rehypeStringify)
    .processSync(markdown);
  return String(file);
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Extract h2/h3 entries (with ids) from rendered HTML. */
export function extractToc(html: string): TocItem[] {
  const items: TocItem[] = [];
  const re = /<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    const level = Number(match[1]) as 2 | 3;
    const text = match[3]
      .replace(/<a\b(?=[^>]*heading-anchor)[^>]*>[\s\S]*?<\/a>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .trim();
    if (!text) continue;
    items.push({ id: match[2], text, level });
  }
  return items;
}
