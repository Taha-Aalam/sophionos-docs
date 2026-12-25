import { ROUTES, getRoute, SECTIONS } from "./nav";
import { ALL_ROUTES, type RouteSlug } from "./site";
import { getPageContent } from "./content";
import { ACCESS_META, getMcpDoc } from "./mcp";
import { htmlToText, markdownToText } from "./text";
import { toolPurpose } from "./tools";

export type SearchSection = {
  id: string;
  title: string;
};

export type SearchEntry = {
  kind: "page" | "tool";
  /** Route + optional anchor. */
  url: string;
  title: string;
  pageTitle: string;
  section: string;
  route: string;
  category: string;
  access?: string;
  text: string;
  keywords?: string;
  sections: SearchSection[];
};

function sectionTexts(html: string): { id: string; heading: string; text: string }[] {
  const out: { id: string; heading: string; text: string }[] = [];
  const headingRe = /<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  const matches: { index: number; end: number; level: number; id: string; heading: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = headingRe.exec(html)) !== null) {
    matches.push({
      index: m.index,
      end: headingRe.lastIndex,
      level: Number(m[1]),
      id: m[2],
      heading: htmlToText(m[3]),
    });
  }
  const introHtml = matches.length ? html.slice(0, matches[0].index) : html;
  out.push({ id: "", heading: "", text: htmlToText(introHtml) });
  matches.forEach((match, i) => {
    const nextIndex = i + 1 < matches.length ? matches[i + 1].index : html.length;
    const body = htmlToText(html.slice(match.end, nextIndex));
    out.push({ id: match.id, heading: match.heading, text: body });
  });
  return out.filter((s) => s.text.length > 0 || s.heading.length > 0);
}

let cachedIndex: SearchEntry[] | null = null;

export function buildSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex;
  const entries: SearchEntry[] = [];

  for (const slug of ALL_ROUTES) {
    const route = getRoute(slug);
    const content = getPageContent(slug as RouteSlug);
    const sectionLabel =
      SECTIONS.find((s) => s.id === route.section)?.label ?? "Documentation";
    const parts = sectionTexts(content.html);
    const tocSections: SearchSection[] = content.toc.map((t) => ({
      id: t.id,
      title: t.text,
    }));
    for (const part of parts) {
      const url = part.id ? `${slug}#${part.id}` : slug;
      entries.push({
        kind: "page",
        url,
        title: part.heading || route.heading || route.title,
        pageTitle: route.heading || route.title,
        section: sectionLabel,
        route: slug,
        category: route.section,
        text: part.text.slice(0, 1800),
        sections: tocSections,
      });
    }
  }

  // Individual MCP tools, indexed by exact name and parameters.
  const doc = getMcpDoc();
  for (const tool of doc.tools) {
    const params = [...tool.required, ...tool.optional]
      .map((p) => p.name)
      .join(" ");
    const body = markdownToText(tool.bodyMd);
    entries.push({
      kind: "tool",
      url: `/mcp/tools#${tool.name}`,
      title: tool.name,
      pageTitle: "Tools Reference",
      section: "AI & Integrations",
      route: "/mcp/tools",
      category: tool.categoryTitle,
      access: ACCESS_META[tool.access].short,
      text: body.slice(0, 1200),
      keywords: params,
      sections: doc.categories.map((c) => ({ id: c.id, title: c.title })),
    });
  }

  cachedIndex = entries;
  return entries;
}

/** Full public markdown for llms-full.txt, with comments and internal paths removed. */
export function llmsFullText(): string {
  const blocks: string[] = [];
  for (const slug of ALL_ROUTES) {
    const route = getRoute(slug);
    if (slug === "/") continue;
    const content = getPageContent(slug as RouteSlug);
    blocks.push(`# ${route.heading ?? route.title}\n\nURL: ${route.slug === "/" ? "/" : route.slug}\n\n${content.plainText}`);
  }
  return blocks.join("\n\n---\n\n");
}

export function llmsIndex(): string {
  const lines: string[] = [
    "# SophionOS Documentation",
    "",
    "> Documentation for SophionOS: plan work with areas, goals, projects and tasks, build a knowledge base, track relationships, and connect AI assistants through the MCP server.",
    "",
    "The docs live at https://docs.sophionos.com/. All pages are public and require no login. The MCP tools reference covers 73 tool definitions: 30 read-only, 47 with limited write, 71 with full write, and 2 restricted bulk definitions that are not available to standard keys.",
    "",
  ];
  for (const section of SECTIONS) {
    const routes = ROUTES.filter((r) => r.section === section.id);
    if (!routes.length) continue;
    lines.push(`## ${section.label}`, "");
    for (const route of routes) {
      lines.push(
        `- [${route.heading ?? route.title}](https://docs.sophionos.com${route.slug}): ${route.description}`,
      );
    }
    lines.push("");
  }
  lines.push(
    `## Full text`,
    "",
    `- [llms-full.txt](https://docs.sophionos.com/llms-full.txt): Plain-text copy of every documentation page.`,
    "",
  );
  return lines.join("\n");
}
