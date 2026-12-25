"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./icons";
import { ROUTE_MAP } from "@/lib/nav";
import type { IconName } from "@/lib/nav";

type Entry = {
  kind: "page" | "tool";
  url: string;
  title: string;
  pageTitle: string;
  section: string;
  route: string;
  category: string;
  access?: string;
  text: string;
  keywords?: string;
};

type IconKey = IconName | "search" | "arrow-right";

let cachedIndex: Entry[] | null = null;

const SUGGESTIONS: { title: string; detail: string; url: string; icon: IconName }[] = [
  { title: "Getting Started", detail: "Build your first connected plan", url: "/getting-started", icon: "compass" },
  { title: "Core Concepts", detail: "How the modules connect", url: "/core-concepts", icon: "layers" },
  { title: "MCP Overview", detail: "Connect an external AI assistant", url: "/mcp", icon: "plug" },
  { title: "Tools Reference", detail: "All 73 MCP tool definitions", url: "/mcp/tools", icon: "wrench" },
  { title: "Tasks", detail: "Due dates, focus, recurrence and Smart Priority", url: "/tasks", icon: "check" },
];

function escapeRegExp(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, tokens }: { text: string; tokens: string[] }) {
  if (!tokens.length) return <>{text}</>;
  const re = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function excerptFor(text: string, tokens: string[]): string {
  if (!text) return "";
  const lower = text.toLowerCase();
  let index = -1;
  for (const token of tokens) {
    const at = lower.indexOf(token);
    if (at !== -1 && (index === -1 || at < index)) index = at;
  }
  if (index === -1) return text.slice(0, 150);
  const start = Math.max(0, index - 50);
  const end = Math.min(text.length, start + 160);
  return `${start > 0 ? "\u2026" : ""}${text.slice(start, end)}${end < text.length ? "\u2026" : ""}`;
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<Entry[] | null>(cachedIndex);
  const [failed, setFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const loading = entries === null && !failed;
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (cachedIndex) return;
    let cancelled = false;
    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error("search index request failed");
        return res.json();
      })
      .then((data: Entry[]) => {
        if (cancelled) return;
        cachedIndex = data;
        setEntries(data);
      })
      .catch(() => {
        if (cancelled) return;
        setFailed(true);
        setEntries([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tokens = useMemo(
    () =>
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean),
    [query],
  );

  const results = useMemo(() => {
    if (!tokens.length || !entries) return [];
    const scored: { entry: Entry; score: number }[] = [];
    for (const entry of entries) {
      const hay = `${entry.title} ${entry.pageTitle} ${entry.section} ${entry.category} ${entry.access ?? ""} ${entry.keywords ?? ""} ${entry.text}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) continue;
      let score = 0;
      const title = entry.title.toLowerCase();
      const pageTitle = entry.pageTitle.toLowerCase();
      for (const t of tokens) {
        if (title === t) score += 120;
        else if (title.startsWith(t)) score += 80;
        else if (title.includes(t)) score += 50;
        if (pageTitle.includes(t)) score += 18;
        if (entry.category.toLowerCase().includes(t)) score += 8;
      }
      if (entry.kind === "tool") score += 12;
      scored.push({ entry, score });
    }
    scored.sort(
      (a, b) =>
        b.score - a.score || a.entry.title.localeCompare(b.entry.title),
    );
    return scored.slice(0, 14).map((item) => item.entry);
  }, [entries, tokens]);

  const go = useCallback((url: string) => {
    onClose();
    window.location.assign(url);
  }, [onClose]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (!results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[activeIndex]?.url ?? results[0].url);
    }
  };

  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>(
      ".search-result.active",
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div
      className="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div className="search-dialog">
        <div className="search-input-row">
          <Icon name="search" size={16} />
          <input
            ref={inputRef}
            className="search-input"
            type="search"
            placeholder="Search pages, modules, MCP tools and parameters"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            aria-label="Search documentation"
            aria-controls="search-results"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>

        <div className="search-results" id="search-results" ref={listRef}>
          {loading && (
            <p className="search-empty" role="status">
              Loading search index…
            </p>
          )}

          {!loading && !tokens.length && (
            <>
              <p className="search-group-label">Suggested pages</p>
              {SUGGESTIONS.map((item) => (
                <a
                  key={item.url}
                  className="search-result"
                  href={item.url}
                  onClick={onClose}
                >
                  <span className="search-result-top">
                    <span className="search-result-icon">
                      <Icon name={item.icon as IconKey} size={15} />
                    </span>
                    <span className="search-result-title">{item.title}</span>
                    <span className="search-result-meta">Docs</span>
                  </span>
                  <span className="search-result-excerpt">{item.detail}</span>
                </a>
              ))}
            </>
          )}

          {!loading && tokens.length > 0 && results.length === 0 && (
            <p className="search-empty" role="status">
              No results for “{query.trim()}”. Try a module name, an MCP tool
              name or a parameter such as <code>due_date</code>.
            </p>
          )}

          {!loading && results.length > 0 && (
            <>
              <p className="search-group-label">
                {results.length} result{results.length === 1 ? "" : "s"}
              </p>
              {results.map((entry, index) => {
                const route = ROUTE_MAP[entry.route];
                const icon: IconKey =
                  entry.kind === "tool" ? "wrench" : route?.icon ?? "book";
                return (
                  <a
                    key={`${entry.kind}-${entry.url}-${index}`}
                    className={`search-result${index === activeIndex ? " active" : ""}`}
                    href={entry.url}
                    onClick={(event) => {
                      event.preventDefault();
                      go(entry.url);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <span className="search-result-top">
                      <span className="search-result-icon">
                        <Icon name={icon} size={15} />
                      </span>
                      <span
                        className={`search-result-title${entry.kind === "tool" ? " mono" : ""}`}
                      >
                        <Highlight text={entry.title} tokens={tokens} />
                      </span>
                      <span className="search-result-meta">
                        {entry.kind === "tool"
                          ? `MCP · ${entry.category}`
                          : entry.section}
                      </span>
                    </span>
                    <span className="search-result-excerpt">
                      <Highlight
                        text={
                          entry.kind === "tool"
                            ? `${entry.title}  ${entry.access ?? ""}  ${excerptFor(entry.text, tokens)}`
                            : excerptFor(entry.text, tokens)
                        }
                        tokens={tokens}
                      />
                    </span>
                  </a>
                );
              })}
            </>
          )}
        </div>

        <div className="search-foot" aria-hidden="true">
          <span>
            <span className="kbd">↑</span>
            <span className="kbd">↓</span> navigate
          </span>
          <span>
            <span className="kbd">Enter</span> open
          </span>
          <span>
            <span className="kbd">Esc</span> close
          </span>
        </div>
      </div>
    </div>
  );
}
