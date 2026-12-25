import type { ReactNode } from "react";

function Figure({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="diagram-figure" role="group" aria-label={label}>
      {children}
      <figcaption className="diagram-caption">{caption}</figcaption>
    </figure>
  );
}

function Node({
  kicker,
  title,
  className = "",
}: {
  kicker?: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2 ${className}`}
    >
      {kicker && (
        <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
          {kicker}
        </div>
      )}
      <div className="mt-0.5 text-[13px] leading-snug text-ink">{title}</div>
    </div>
  );
}

function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center font-mono text-[13px] text-faint"
    >
      {direction === "right" ? "→" : "↓"}
    </span>
  );
}

/* --------------------------------------------- homepage connecting model */

export function ContextModelDiagram() {
  return (
    <Figure
      label="How SophionOS records connect"
      caption="Areas, goals, projects and tasks form the planning path. Notes, resources, topics and contacts add context around that work. A record can hold several relationships, so one item can appear under more than one area, goal or project. Connected context is what an authorized AI assistant can read or update through the MCP server."
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-stretch gap-2">
          {[
            ["Area", "Work"],
            ["Goal", "Open the private beta"],
            ["Project", "Landing page"],
            ["Task", "Review the signup form"],
          ].map(([kicker, title], index) => (
            <div key={kicker} className="flex flex-1 items-center gap-2">
              <Node kicker={kicker} title={title} className="min-w-0 flex-1" />
              {index < 3 && <Arrow />}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-dashed border-line px-3 py-2 font-mono text-[11px] text-mute">
          {["Notes", "Resources", "Topics", "Contacts"].map((item, index) => (
            <span key={item} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">·</span>}
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-col items-center gap-1">
          <Arrow direction="down" />
          <div className="w-full max-w-sm rounded-[var(--radius-sm)] border border-line bg-surface px-4 py-2.5 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Stored relationships
            </div>
            <div className="text-[13px] text-ink">Connected context</div>
          </div>
          <Arrow direction="down" />
          <div className="w-full max-w-sm rounded-[var(--radius-sm)] border border-line bg-surface px-4 py-2.5 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Through API keys and the MCP server
            </div>
            <div className="text-[13px] text-ink">AI assistants</div>
          </div>
        </div>
      </div>
    </Figure>
  );
}

/* ---------------------------------------------------------- core concepts */

export function HierarchyDiagram() {
  return (
    <Figure
      label="Area, goal, project and task relationships"
      caption="The main planning path is Area → Goal → Project → Task. It is a common path, not a strict container: a task can link directly to an area or goal, a project can belong to more than one area, and a goal can attach standalone notes, resources and tasks."
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {[
          ["Area", "Work", "Ongoing responsibility"],
          ["Goal", "Open the private beta", "Outcome you want"],
          ["Project", "Landing page", "Work with dates and deliverables"],
          ["Task", "Review the signup form", "One action to complete"],
        ].map(([kicker, title, sub], index) => (
          <div key={kicker} className="flex flex-1 items-center gap-2">
            <div className="min-w-0 flex-1 rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                {kicker}
              </div>
              <div className="mt-0.5 text-[13px] leading-snug text-ink">
                {title}
              </div>
              <div className="mt-1 text-[11px] leading-snug text-mute">
                {sub}
              </div>
            </div>
            {index < 3 && <Arrow />}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-mute">
        <span className="rounded border border-line px-2 py-0.5">
          Multiple areas per record
        </span>
        <span className="rounded border border-line px-2 py-0.5">
          Multiple goals per project
        </span>
        <span className="rounded border border-line px-2 py-0.5">
          Direct task links
        </span>
      </div>
    </Figure>
  );
}

export function ProgressDiagram() {
  return (
    <Figure
      label="How goal and project progress are calculated"
      caption="A goal counts each linked project as its percentage and each completed standalone task, note or resource as one full unit. A project counts each eligible task, note or resource as one item. Archived items are excluded, and a completed record shows 100%."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-sm)] border border-line bg-bg-elevated p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Goal · Open the private beta
            </span>
            <span className="font-mono text-[13px] text-accent">75%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-accent" style={{ width: "75%" }} />
          </div>
          <ul className="mt-3 space-y-1.5 text-[12px] text-ink-soft">
            <li className="flex items-center justify-between gap-2">
              <span>Landing page (project)</span>
              <span className="font-mono text-[11px] text-ok">50% · 1 unit</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Confirm beta capacity (completed task)</span>
              <span className="font-mono text-[11px] text-ok">100% · 1 unit</span>
            </li>
          </ul>
          <p className="mt-2 font-mono text-[11px] text-faint">
            (50 + 100) ÷ 2 = 75. Equal weight.
          </p>
        </div>
        <div className="rounded-[var(--radius-sm)] border border-line bg-bg-elevated p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              Project · Landing page
            </span>
            <span className="font-mono text-[13px] text-accent">50% → 75%</span>
          </div>
          <ul className="mt-3 space-y-1.5 text-[12px] text-ink-soft">
            <li className="flex items-center justify-between gap-2">
              <span>Two completed tasks</span>
              <span className="font-mono text-[11px] text-ok">2 / 4</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Review the signup form (open)</span>
              <span className="font-mono text-[11px] text-mute">0 / 1</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Signup interview findings (To Review)</span>
              <span className="font-mono text-[11px] text-mute">0 / 1</span>
            </li>
          </ul>
          <p className="mt-2 font-mono text-[11px] text-faint">
            2 of 4 = 50%. Completing the note gives 3 of 4 = 75%.
          </p>
        </div>
      </div>
    </Figure>
  );
}

/* --------------------------------------------------------------- tasks */

export function RecurrenceDiagram() {
  return (
    <Figure
      label="Task recurrence"
      caption="Completing a recurring task creates the next occurrence. The new task keeps the schedule and work links. The finished occurrence stays in Completed."
    >
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <Node
          kicker="Weekly · due Dec 4"
          title="Review signup feedback"
          className="flex-1"
        />
        <Arrow />
        <div className="rounded-[var(--radius-sm)] border border-accent/50 bg-accent-wash px-3 py-2 text-center font-mono text-[11px] text-accent">
          Completed
        </div>
        <Arrow />
        <Node
          kicker="Next occurrence · due Dec 11"
          title="Review signup feedback"
          className="flex-1"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-mute">
        <span className="rounded border border-line px-2 py-0.5">
          Schedule copied
        </span>
        <span className="rounded border border-line px-2 py-0.5">
          Work links copied
        </span>
        <span className="rounded border border-line px-2 py-0.5">
          Finished item stays in Completed
        </span>
      </div>
    </Figure>
  );
}

export function SmartPriorityDiagram() {
  return (
    <Figure
      label="Smart Priority scoring"
      caption="Smart Priority combines the due date, chosen priority, goal and project links, importance and urgency into a score from 1 to 5. A high score helps you choose. It does not star the task, reschedule it or change your chosen priority."
    >
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <div className="flex flex-1 flex-wrap gap-2">
          {[
            "Due date",
            "Chosen priority",
            "Goal and project links",
            "Important",
            "Urgent",
          ].map((input) => (
            <span
              key={input}
              className="rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-2.5 py-1.5 text-[12px] text-ink-soft"
            >
              {input}
            </span>
          ))}
        </div>
        <Arrow />
        <div className="grid shrink-0 place-items-center rounded-[var(--radius-sm)] border border-accent/50 bg-accent-wash px-5 py-3 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Score
          </span>
          <span className="font-mono text-lg font-semibold text-accent">1–5</span>
        </div>
      </div>
      <p className="mt-3 font-mono text-[11px] text-faint">
        No automatic starring, rescheduling or priority change.
      </p>
    </Figure>
  );
}

/* --------------------------------------------------------------- inbox */

export function InboxRoutingDiagram() {
  const rows = [
    ["Project", "Start date + due date + area or goal", "Planning"],
    ["Task", "Due date + area, goal or project", "To Do"],
    ["Note", "Area, goal, project, task or topic", "To Review"],
    ["Resource", "Area, goal, project, task or topic", "To Review"],
  ];
  return (
    <Figure
      label="Inbox processing rules"
      caption="SophionOS checks for the details below before it moves a capture out of Inbox automatically. A due date alone does not organize a task, and a notebook alone does not organize a note for this rule. Process forms and explicit status changes can also move records along."
    >
      <div className="space-y-2">
        {rows.map(([capture, needs, status]) => (
          <div
            key={capture}
            className="flex flex-col gap-2 rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2 sm:flex-row sm:items-center"
          >
            <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-faint">
              {capture}
            </span>
            <span className="flex-1 text-[12px] text-ink-soft">{needs}</span>
            <span className="font-mono text-[11px] text-faint" aria-hidden="true">
              →
            </span>
            <span className="min-w-24 rounded border border-line bg-surface px-2 py-0.5 text-center font-mono text-[11px] text-accent">
              {status}
            </span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* -------------------------------------------------------------- my day */

export function MyDayDiagram() {
  const cols: { title: string; items: string[]; note: string }[] = [
    {
      title: "Due Today",
      items: ["Send beta invitations"],
      note: "Open tasks dated today on your device. A starred task due today appears here once.",
    },
    {
      title: "Focus",
      items: ["Review the signup form (due Friday)"],
      note: "Open tasks you starred that are not due today. The due date stays unchanged.",
    },
    {
      title: "Plan My Day",
      items: ["Confirm the headline", "Test the invitation link"],
      note: "Pick from open tasks that are neither due today nor starred.",
    },
  ];
  return (
    <Figure
      label="My Day selection behavior"
      caption="Due Today, Focus and Plan My Day select different tasks. Completed and archived tasks stay out. A late task does not appear under Due Today; use Overdue in Tasks for all late work."
    >
      <div className="grid gap-2 sm:grid-cols-3">
        {cols.map((col) => (
          <div
            key={col.title}
            className="rounded-[var(--radius-sm)] border border-line bg-bg-elevated p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              {col.title}
            </div>
            <ul className="mt-2 space-y-1.5 text-[12px] text-ink">
              {col.items.map((item) => (
                <li
                  key={item}
                  className="rounded border border-line bg-surface px-2 py-1.5"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] leading-relaxed text-mute">
              {col.note}
            </p>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* -------------------------------------------------------------- notes */

export function NotebookDiagram() {
  return (
    <Figure
      label="Notebook membership and topic assignment"
      caption="A note can belong to several notebooks without copies. One note has a single topic field, so assigning another topic moves it. Removing one notebook membership leaves the note and its other notebooks intact."
    >
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          {["Interviews", "Beta launch"].map((notebook) => (
            <span
              key={notebook}
              className="rounded-[var(--radius-sm)] border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-ok"
            >
              {notebook}
            </span>
          ))}
        </div>
        <Arrow direction="down" />
        <div className="rounded-[var(--radius-sm)] border border-accent/40 bg-accent-wash px-4 py-2 text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Note
          </div>
          <div className="text-[13px] text-ink">Signup interview findings</div>
        </div>
        <Arrow direction="down" />
        <div className="rounded-[var(--radius-sm)] border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-accent">
          Topic · Signup friction (single field)
        </div>
      </div>
    </Figure>
  );
}

export function TopicDiagram() {
  return (
    <Figure
      label="Topic relationships"
      caption="A topic collects notes and resources about one subject across projects. Each note or resource has a single topic field. Assigning a different topic moves the item to that subject."
    >
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="flex flex-col gap-2">
          <Node kicker="Note" title="Signup interview findings" />
          <Node kicker="Resource" title="Form design guide" />
        </div>
        <Arrow />
        <div className="rounded-[var(--radius-sm)] border border-accent/40 bg-accent-wash px-4 py-2.5 text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Topic
          </div>
          <div className="text-[13px] text-ink">Signup friction</div>
        </div>
        <Arrow />
        <div className="font-mono text-[11px] text-mute">
          Browse all material for one subject
        </div>
      </div>
    </Figure>
  );
}

/* ----------------------------------------------------------- contacts */

export function FollowUpDiagram() {
  return (
    <Figure
      label="Contact follow-up tracking"
      caption="A positive follow-up interval marks when the next conversation is due. Logging an interaction updates the last interaction time and restarts the interval. With a positive interval and no previous interaction, a contact can already appear for follow-up."
    >
      <div className="grid gap-2 sm:grid-cols-3 sm:items-center">
        <Node kicker="Contact" title="Mira" className="sm:col-span-1" />
        <div className="rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Follow-up interval
          </div>
          <div className="text-[13px] text-ink">14 days</div>
          <div className="mt-1 text-[11px] text-mute">
            Time since last log reaches the interval → Follow-up view
          </div>
        </div>
        <div className="rounded-[var(--radius-sm)] border border-accent/40 bg-accent-wash px-3 py-2">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Log an interaction
          </div>
          <div className="text-[12px] text-ink-soft">
            “Mira will review the shorter signup form after Thursday&apos;s test.”
          </div>
          <div className="mt-1 text-[11px] text-mute">
            Updates last interaction time and restarts the interval
          </div>
        </div>
      </div>
    </Figure>
  );
}

export function ContextNetworkDiagram() {
  return (
    <Figure
      label="Context network relationships"
      caption="The context network visualizes stored relationships. Select a record to see its connections, and use the Map or List view of the same data. To change a connection, edit the relevant record."
    >
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-[var(--radius-sm)] border border-accent/40 bg-accent-wash px-4 py-2 text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Project
          </div>
          <div className="text-[13px] text-ink">Landing page</div>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["Task", "Review the signup form"],
            ["Note", "Signup interview findings"],
            ["Resource", "Form design guide"],
            ["Contact", "Mira"],
          ].map(([kicker, title]) => (
            <Node key={kicker} kicker={kicker} title={title} />
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2 font-mono text-[11px] text-mute">
          <span className="rounded border border-line px-2 py-0.5">Map</span>
          <span className="rounded border border-line px-2 py-0.5">List</span>
          <span className="text-faint">·</span>
          <span className="rounded border border-line px-2 py-0.5">
            Archived
          </span>
          <span className="rounded border border-line px-2 py-0.5">
            Notebooks
          </span>
          <span className="rounded border border-line px-2 py-0.5">Topics</span>
        </div>
      </div>
    </Figure>
  );
}

/* -------------------------------------------------------------- MCP */

export function McpArchitectureDiagram() {
  const layers: [string, string][] = [
    ["AI assistant / MCP client", "Handles the conversation and calls tools with structured arguments"],
    ["SophionOS MCP server", "Local process on your machine (0.1.8). Speaks stdio to the client"],
    ["SophionOS REST API", "Default origin https://app.sophionos.com. Checks the API key and permissions on each request"],
    ["User's connected data", "The same projects, tasks, notes, resources, topics and contacts as the web app"],
  ];
  return (
    <Figure
      label="MCP client and server communication"
      caption="The client discovers tools and calls them. The local SophionOS MCP server talks stdio to the client and calls the SophionOS REST API on the account's behalf. The API key stays in the client's private configuration."
    >
      <div className="mx-auto flex max-w-xl flex-col items-stretch gap-1">
        {layers.map(([title, note], index) => (
          <div key={title} className="flex flex-col items-center gap-1">
            <div className="w-full rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2 text-center">
              <div className="text-[13px] font-medium text-ink">{title}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-mute">
                {note}
              </div>
            </div>
            {index < layers.length - 1 && <Arrow direction="down" />}
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function AccessLevelDiagram() {
  const rows = [
    { label: "Read", mode: "read_only", count: 30, width: "42%", tone: "text-ok border-ok/40" },
    { label: "Limited", mode: "write_limited", count: 47, width: "66%", tone: "text-zero-green border-zero-green/40" },
    { label: "Full", mode: "write_enabled", count: 71, width: "100%", tone: "text-accent border-accent/45" },
  ];
  return (
    <Figure
      label="API key permission levels"
      caption="Higher key modes include lower ones. The two bulk definitions require bulk:write and no standard Core key exposes them, including Full. Account-level API writes are off by default, and an operator can suspend writes."
    >
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between gap-2 text-[12px]">
              <span className="text-ink">
                {row.label}{" "}
                <code className="font-mono text-[10px] text-faint">
                  {row.mode}
                </code>
              </span>
              <span className="font-mono text-[11px] text-mute">
                {row.count} tools
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: row.width }}
              />
            </div>
          </div>
        ))}
        <div className="rounded-[var(--radius-sm)] border border-dashed border-danger/50 px-3 py-2">
          <div className="flex items-baseline justify-between gap-2 text-[12px]">
            <span className="text-ink">
              Bulk{" "}
              <code className="font-mono text-[10px] text-faint">bulk:write</code>
            </span>
            <span className="font-mono text-[11px] text-danger">
              2 restricted definitions
            </span>
          </div>
          <div className="mt-1 text-[11px] text-mute">
            Not available to standard keys, including Full
          </div>
        </div>
      </div>
    </Figure>
  );
}

export function HandoffDiagram() {
  return (
    <Figure
      label="AI assistant handoff workflow"
      caption="A handoff is a linked note that carries work between sessions. Client A saves it with Limited access; any authorized connection with Read access can resume the task and inspect changes. Recording a message event is separate from sending a message through an external channel."
    >
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <Node
          kicker="Client A · Limited"
          title="create_handoff"
          className="flex-1"
        />
        <Arrow />
        <div className="flex-1 rounded-[var(--radius-sm)] border border-accent/40 bg-accent-wash px-3 py-2 text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Task-linked note
          </div>
          <div className="text-[12px] text-ink">
            Completed, verification, next step
          </div>
        </div>
        <Arrow />
        <Node
          kicker="Client B · Read"
          title="resume_task"
          className="flex-1"
        />
      </div>
      <div className="mt-3 flex flex-col gap-2 rounded-[var(--radius-sm)] border border-line bg-bg-elevated px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-mute">
          <span>record_task_work:</span>
          {["draft", "approve", "reject", "sent"].map((step) => (
            <span
              key={step}
              className="rounded border border-line bg-surface px-1.5 py-0.5"
            >
              {step}
            </span>
          ))}
        </div>
        <span className="text-[11px] text-mute">
          SophionOS never sends the message itself.
        </span>
      </div>
    </Figure>
  );
}
