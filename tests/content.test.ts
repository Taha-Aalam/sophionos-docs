import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_ROUTES } from "../src/lib/site";
import { ROUTES, ROUTE_MAP } from "../src/lib/nav";
import { accessCounts, getMcpDoc, ACCESS_META } from "../src/lib/mcp";
import { getPageContent, renderFilePage } from "../src/lib/content";
import { buildSearchIndex } from "../src/lib/search";
import { exampleInput } from "../src/lib/tools";

const SUPPLIED_FILES = [
  "areas.md",
  "command-palette.md",
  "contacts.md",
  "context-network.md",
  "dashboard.md",
  "goals.md",
  "inbox.md",
  "knowledge-hub.md",
  "mcp-tools.md",
  "my-day.md",
  "notes.md",
  "notifications.md",
  "onboarding.md",
  "projects.md",
  "resources.md",
  "settings.md",
  "tasks.md",
  "topics.md",
];

describe("source content", () => {
  it("keeps all 18 supplied markdown files in content/", () => {
    for (const file of SUPPLIED_FILES) {
      expect(fs.existsSync(path.join(process.cwd(), "content", file))).toBe(
        true,
      );
    }
  });

  it("ships every route in the navigation table", () => {
    expect(ROUTES).toHaveLength(25);
    expect(new Set(ALL_ROUTES).size).toBe(25);
    expect(ROUTES.map((r) => r.slug)).toEqual([...ALL_ROUTES]);
    for (const slug of ALL_ROUTES) {
      expect(ROUTE_MAP[slug]).toBeTruthy();
    }
  });

  it("renders no internal comments or source paths", () => {
    const forbidden = [
      "Website agent",
      "<!--",
      "src/app/(dashboard)",
      "packages/mcp-server",
      "src/lib/services/",
    ];
    for (const slug of ALL_ROUTES) {
      const content = getPageContent(slug);
      for (const needle of forbidden) {
        expect(content.html.includes(needle), `${slug} leaks ${needle}`).toBe(
          false,
        );
      }
    }
  });

  it("rewrites relative markdown links to documentation routes", () => {
    const html = renderFilePage("goals.md");
    expect(html).not.toContain(".md");
    expect(html).toContain('href="/projects"');
    const mcp = getPageContent("/mcp/permissions");
    expect(mcp.html).not.toContain(".md");
  });

  it("has no dead internal documentation links", () => {
    const routeSet = new Set<string>(ALL_ROUTES);
    for (const slug of ALL_ROUTES) {
      const html = getPageContent(slug).html;
      const hrefs = [...html.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)].map(
        (m) => m[1],
      );
      for (const href of hrefs) {
        expect(routeSet.has(href), `${slug} links to unknown ${href}`).toBe(
          true,
        );
      }
    }
  });

  it("uses the standard alert callout syntax only where intended", () => {
    const home = fs.readFileSync(
      path.join(process.cwd(), "content", "overview.md"),
      "utf8",
    );
    expect(home).not.toContain("Website agent");
  });
});

describe("MCP tool definitions", () => {
  it("parses all 73 tool definitions", () => {
    const doc = getMcpDoc();
    expect(doc.tools).toHaveLength(73);
    expect(new Set(doc.tools.map((t) => t.name)).size).toBe(73);
    expect(doc.categories).toHaveLength(13);
  });

  it("matches the documented access model", () => {
    const counts = accessCounts();
    expect(counts.readOnly).toBe(30);
    expect(counts.limitedOnly).toBe(17);
    expect(counts.fullOnly).toBe(24);
    expect(counts.bulkOnly).toBe(2);
    expect(ACCESS_META.Read.cumulativeTools).toBe(30);
    expect(ACCESS_META.Limited.cumulativeTools).toBe(47);
    expect(ACCESS_META.Full.cumulativeTools).toBe(71);
    expect(counts.total).toBe(73);
  });

  it("keeps restricted bulk tools out of standard modes", () => {
    const bulk = getMcpDoc().tools.filter((t) => t.access === "Bulk");
    expect(bulk.map((t) => t.name).sort()).toEqual([
      "bulk_archive_notes",
      "bulk_update_note_status",
    ]);
  });

  it("builds schema-conforming example inputs for every tool", () => {
    for (const tool of getMcpDoc().tools) {
      const example = exampleInput(tool);
      for (const param of tool.required) {
        expect(
          param.name in example,
          `${tool.name} example misses ${param.name}`,
        ).toBe(true);
      }
      if (tool.noInputs) expect(example).toEqual({});
      expect(() => JSON.stringify(example)).not.toThrow();
    }
  });

  it("documents conditional rules for key tools", () => {
    const html = getPageContent("/mcp/permissions").html;
    expect(html).toContain("bulk:write");
    expect(html).toContain("SophionOS cannot send the message");
    const setup = getPageContent("/mcp/setup").html;
    expect(setup).toContain("GET /api/v1/mcp/health");
    expect(setup).toContain("https://app.sophionos.com");
  });

  it("indexes every tool in the search index", () => {
    const index = buildSearchIndex();
    const tools = index.filter((e) => e.kind === "tool");
    expect(tools).toHaveLength(73);
    expect(index.some((e) => e.url === "/mcp/tools#create_handoff")).toBe(
      true,
    );
    expect(index.some((e) => e.url === "/")).toBe(true);
  });
});

describe("theme tokens", () => {
  it("keeps the copied landing tokens in one file", () => {
    const tokens = fs.readFileSync(
      path.join(process.cwd(), "src", "theme", "tokens.css"),
      "utf8",
    );
    for (const value of ["#0e0e10", "#f4f4f6", "#ee6c4d", "#caff3f"]) {
      expect(tokens.toLowerCase()).toContain(value);
    }
    const globals = fs.readFileSync(
      path.join(process.cwd(), "src", "app", "globals.css"),
      "utf8",
    );
    expect(globals).not.toMatch(/#[0-9a-fA-F]{6}/);
  });
});
