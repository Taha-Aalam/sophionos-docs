"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { LANDING_URL } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./icons";
import { Sidebar } from "./Sidebar";
import { SearchDialog } from "./SearchDialog";
import { SearchTrigger } from "./SearchTrigger";

export function Shell({ children }: { children: ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onOpenSearch = () => {
      setNavOpen(false);
      setSearchOpen(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setNavOpen(false);
        setSearchOpen((open) => !open);
      } else if (event.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("sophionos-search", onOpenSearch);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("sophionos-search", onOpenSearch);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  // Copy buttons (markdown code blocks and tool examples) work everywhere
  // through one delegated listener.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLButtonElement>("[data-copy]");
      if (!button) return;
      const block = button.closest(".code-block");
      const pre = block?.querySelector("pre");
      const text = pre?.textContent ?? "";
      if (!text || !navigator.clipboard) return;
      navigator.clipboard
        .writeText(text)
        .then(() => {
          const original = button.textContent;
          button.textContent = "Copied";
          button.classList.add("copied");
          window.setTimeout(() => {
            button.textContent = original ?? "Copy";
            button.classList.remove("copied");
          }, 1600);
        })
        .catch(() => undefined);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={navOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={navOpen}
              aria-controls="docs-sidebar"
              onClick={() => setNavOpen((open) => !open)}
            >
              <Icon name={navOpen ? "close" : "menu"} size={16} />
            </button>
            <Link
              href={LANDING_URL}
              className="brand"
              aria-label="SophionOS home (sophionos.com)"
            >
              <Logo size={20} className="shrink-0 text-ink" />
              <span>SophionOS</span>
              <span className="brand-sub">Docs</span>
            </Link>
          </div>
          <div className="header-actions">
            <a
              href={LANDING_URL}
              className="site-link hidden sm:inline-flex"
            >
              sophionos.com
              <Icon name="external" size={12} />
            </a>
            <SearchTrigger variant="header" />
          </div>
        </div>
      </header>

      <div className="docs-shell">
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
        <div className="min-w-0" id="main">
          {children}
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>SophionOS Docs · calm, connected context</span>
          <nav className="footer-links" aria-label="Footer">
            <a href={LANDING_URL}>sophionos.com</a>
            <Link href="/mcp">MCP</Link>
            <a href="/llms.txt">llms.txt</a>
            <Link href="/mcp/tools">Tools reference</Link>
          </nav>
        </div>
      </footer>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  );
}
