"use client";

import { Icon } from "./icons";

function openSearch() {
  window.dispatchEvent(new Event("sophionos-search"));
}

export function ShortcutHint() {
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  return (
    <span className="kbd" aria-hidden="true" suppressHydrationWarning>
      {isMac ? "\u2318K" : "Ctrl K"}
    </span>
  );
}

export function SearchTrigger({
  variant = "header",
}: {
  variant?: "header" | "sidebar" | "hero";
}) {
  if (variant === "hero") {
    return (
      <button
        type="button"
        className="home-search"
        onClick={openSearch}
        aria-label="Search documentation"
      >
        <Icon name="search" size={18} />
        <span className="placeholder">
          Search pages, modules, MCP tools and parameters
        </span>
        <ShortcutHint />
      </button>
    );
  }
  return (
    <button
      type="button"
      className={
        variant === "sidebar" ? "search-trigger sidebar-search" : "search-trigger"
      }
      onClick={openSearch}
      aria-label="Search documentation (Ctrl+K or Cmd+K)"
      aria-keyshortcuts="Control+K Meta+K"
    >
      <Icon name="search" size={14} />
      {variant === "sidebar" ? (
        <>
          <span>Search docs</span>
          <ShortcutHint />
        </>
      ) : (
        <>
          <span className="search-label">Search docs</span>
          <ShortcutHint />
        </>
      )}
    </button>
  );
}
