"use client";

import { useId, useState } from "react";

export type ConfigTab = {
  id: string;
  label: string;
  path: string;
  language: string;
  html: string;
};

export function ConfigTabs({ tabs }: { tabs: ConfigTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const baseId = useId();

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label="MCP client configuration">
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              className="tab-btn"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => {
                const index = tabs.findIndex((t) => t.id === tab.id);
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  const nextTab = tabs[(index + 1) % tabs.length];
                  setActive(nextTab.id);
                  document
                    .getElementById(`${baseId}-tab-${nextTab.id}`)
                    ?.focus();
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  const prevTab = tabs[(index - 1 + tabs.length) % tabs.length];
                  setActive(prevTab.id);
                  document
                    .getElementById(`${baseId}-tab-${prevTab.id}`)
                    ?.focus();
                }
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          className="tab-panel"
          hidden={tab.id !== active}
        >
          <p className="tab-path">{tab.path}</p>
          <div className="code-block">
            <div className="code-head">
              <span className="code-lang">{tab.language}</span>
              <button
                type="button"
                className="copy-btn"
                data-copy
                aria-label={`Copy ${tab.label} configuration`}
              >
                Copy
              </button>
            </div>
            <pre>
              <code
                className={`hljs language-${tab.language}`}
                dangerouslySetInnerHTML={{ __html: tab.html }}
              />
            </pre>
          </div>
        </div>
      ))}
    </div>
  );
}
