import { renderMarkdown } from "@/lib/markdown";
import { ACCESS_META, getMcpDoc, type McpTool } from "@/lib/mcp";
import {
  exampleInput,
  highlightJson,
  paramDescription,
  relatedTools,
  toolPurpose,
  toolResult,
} from "@/lib/tools";
import { markdownToText } from "@/lib/text";
import { ToolFilter, type ToolFilterItem } from "./ToolFilter";

function JsonExample({ value }: { value: unknown }) {
  const html = highlightJson(value);
  return (
    <div className="code-block">
      <div className="code-head">
        <span className="code-lang">json</span>
        <button
          type="button"
          className="copy-btn"
          data-copy
          aria-label="Copy example input"
        >
          Copy
        </button>
      </div>
      <pre>
        <code
          className="hljs language-json"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </pre>
    </div>
  );
}

function ToolCard({ tool, all }: { tool: McpTool; all: McpTool[] }) {
  const access = ACCESS_META[tool.access];
  const params = [...tool.required, ...tool.optional];
  const purpose = toolPurpose(tool);
  const notesHtml = renderMarkdown(tool.bodyMd);
  const related = relatedTools(tool, all);

  return (
    <article
      className="tool-card"
      id={tool.name}
      data-tool-name={tool.name}
      aria-labelledby={`${tool.name}-title`}
    >
      <div className="tool-header">
        <h3 className="tool-name" id={`${tool.name}-title`}>
          <a href={`#${tool.name}`}>{tool.name}</a>
        </h3>
        <span className={`badge badge-${tool.access.toLowerCase()}`}>
          {tool.access === "Bulk" ? "Bulk only" : tool.access}
        </span>
        {access.kind === "read" && (
          <span className="badge badge-category">Read operation</span>
        )}
        {access.kind === "write" && (
          <span className="badge badge-category">Write operation</span>
        )}
        {access.kind === "restricted" && (
          <span className="badge badge-category">Restricted</span>
        )}
        <span className="badge badge-category">{tool.categoryTitle}</span>
      </div>

      <p className="tool-purpose">{purpose}</p>

      <p className="tool-subhead">Minimum access</p>
      <p className="tool-result">
        {access.short} · <code>{access.mode}</code>.{" "}
        {access.kind === "read"
          ? "Included in every key mode."
          : access.kind === "write"
            ? "Needs account-level API writes enabled and a key with this mode or higher."
            : "Not available to standard keys, including Full."}
      </p>

      <p className="tool-subhead">Parameters</p>
      {tool.noInputs || params.length === 0 ? (
        <p className="tool-result">
          No inputs. Send <code>{"{}"}</code>.
        </p>
      ) : (
        <div className="table-scroll">
          <table className="tool-param-table">
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Type</th>
                <th scope="col">Required</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {params.map((param) => (
                <tr key={param.name}>
                  <td>
                    <code>{param.name}</code>
                  </td>
                  <td className="tool-param-type">{param.type}</td>
                  <td>{param.required ? "Yes" : "No"}</td>
                  <td>{paramDescription(tool, param)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="tool-subhead">Tool notes and conditional requirements</p>
      <div
        className="tool-notes"
        dangerouslySetInnerHTML={{ __html: notesHtml }}
      />

      <p className="tool-subhead">Example input (illustrative, fictional IDs)</p>
      <JsonExample value={exampleInput(tool)} />

      <p className="tool-subhead">Expected result</p>
      <p className="tool-result">{toolResult(tool)}</p>

      {related.length > 0 && (
        <>
          <p className="tool-subhead">Related tools</p>
          <div className="tool-related">
            {related.map((item) => (
              <a key={item.name} href={`#${item.name}`}>
                {item.name}
              </a>
            ))}
          </div>
        </>
      )}
    </article>
  );
}

export function ToolExplorer() {
  const doc = getMcpDoc();
  const all = doc.tools;
  const items: ToolFilterItem[] = all.map((tool) => {
    const params = [...tool.required, ...tool.optional]
      .map((p) => p.name)
      .join(" ");
    return {
      name: tool.name,
      categoryId: tool.categoryId,
      category: tool.categoryTitle,
      access: tool.access,
      kind: ACCESS_META[tool.access].kind,
      search: `${tool.name} ${tool.categoryTitle} ${params} ${markdownToText(tool.bodyMd)}`.toLowerCase(),
    };
  });

  return (
    <div className="tool-explorer">
      <ToolFilter
        items={items}
        categories={doc.categories.map((c) => ({ id: c.id, title: c.title }))}
      >
        {doc.categories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="tool-category"
            data-tool-category={category.id}
            aria-label={category.title}
          >
            <div className="tool-category-head">
              <h2 className="tool-category-title">{category.title}</h2>
              <span className="tool-category-count">
                {category.tools.length} tool
                {category.tools.length === 1 ? "" : "s"}
              </span>
            </div>
            {category.introMd && (
              <div
                className="tool-category-intro doc-content"
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(category.introMd),
                }}
              />
            )}
            {category.tools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} all={all} />
            ))}
          </section>
        ))}
      </ToolFilter>
    </div>
  );
}
