import fs from "node:fs";
import path from "node:path";
import { stripComments } from "./text";

export type AccessLevel = "Read" | "Limited" | "Full" | "Bulk";

export type AccessMeta = {
  label: AccessLevel;
  mode: string;
  cumulativeTools: number;
  kind: "read" | "write" | "restricted";
  short: string;
};

export const ACCESS_META: Record<AccessLevel, AccessMeta> = {
  Read: {
    label: "Read",
    mode: "read_only",
    cumulativeTools: 30,
    kind: "read",
    short: "Read-only key",
  },
  Limited: {
    label: "Limited",
    mode: "write_limited",
    cumulativeTools: 47,
    kind: "write",
    short: "Limited write key",
  },
  Full: {
    label: "Full",
    mode: "write_enabled",
    cumulativeTools: 71,
    kind: "write",
    short: "Full write key",
  },
  Bulk: {
    label: "Bulk",
    mode: "bulk:write",
    cumulativeTools: 2,
    kind: "restricted",
    short: "Bulk only, not available to standard keys",
  },
};

export type ToolParam = {
  name: string;
  type: string;
  required: boolean;
};

export type McpTool = {
  name: string;
  access: AccessLevel;
  noInputs: boolean;
  categoryId: string;
  categoryTitle: string;
  required: ToolParam[];
  optional: ToolParam[];
  /** Markdown prose after the parameter bullets. */
  bodyMd: string;
  /** Plain-text description used for search. */
  searchText: string;
};

export type McpCategory = {
  id: string;
  title: string;
  introMd: string;
  tools: McpTool[];
};

export type McpDoc = {
  preamble: string;
  sections: Record<string, string>;
  categories: McpCategory[];
  tools: McpTool[];
};

/** Source heading -> display title and stable id for the tools reference. */
const CATEGORY_META: Record<string, { id: string; title: string }> = {
  "Daily views and lookup": {
    id: "daily-views-and-lookup",
    title: "Daily views and lookup",
  },
  Areas: { id: "areas", title: "Areas" },
  Goals: { id: "goals", title: "Goals" },
  Projects: { id: "projects", title: "Projects" },
  Tasks: { id: "tasks", title: "Tasks" },
  "Handoffs and decisions": {
    id: "handoffs-and-decisions",
    title: "Handoffs and decisions",
  },
  "Notes and notebooks": {
    id: "notes-and-notebooks",
    title: "Notes and notebooks",
  },
  Resources: { id: "resources", title: "Resources" },
  Topics: { id: "topics", title: "Topics" },
  Contacts: { id: "contacts", title: "Contacts" },
  Links: { id: "links", title: "Relationships and links" },
  "Archive and restore": { id: "archive-and-restore", title: "Archive and restore" },
  "Bulk operations": { id: "bulk-operations", title: "Restricted bulk operations" },
};

function parseParams(line: string, required: boolean): ToolParam[] {
  const payload = line.replace(/^- \*\*(Required|Optional)\*\* · /, "");
  // Split on commas that separate params, not on the "(or null)" hints.
  const tokens = payload.split(/, (?=`)/g);
  const params: ToolParam[] = [];
  for (const token of tokens) {
    const match = /^`([^`]+)`(?:\s*\(([^)]+)\))?$/.exec(token.trim());
    if (!match) continue;
    const rawType = (match[2] ?? "string").trim();
    params.push({
      name: match[1],
      type: rawType === "or null" ? "string or null" : rawType,
      required,
    });
  }
  return params;
}

function parseCategory(
  heading: string,
  body: string,
): McpCategory | null {
  const meta = CATEGORY_META[heading];
  if (!meta) return null;
  const lines = body.split("\n");
  const toolStart = lines.findIndex((line) => line.startsWith("### "));
  const introMd = (toolStart === -1 ? body : lines.slice(0, toolStart).join("\n")).trim();
  const tools: McpTool[] = [];

  const chunks: { heading: string; lines: string[] }[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  for (const line of lines.slice(toolStart === -1 ? lines.length : toolStart)) {
    if (line.startsWith("### ")) {
      current = { heading: line.slice(4).trim(), lines: [] };
      chunks.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  }

  for (const chunk of chunks) {
    const nameMatch = /^`([^`]+)`/.exec(chunk.heading);
    if (!nameMatch) continue;
    const name = nameMatch[1];
    const content = chunk.lines;
    const accessLine = content.find((l) => l.startsWith("**"));
    if (!accessLine) continue;
    const accessMatch =
      /^\*\*(Read|Limited|Full|Bulk only)\*\*/.exec(accessLine);
    if (!accessMatch) continue;
    const rawAccess = accessMatch[1];
    const access: AccessLevel =
      rawAccess === "Bulk only" ? "Bulk" : (rawAccess as AccessLevel);
    const noInputs = accessLine.includes("No inputs");

    const required: ToolParam[] = [];
    const optional: ToolParam[] = [];
    let idx = content.indexOf(accessLine) + 1;
    for (; idx < content.length; idx++) {
      const line = content[idx];
      if (line.startsWith("- **Required** · ")) {
        required.push(...parseParams(line, true));
      } else if (line.startsWith("- **Optional** · ")) {
        optional.push(...parseParams(line, false));
      } else if (line.trim() === "" && (required.length || optional.length)) {
        continue;
      } else if (line.trim() === "") {
        continue;
      } else if (required.length || optional.length || noInputs) {
        break;
      } else {
        break;
      }
    }
    const bodyMd = content.slice(idx).join("\n").trim();
    tools.push({
      name,
      access,
      noInputs,
      categoryId: meta.id,
      categoryTitle: meta.title,
      required,
      optional,
      bodyMd,
      searchText: "",
    });
  }

  return {
    id: meta.id,
    title: meta.title,
    introMd,
    tools,
  };
}

function splitH2(markdown: string): {
  preamble: string;
  sections: { heading: string; body: string }[];
} {
  const lines = markdown.split("\n");
  const preambleLines: string[] = [];
  const sections: { heading: string; body: string }[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) {
        sections.push({
          heading: current.heading,
          body: current.lines.join("\n").trim(),
        });
      }
      current = { heading: line.slice(3).trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    } else {
      preambleLines.push(line);
    }
  }
  if (current) {
    sections.push({
      heading: current.heading,
      body: current.lines.join("\n").trim(),
    });
  }
  return { preamble: preambleLines.join("\n").trim(), sections };
}

let cached: McpDoc | null = null;

export function getMcpDoc(): McpDoc {
  if (cached) return cached;
  const file = path.join(process.cwd(), "content", "mcp-tools.md");
  const raw = stripComments(fs.readFileSync(file, "utf8"))
    .replace(/^\s*#\s+[^\n]+\n+/, "");
  const { preamble, sections } = splitH2(raw);
  const sectionMap: Record<string, string> = {};
  const categories: McpCategory[] = [];
  for (const section of sections) {
    sectionMap[section.heading] = section.body;
    const category = parseCategory(section.heading, section.body);
    if (category) categories.push(category);
  }
  const tools = categories.flatMap((c) => c.tools);
  cached = { preamble, sections: sectionMap, categories, tools };
  return cached;
}

export function getMcpSection(heading: string): string {
  const doc = getMcpDoc();
  const body = doc.sections[heading];
  if (body === undefined) throw new Error(`Missing MCP section: ${heading}`);
  return body;
}

export function toolById(name: string): McpTool | undefined {
  return getMcpDoc().tools.find((t) => t.name === name);
}

export function accessCounts() {
  const doc = getMcpDoc();
  const tools = doc.tools;
  return {
    total: tools.length,
    readOnly: tools.filter((t) => t.access === "Read").length,
    limitedOnly: tools.filter((t) => t.access === "Limited").length,
    fullOnly: tools.filter((t) => t.access === "Full").length,
    bulkOnly: tools.filter((t) => t.access === "Bulk").length,
  };
}
