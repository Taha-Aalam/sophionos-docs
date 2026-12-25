import fs from "node:fs";
import path from "node:path";
import { getRoute, type DocRoute } from "./nav";
import type { RouteSlug } from "./site";
import { extractToc, renderMarkdown, type TocItem } from "./markdown";
import { stripComments, stripLeadingH1, htmlToText } from "./text";
import { getMcpDoc, getMcpSection } from "./mcp";

function readContent(file: string): string {
  const filePath = path.join(process.cwd(), "content", file);
  return stripComments(fs.readFileSync(filePath, "utf8"));
}

/** Markdown for the synthesized Core Concepts page may live in src/lib. */
const SYNTHETIC_FILES: Record<string, string> = {
  "core-concepts.md": path.join(process.cwd(), "src", "lib", "core-concepts.md"),
};

export function readRawMarkdown(file: string): string {
  if (SYNTHETIC_FILES[file]) {
    return stripComments(fs.readFileSync(SYNTHETIC_FILES[file], "utf8"));
  }
  return readContent(file);
}

export function renderFilePage(file: string): string {
  const raw = readRawMarkdown(file);
  return renderMarkdown(stripLeadingH1(raw));
}

/**
 * Markdown for each MCP page. Everything comes from the single canonical
 * content/mcp-tools.md file (plus the short overview framing below).
 */
export function mcpPageMarkdown(
  page: "overview" | "setup" | "tools" | "permissions" | "workflows" | "troubleshooting",
): string {
  const doc = getMcpDoc();
  switch (page) {
    case "overview":
      return `${doc.preamble}

## How the connection works

The SophionOS MCP server runs as a local process on your machine. It uses standard input and output (stdio) to talk to the client, and it calls the SophionOS REST API on the account's behalf. The default origin when omitted is \`https://app.sophionos.com\`. The server supplies instructions at startup and exposes the same assistant guide as a Markdown resource at \`sophionos://skills/sophionos/SKILL.md\`. This resource is separate from the tool count.

## What assistants can retrieve

- Daily views: My Day with an optional compact brief, the Dashboard, Inbox and dashboard activity.
- Records and relationships: areas, goals, projects, tasks, notes, resources, topics and contacts, with optional context.
- Project context: tasks, project memory, decisions, applicable preferences, open issues, playbooks and recent work notes.
- Knowledge search across note titles and bodies, resource names, URLs and reasons, and topic names.
- Handoffs, progress checkpoints, pending decisions and changes since a time or a handoff.
- Contact groups, area and goal groupings, and interaction history.

## What assistants can change

Writes are grouped by key mode. Limited writes cover tasks, notes, resources, work records and selected links. Full writes add areas, goals, projects, topics, contacts, unlinking and archive tools. Account-level API writes are off by default. An operator can also suspend writes.

There is no permanent deletion tool. Archiving sets a record aside and can be reversed. For messages, the assistant can record a draft, an approval or a delivery receipt. SophionOS does not send the message itself.

## How users control access

${getMcpSection("What each key can do")}

> [!NOTE]
> The client or model provider may process information it retrieves. Review its policies before granting access.`;

    case "setup":
      return `## Prerequisites

- An active \`pro\`, \`lifetime\` or \`max\` entitlement for this build and API access. The startup check at \`GET /api/v1/mcp/health\` also exists in the self-hosted Core tree. A working web login alone does not establish MCP access.
- Node.js 18 or later. The npm package declares Node.js 18 or later.
- A dedicated API key with the least mode this client needs. Start with a read-only key.

## Connect a client

${getMcpSection("Connect a client")}

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| \`SOPHIONOS_API_KEY\` | Yes | The \`sop_\` secret created in **Settings → AI Access**. Keep it in the client's private configuration or secret store. |
| \`SOPHIONOS_API_URL\` | Optional | The application origin without \`/api/v1\`. The default when omitted is \`https://app.sophionos.com\`. |

> [!WARNING]
> Replace both placeholders locally. Never paste a real key into a prompt, public page or repository.`;

    case "tools":
      return `${getMcpSection("How to read the catalog")}

> [!NOTE]
> Access counts are cumulative. Read-only keys see 30 tools. Limited write keys see 47 tools (30 + 17). Full write keys see 71 tools (47 + 24). Two restricted bulk definitions require \`bulk:write\` and are not available to standard keys, including Full.`;

    case "permissions":
      return `${getMcpSection("What each key can do")}

## Account-level write controls

Account-level API writes are off by default. Enable them only for intended writes and select a suitable key mode. An operator can also suspend writes. With writes off, an otherwise eligible connection discovers the read set. Reconnect after permission changes. The API checks each request again. Modes cover groups of operations, so avoid assuming a key is confined to one project or tool.

## API keys and revocation

- **Settings → AI Access** at \`/settings/ai-access\` is where external access is enabled and keys are managed. **API Access** at \`/settings/api-keys\` manages keys for automations that use the REST API.
- Give each client a recognizable label and choose an expiry where appropriate. Save the \`sop_\` secret when it is shown.
- Review client activity at \`/settings/ai-access/activity\`. Revoke one key to disconnect that client.
- **Disable all AI access** revokes every active API key and stops external API clients and automations. Your signed-in dashboard remains available.
- API-key writes start off disabled. To let a client make changes, enable account-level writes and give its key the appropriate mode.
- Availability depends on your deployment and account.

## Archive, restore and deletion

There is no permanent deletion tool. Unlinking removes a relationship. Archiving sets a record aside and can be reversed. \`archive_entity\` and \`restore_entity\` require Full access; areas have their own pair of tools. Archiving work can change the progress and active counts of related records. Restoring and completing are separate actions.

A replacement tool such as \`set_note_notebooks\` can still remove existing memberships under Limited.

Scheduling account deletion in **Settings → Privacy & data** disables AI access and revokes keys. During the grace period you can cancel the request. Cancelling won't bring a revoked key back. Once product data is purged, that action cannot be undone. Some records may be retained separately.

## Restricted bulk operations

Two server definitions require \`bulk:write\`: \`bulk_archive_notes\` and \`bulk_update_note_status\`. No standard Core key exposes them, including Full. Each accepts 1–100 note UUIDs. Review \`succeeded\` and \`failed\` separately because a batch can partially succeed. Bulk archiving has no permanent deletion capability.

## Recording message delivery

Recording a message event is separate from sending a message. \`record_task_work\` with Full access supports \`draft\`, \`approve\`, \`reject\` and \`sent\`. A \`sent\` event requires the confirmation ID (\`receipt\`) from a separately authorized channel for the approved message. It records one interaction and updates its timestamp.

SophionOS cannot send the message or independently verify a client's claim of consent or delivery. Check the delivery channel if uncertain. Avoid a second interaction log for the same receipt. \`log_interaction\` records an interaction that already happened.

## External AI providers

The client or model provider may process information it retrieves. Review its policies before granting access. Access to files, chat history and outside services stays with each client.

## Deployment-specific access

The startup check at \`GET /api/v1/mcp/health\` requires API access and an active \`pro\`, \`lifetime\` or \`max\` entitlement in this build. It also exists in the self-hosted Core tree. \`TIER_REQUIRED\` indicates the startup entitlement check. Reconnect the client after permission changes.`;

    case "workflows":
      return `${getMcpSection("Three workflows to try")}

${getMcpSection("Worked example — resume a signup review")}

## Natural-language examples

These prompts show what you can ask an assistant. The table names the tools that support each workflow and the minimum key mode needed. Write tools also need account-level API writes enabled.

| Ask the assistant | Tools that support it | Minimum access |
| --- | --- | --- |
| “What should I work on today?” | \`get_my_day\` with \`brief=true\`, then \`get_inbox\` if needed | Read |
| “Show me all overdue tasks associated with my landing page project.” | \`list_projects\` to find the project ID, then \`list_tasks\` with \`project_id\` and \`overdue=true\` | Read |
| “Save this article as a resource and connect it to my research project.” | \`save_resource\`, then \`link_project\` | Limited |
| “Which contacts need a follow-up this week?” | \`list_contacts\` with \`follow_up=true\`, then \`get_contact_log_history\` | Read |
| “Save a handoff for my current task so I can continue in another AI assistant.” | \`list_tasks\` to find the task ID, then \`create_handoff\` | Limited |
| “What decisions are still pending for my private beta launch?” | \`list_goals\` and \`list_projects\` to find IDs, then \`get_pending_decisions\` | Read |
| “Resume the signup review and tell me what changed.” | \`list_tasks\`, \`resume_task\`, \`get_changes_since\`; optional \`create_handoff\` | Read for review, Limited for a new handoff |
| “If I move the landing page deadline up a week, which open tasks fall outside the new dates? Preview only.” | \`get_project\` with \`preview_start_date\` or \`preview_due_date\`; \`update_project\` only if the user asks to save | Read to preview, Full to save |

> [!NOTE]
> Examples use fictional records and placeholder UUIDs. Generate a new request UUID for each new write. Reuse an \`idempotency_key\` only for an identical retry.`;

    case "troubleshooting":
      return `${getMcpSection("When a call fails")}

## Check the connection first

- Confirm the host can run \`npx\`, the \`SOPHIONOS_API_KEY\` is present and \`SOPHIONOS_API_URL\` points to the intended app origin without \`/api/v1\`.
- Confirm **Settings → AI Access** and **Settings → MCP Server** are available and external access is enabled.
- Reconnect the client after any permission, key or account-level write change. The API checks each request again.
- Use local dates in \`YYYY-MM-DD\` form for deadlines and ISO timestamps with a time zone for history. Priority values are \`low\`, \`medium\` and \`high\`.
- Most lists return \`data\` and \`pagination\` with \`page\`, \`pageSize\`, \`total\` and \`totalPages\`. Follow the pages before concluding something is absent.`;
  }
}

export type PageContent = {
  route: DocRoute;
  html: string;
  toc: TocItem[];
  plainText: string;
};

const pageCache = new Map<string, PageContent>();

export function getPageContent(slug: RouteSlug): PageContent {
  const cached = pageCache.get(slug);
  if (cached) return cached;
  const route = getRoute(slug);
  let html: string;
  if (route.source.kind === "file") {
    html = renderFilePage(route.source.file);
  } else {
    const md = mcpPageMarkdown(route.source.page);
    html = renderMarkdown(md, {
      mcpAnchors: route.source.page !== "tools",
    });
  }
  const toc = extractToc(html);
  const content: PageContent = {
    route,
    html,
    toc,
    plainText: htmlToText(html),
  };
  pageCache.set(slug, content);
  return content;
}
