"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type ToolFilterItem = {
  name: string;
  categoryId: string;
  category: string;
  access: "Read" | "Limited" | "Full" | "Bulk";
  kind: "read" | "write" | "restricted";
  search: string;
};

const ACCESS_OPTIONS = [
  { value: "all", label: "All access levels" },
  { value: "Read", label: "Read (30)" },
  { value: "Limited", label: "Limited write (17 more)" },
  { value: "Full", label: "Full write (24 more)" },
  { value: "Bulk", label: "Bulk only (2, restricted)" },
];

const OP_OPTIONS = [
  { value: "all", label: "All operations" },
  { value: "read", label: "Read operations" },
  { value: "write", label: "Write operations" },
  { value: "restricted", label: "Restricted operations" },
];

export function ToolFilter({
  items,
  categories,
  children,
}: {
  items: ToolFilterItem[];
  categories: { id: string; title: string }[];
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [access, setAccess] = useState("all");
  const [op, setOp] = useState("all");
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleNames = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const names = new Set<string>();
    for (const item of items) {
      if (category !== "all" && item.categoryId !== category) continue;
      if (access !== "all" && item.access !== access) continue;
      if (op !== "all" && item.kind !== op) continue;
      if (tokens.length && !tokens.every((t) => item.search.includes(t))) continue;
      names.add(item.name);
    }
    return names;
  }, [items, query, category, access, op]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-tool-name]").forEach((card) => {
      const name = card.dataset.toolName ?? "";
      card.hidden = !visibleNames.has(name);
    });
    root
      .querySelectorAll<HTMLElement>("[data-tool-category]")
      .forEach((section) => {
        const hasVisible = Array.from(
          section.querySelectorAll<HTMLElement>("[data-tool-name]"),
        ).some((card) => !card.hidden);
        section.hidden = !hasVisible;
      });
  }, [visibleNames]);

  return (
    <div ref={containerRef}>
      <div className="tool-toolbar" role="search" aria-label="Filter MCP tools">
        <div className="tool-toolbar-row">
          <input
            type="search"
            className="tool-search"
            placeholder="Filter by tool name or parameter, e.g. due_date"
            aria-label="Filter tools by name or parameter"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select
            className="tool-select"
            aria-label="Filter by module"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All modules</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <select
            className="tool-select"
            aria-label="Filter by access level"
            value={access}
            onChange={(event) => setAccess(event.target.value)}
          >
            {ACCESS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="tool-toolbar-row">
          <div
            className="tool-filter-group"
            role="group"
            aria-label="Filter by operation type"
          >
            {OP_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`tool-chip${op === option.value ? " active" : ""}`}
                aria-pressed={op === option.value}
                onClick={() => setOp(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="tool-count" role="status" aria-live="polite">
            Showing {visibleNames.size} of {items.length} tools
          </span>
        </div>
      </div>

      {visibleNames.size === 0 && (
        <p className="tool-no-results" role="status">
          No tools match these filters. Clear the search text or choose another
          module, access level or operation type.
        </p>
      )}

      {children}
    </div>
  );
}
