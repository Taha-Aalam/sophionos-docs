"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES, SECTIONS, type SectionId } from "@/lib/nav";
import { Icon } from "./icons";
import { SearchTrigger } from "./SearchTrigger";

function normalise(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = normalise(usePathname() || "/");
  const [expanded, setExpanded] = useState<Record<SectionId, boolean>>(
    () =>
      Object.fromEntries(SECTIONS.map((s) => [s.id, true])) as Record<
        SectionId,
        boolean
      >,
  );
  const scrollRef = useRef<HTMLElement>(null);

  // Keep the active link visible inside the sidebar without moving the page.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>(".nav-link.active");
    if (!active) return;
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (aRect.top < cRect.top + 8 || aRect.bottom > cRect.bottom - 8) {
      container.scrollTop += aRect.top - cRect.top - cRect.height / 3;
    }
  }, [pathname]);

  return (
    <>
      <aside
        ref={scrollRef}
        id="docs-sidebar"
        className={`sidebar${open ? " open" : ""}`}
        aria-label="Documentation navigation"
      >
        <div className="sidebar-inner">
          <SearchTrigger variant="sidebar" />
          <nav className="sidebar-nav">
            {SECTIONS.map((section) => {
              const routes = ROUTES.filter((r) => r.section === section.id);
              const isOpen = expanded[section.id];
              const panelId = `nav-section-${section.id}`;
              return (
                <div className="nav-section" key={section.id}>
                  <button
                    type="button"
                    className="nav-section-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpanded((prev) => ({
                        ...prev,
                        [section.id]: !prev[section.id],
                      }))
                    }
                  >
                    <span>{section.label}</span>
                    <span className="chev" aria-hidden="true">
                      <Icon name="chevron" size={12} />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`nav-section-links${isOpen ? " open" : ""}`}
                  >
                    {routes.map((route) => {
                      const active =
                        pathname === route.slug ||
                        (route.slug === "/" && pathname === "/");
                      return (
                        <Link
                          key={route.slug}
                          href={route.slug}
                          className={`nav-link${active ? " active" : ""}`}
                          aria-current={active ? "page" : undefined}
                          onClick={onClose}
                        >
                          <Icon name={route.icon} size={15} />
                          <span>{route.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
      <button
        type="button"
        className={`sidebar-backdrop${open ? " open" : ""}`}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
    </>
  );
}
