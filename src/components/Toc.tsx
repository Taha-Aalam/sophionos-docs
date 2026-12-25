"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/markdown";

function useActiveHeading(items: TocItem[]): string {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    if (!items.length) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!headings.length) return;
    const update = () => {
      const threshold = 110;
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= threshold) {
          current = heading.id;
        } else {
          break;
        }
      }
      // At the bottom of the page, highlight the last heading.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = headings[headings.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);
  return active;
}

function TocLinks({
  items,
  active,
  onNavigate,
}: {
  items: TocItem[];
  active: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="toc-list" aria-label="On this page">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`toc-link level-${item.level}${active === item.id ? " active" : ""}`}
          aria-current={active === item.id ? "location" : undefined}
          onClick={onNavigate}
        >
          {item.text}
        </a>
      ))}
    </nav>
  );
}

function scrollTop(event?: { preventDefault: () => void }) {
  event?.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

export function TocDesktop({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  if (!items.length) return null;
  return (
    <aside className="toc-desktop" aria-label="Table of contents">
      <p className="toc-title">On this page</p>
      <TocLinks items={items} active={active} />
      <a href="#top" className="toc-back" onClick={scrollTop}>
        <span aria-hidden="true">↑</span> Back to top
      </a>
    </aside>
  );
}

export function TocMobile({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  if (!items.length) return null;
  return (
    <details className="toc-mobile">
      <summary>
        <span>On this page</span>
        <span aria-hidden="true">▾</span>
      </summary>
      <TocLinks items={items} active={active} />
      <a
        href="#top"
        className="toc-link"
        onClick={scrollTop}
        style={{ paddingBottom: "0.7rem" }}
      >
        ↑ Back to top
      </a>
    </details>
  );
}
