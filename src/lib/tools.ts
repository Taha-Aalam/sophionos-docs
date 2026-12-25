import type { McpTool, ToolParam } from "./mcp";
import { firstSentence, markdownToText } from "./text";

/** Illustrative IDs. These are fictional and only for examples. */
export const IDS = {
  area: "8f14c5b2-3a67-4c1e-9f0a-1b2d3e4f5a60",
  goal: "2c7d9e4f-5b83-4a21-8e6c-7d0f1a2b3c4d",
  project: "dc7fc6b9-4648-4dcf-8022-5a936886c2fb",
  task: "72de5d9b-d52b-481a-9e11-93d9e41c6771",
  contact: "9b6e2f10-4c3d-47a8-8f5e-6a1b2c3d4e5f",
  note: "e1d2c3b4-a596-4788-9a0b-1c2d3e4f5a6b",
  resource: "4f5a6b7c-8d9e-4f01-a2b3-c4d5e6f7a8b9",
  topic: "6a7b8c9d-0e1f-4a2b-8c3d-4e5f6a7b8c9d",
  work: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
  handoff: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
};

const PARAM_DOCS: Record<string, string> = {
  q: "Search words. Matches topic names, note titles and bodies, and resource names, URLs and reasons.",
  entity: "Record type the tool acts on. Accepted values are listed in the tool notes.",
  id: "Record ID for the target record.",
  name: "Name of the record. Used for lookup, filtering or creation depending on the tool.",
  description: "Short description of the record.",
  type: "Record type or classification.",
  icon: "Single emoji used as the record icon.",
  color: "Hex colour that matches the record icon.",
  term: "Goal planning category: `short`, `mid` or `long`.",
  status: "Workflow status. Accepted values depend on the record type.",
  priority: "Priority level: `low`, `medium` or `high`.",
  area_id: "ID of a linked area.",
  area_ids: "List of linked area IDs.",
  goal_id: "ID of a linked goal.",
  goal_ids: "List of linked goal IDs.",
  project_id: "ID of a linked project.",
  project_ids: "List of linked project IDs.",
  task_id: "ID of a linked task.",
  task_ids: "List of linked task IDs.",
  contact_id: "ID of a linked contact.",
  note_id: "ID of the note.",
  note_ids: "List of note IDs.",
  resource_ids: "List of resource IDs.",
  topic_id: "ID of the assigned topic. Send `null` to clear it where the tool accepts null.",
  due_date: "Due date in `YYYY-MM-DD` format.",
  due_date_from: "Inclusive start of the due date range in `YYYY-MM-DD` format.",
  due_date_to: "Inclusive end of the due date range in `YYYY-MM-DD` format.",
  start_date: "Start date in `YYYY-MM-DD` format.",
  target_date: "Target date in `YYYY-MM-DD` format. Use `null` to clear it on update.",
  preview_start_date: "Proposed start date to preview. Saves nothing.",
  preview_due_date: "Proposed due date to preview. Saves nothing.",
  completed: "Boolean completion filter, or the handoff text describing what was completed.",
  is_completed: "Set `true` to complete the record or `false` to reopen it.",
  is_archived: "Set the archive flag.",
  favorite: "Whether the record is a favorite.",
  pin: "Whether the note is pinned.",
  pinned: "Filter by pinned notes.",
  is_focused: "Whether the task appears in Focus in My Day.",
  focused: "Filter by focused tasks.",
  is_important: "Whether the task is marked Important.",
  is_urgent: "Whether the task is marked Urgent.",
  is_recurring: "Enable recurrence for the task.",
  repeat_every: "Positive interval between occurrences.",
  repeat_cycle: "Recurrence cycle: `days`, `weeks`, `months`, `years`, `months_first_weekday`, `months_last_weekday`, `months_second_saturday` or `months_last_day`.",
  overdue: "Filter for late work.",
  upcoming: "Include unfinished items due today or later.",
  sort: "Result order. `smart-priority` puts higher scores first.",
  page: "Page number. Start at page 1.",
  pageSize: "Page size. The usual size is 50, with a maximum of 200.",
  grouped: "Return groups instead of a flat page.",
  group_by: "Group the result. Accepted values are listed in the tool notes.",
  inactive: "Include or filter inactive records.",
  archive: "Include or filter archived records.",
  context: "Include linked context such as work, decisions, history or open commitments.",
  brief: "Return the compact daily brief instead of full task lists.",
  confirmed: "Return successful API-key writes only.",
  agent: "Activity filter: `me` or an API key UUID.",
  since: "Inclusive start of the time interval, as an ISO timestamp with a time zone.",
  until: "Exclusive end of the time interval, as an ISO timestamp with a time zone.",
  progress: "Progress between 0 and 100. Linked work can determine the displayed value.",
  group: "Contact group name.",
  follow_up: "Filter contacts whose follow-up interval has elapsed.",
  email: "Email address.",
  phone: "Phone number.",
  role: "Role or professional title.",
  organization: "Organization name.",
  linkedin: "LinkedIn address.",
  website: "Website address.",
  notes: "Background notes.",
  message: "Interaction summary. Without a message, only the interaction time updates.",
  follow_up_interval_days: "Follow-up interval from 0 to 365 days. `0` disables follow-up.",
  role_in_project: "The person's role in the project, such as client or reviewer.",
  role_in_task: "The person's role in the task, such as reviewer.",
  url: "Web address of the resource.",
  reason: "Why the resource was saved, up to 1,000 characters. `null` clears it.",
  kind: "Kind of structured note to save. Accepted values are listed in the tool notes.",
  content: "Note body.",
  title: "Title of the note or decision.",
  decision: "The choice that was made.",
  rationale: "Reason for the decision.",
  state: "Decision state: `pending`, `accepted` or `rejected`.",
  alternatives: "Alternatives that were considered.",
  tradeoffs: "Tradeoffs accepted with the decision.",
  impact: "Expected impact of the decision.",
  revisit: "Reason to revisit the decision later.",
  supersedes_id: "ID of the earlier decision this one answers or replaces in the same scope.",
  idempotency_key: "Fresh UUID for each new write. Reuse it only for an identical retry.",
  expected_revision: "Use `0` for new work; otherwise the latest revision.",
  expected_updated_at: "Latest `updated_at` timestamp of the note being updated.",
  action: "Work event to record.",
  body: "Exact text of the work event.",
  work_id: "ID returned for earlier work on the same task.",
  recipient: "Exact recipient tied to the linked contact.",
  approved: "Set `true` only after the user explicitly approves the message.",
  receipt: "Delivery confirmation ID from a separately authorized channel.",
  receipt_contact: "Contact ID linked to the message.",
  objective: "Objective of the task or handoff.",
  in_progress: "What is still in progress.",
  decisions: "Decisions made so far.",
  files: "Files touched or produced.",
  verification: "Checks performed and what they showed.",
  failed_attempts: "Attempts that failed and why.",
  blockers: "Current blockers.",
  remaining: "Work that remains.",
  trigger: "Interruption warning: `context_limit`, `compaction` or `credit_exhaustion`.",
  next_step: "The next action for the following assistant.",
  assigned_to: "Owner of the delegated work.",
  resolves_id: "ID of the open item this note resolves.",
  recording_mode: "Work recording mode: `manual`, `assisted` or `automatic`.",
  notebooks: "Complete list of notebook names for the note.",
  notebook: "Notebook name.",
  expand: "Also match notes by topic or project.",
  handoff_id: "Handoff ID. Supplies its creation time and scope as the starting point.",
  ids: "List of record IDs.",
};

const TOOL_PARAM_DOCS: Record<string, string> = {
  "get_entity:id": "Record ID. Identifies the area, task, resource, topic or contact to fetch.",
  "link_area:entity": "Record type to attach: `task`, `note` or `resource` under Limited; `goal`, `project` and `contact` also need Full.",
  "link_goal:entity": "Record type to attach: `task`, `note` or `resource` under Limited; `project` and `contact` also need Full.",
  "link_project:entity": "Record type to attach: `task`, `note` or `resource`.",
  "link_task:entity": "Record type to attach to the task: `note` or `resource`.",
  "unlink_area:entity": "Record type to detach: `task`, `goal`, `project`, `note`, `resource` or `contact`.",
  "unlink_goal:entity": "Record type to detach: `project`, `task`, `contact`, `note` or `resource`.",
  "unlink_project:entity": "Record type to detach: `task`, `note` or `resource`.",
  "unlink_task:entity": "Record type to detach from the task: `note` or `resource`.",
  "archive_entity:entity": "Record type to archive: `goal`, `project`, `task`, `note`, `resource`, `topic` or `contact`.",
  "restore_entity:entity": "Record type to restore: `goal`, `project`, `task`, `note`, `resource`, `topic` or `contact`.",
  "link_contact_to_project:id": "Contact ID. The contact to link to the project.",
  "record_task_work:action": "Work event to record. Limited accepts only `result`. Full adds `draft`, `approve`, `reject` and `sent`.",
  "record_task_work:approved": "Set `true` only after the user explicitly approves the contact, recipient and text.",
  "record_task_work:receipt": "Delivery confirmation ID from a separately authorized channel, for the approved message.",
  "log_interaction:id": "Contact ID. The person the interaction belongs to.",
  "create_handoff:completed": "What was completed. Record observations another person can verify.",
  "create_handoff:next_step": "The next action for the following assistant.",
  "update_note:topic_id": "Topic ID, or `null` to clear the topic.",
  "update_resource:reason": "New reason, or `null` to clear it.",
  "update_resource:topic_id": "Topic ID, or `null` to clear the topic.",
  "update_goal:target_date": "New target date, or `null` to clear it.",
  "get_goal_detail:id": "Goal ID or slug.",
  "get_note:id": "Note ID or slug.",
  "save_resource:name": "Title of the reference.",
  "create_contact:name": "Person's name. A contact can be created from a name alone.",
};

const EXAMPLE_OVERRIDES: Record<string, Record<string, unknown>> = {
  get_my_day: { brief: true },
  get_dashboard_activity: { confirmed: true, pageSize: 20 },
  get_entity: { entity: "task", context: true },
  knowledge_search: { q: "phone field" },
  search: { q: "phone field" },
  list_areas: { grouped: true },
  create_area: {
    type: "Business",
    description: "Work responsibilities",
  },
  update_area: { description: "Work responsibilities" },
  list_goals: { term: "short", status: "active" },
  create_goal: { area_ids: [IDS.area], target_date: "2027-01-31" },
  update_goal: { target_date: "2027-01-31" },
  list_projects: { goal_id: IDS.goal },
  get_project: { preview_due_date: "2027-01-08" },
  create_project: {
    goal_ids: [IDS.goal],
    start_date: "2026-12-28",
    due_date: "2027-01-15",
  },
  update_project: { due_date: "2027-01-08" },
  list_tasks: {
    project_id: IDS.project,
    sort: "smart-priority",
    pageSize: 10,
  },
  create_task: {
    due_date: "2026-12-30",
    project_id: IDS.project,
    is_focused: true,
  },
  update_task: { is_focused: true },
  resume_task: { project_id: IDS.project },
  get_project_context: { project_id: IDS.project },
  get_pending_decisions: { project_id: IDS.project },
  get_changes_since: {
    project_id: IDS.project,
    since: "2026-12-20T00:00:00Z",
  },
  get_working_preferences: { task_id: IDS.task },
  create_handoff: {
    project_id: IDS.project,
    verification: "Desktop showed the confirmation page. Mobile is still untested.",
  },
  record_decision: { project_id: IDS.project, state: "pending" },
  save_work_note: { project_id: IDS.project },
  list_notes: { notebook: "Interviews" },
  create_note: {
    content: "The shorter form worked on desktop. Mobile is still untested.",
    notebooks: ["Interviews"],
    project_ids: [IDS.project],
  },
  update_note: { status: "active" },
  get_related_notes: { note_id: IDS.note, expand: true },
  add_note_to_notebook: { note_id: IDS.note, notebook: "Interviews" },
  remove_note_from_notebook: { note_id: IDS.note, notebook: "Interviews" },
  set_note_notebooks: { note_id: IDS.note, notebooks: ["Interviews", "Beta launch"] },
  list_resources: { topic_id: IDS.topic },
  save_resource: {
    reason: "Check how to explain a required phone field before the beta.",
    url: "https://example.com/form-design-guide",
    project_ids: [IDS.project],
    topic_id: IDS.topic,
  },
  update_resource: { status: "completed" },
  create_topic: { area_ids: [IDS.area] },
  update_topic: { favorite: true },
  list_contacts: { follow_up: true },
  create_contact: {
    email: "mira@example.com",
    follow_up_interval_days: 14,
  },
  update_contact: { follow_up_interval_days: 14 },
  log_interaction: {
    message: "Mira will review the shorter signup form after Thursday's test.",
  },
  link_contact_to_project: { role_in_project: "Reviewer" },
  link_contact_to_task: { role_in_task: "Reviewer" },
  link_area: { entity: "task", area_id: IDS.area },
  unlink_area: { entity: "task", area_id: IDS.area },
  link_goal: { entity: "task", goal_id: IDS.goal },
  unlink_goal: { entity: "project", goal_id: IDS.goal },
  link_project: { entity: "note", project_id: IDS.project },
  unlink_project: { entity: "note", project_id: IDS.project },
  link_task: { entity: "note", task_id: IDS.task },
  unlink_task: { entity: "note", task_id: IDS.task },
  archive_entity: { entity: "task" },
  restore_entity: { entity: "project" },
  bulk_archive_notes: { ids: [IDS.note] },
  bulk_update_note_status: { ids: [IDS.note], status: "to_review" },
  complete_task: { ids: [IDS.task] },
};

const ID_BY_CATEGORY: Record<string, string> = {
  areas: IDS.area,
  goals: IDS.goal,
  projects: IDS.project,
  tasks: IDS.task,
  "notes-and-notebooks": IDS.note,
  resources: IDS.resource,
  topics: IDS.topic,
  contacts: IDS.contact,
  links: IDS.note,
};

const ENTITY_IDS: Record<string, string> = {
  area: IDS.area,
  goal: IDS.goal,
  project: IDS.project,
  task: IDS.task,
  note: IDS.note,
  resource: IDS.resource,
  topic: IDS.topic,
  contact: IDS.contact,
};

const NAME_BY_CATEGORY: Record<string, string> = {
  areas: "Work",
  goals: "Open the private beta",
  projects: "Landing page",
  tasks: "Review the signup form",
  "notes-and-notebooks": "Signup interview findings",
  resources: "Form design guide",
  topics: "Signup friction",
  contacts: "Mira",
};

function baseValue(tool: McpTool, param: ToolParam, current: Record<string, unknown>): unknown {
  const n = param.name;
  switch (n) {
    case "id":
      if (tool.categoryId === "links" || tool.name === "get_entity") {
        const entity = typeof current.entity === "string" ? current.entity : "task";
        return ENTITY_IDS[entity] ?? IDS.note;
      }
      if (tool.name === "log_interaction" || tool.name === "link_contact_to_project") {
        return IDS.contact;
      }
      return ID_BY_CATEGORY[tool.categoryId] ?? IDS.note;
    case "task_id":
    case "project_id":
    case "goal_id":
    case "area_id":
    case "contact_id":
    case "note_id":
    case "work_id":
    case "handoff_id":
    case "supersedes_id":
    case "resolves_id":
    case "topic_id":
      return IDS[n.replace("_id", "") as keyof typeof IDS] ?? IDS.note;
    case "ids":
      return [IDS.note];
    case "notebook":
      return "Interviews";
    case "notebooks":
      return ["Interviews", "Beta launch"];
    case "q":
      return "signup";
    case "name":
      return NAME_BY_CATEGORY[tool.categoryId] ?? "Landing page";
    case "title":
      return tool.name === "save_work_note"
        ? "Checkpoint: signup review"
        : "Use the shorter signup form for the beta";
    case "term":
      return "short";
    case "due_date":
      return "2026-12-30";
    case "target_date":
      return "2027-01-31";
    case "start_date":
      return "2026-12-28";
    case "preview_due_date":
      return "2027-01-08";
    case "preview_start_date":
      return "2026-12-28";
    case "since":
      return "2026-12-20T00:00:00Z";
    case "until":
      return "2026-12-27T00:00:00Z";
    case "status":
      if (tool.name.startsWith("bulk_")) return "to_review";
      if (tool.categoryId === "tasks") return "todo";
      if (tool.categoryId === "goals" || tool.categoryId === "projects")
        return "planning";
      return "to_review";
    case "priority":
      return "high";
    case "progress":
      return 50;
    case "state":
      return "pending";
    case "kind":
      return "checkpoint";
    case "action":
      return "result";
    case "body":
      return "Tested the shorter signup form. No blocking issues found.";
    case "content":
      return "The shorter form worked on desktop. Mobile is still untested.";
    case "decision":
      return "Use the shorter signup form for the private beta.";
    case "rationale":
      return "The shorter form can be tested before invitations go out.";
    case "completed":
      return "Tested signup with the phone field left empty.";
    case "next_step":
      return "Repeat the test on mobile and record the outcome.";
    case "expected_revision":
      return 0;
    case "expected_updated_at":
      return "2026-12-20T09:30:00Z";
    case "idempotency_key":
      return "1bd1f42a-44c3-4b03-8164-aba793037cf9";
    case "entity":
      return "task";
    case "page":
      return 1;
    case "pageSize":
      return 50;
    case "brief":
      return true;
    case "context":
      return true;
    case "type":
      return tool.name === "create_area" ? "Business" : tool.name.includes("resource") ? "article" : "Research";
    case "description":
      return "Work responsibilities";
    default:
      return "example value";
  }
}

/** Build an illustrative, schema-conforming input object for a tool. */
export function exampleInput(tool: McpTool): Record<string, unknown> {
  if (tool.noInputs) return {};
  const out: Record<string, unknown> = {};
  const override = EXAMPLE_OVERRIDES[tool.name] ?? {};
  for (const param of tool.required) {
    if (param.name in override) {
      out[param.name] = override[param.name];
    } else {
      out[param.name] = baseValue(tool, param, out);
    }
  }
  for (const [key, value] of Object.entries(override)) {
    if (!(key in out)) out[key] = value;
  }
  return out;
}

export function paramDescription(tool: McpTool, param: ToolParam): string {
  const key = `${tool.name}:${param.name}`;
  return (
    TOOL_PARAM_DOCS[key] ??
    PARAM_DOCS[param.name] ??
    "See the tool notes below for details."
  );
}

/** First paragraph of prose, as a short purpose statement. */
export function toolPurpose(tool: McpTool): string {
  const plain = markdownToText(tool.bodyMd);
  return firstSentence(plain);
}

/** Documented result sentence if the source prose states one. */
export function toolResult(tool: McpTool): string {
  const plain = markdownToText(tool.bodyMd);
  const sentences = plain.match(/[^.!?]+[.!?]/g) ?? [];
  const hit = sentences.find((s) => /\breturns?\b|\bresult\b/i.test(s));
  if (hit) return hit.trim();
  return "Results arrive as JSON in MCP text content. Check the returned state before reporting success.";
}

export function relatedTools(tool: McpTool, all: McpTool[]): McpTool[] {
  const named = new Set<string>();
  const backtick = /`([a-z][a-z0-9_]+)`/g;
  let m: RegExpExecArray | null;
  while ((m = backtick.exec(tool.bodyMd)) !== null) {
    if (all.some((t) => t.name === m![1]) && m[1] !== tool.name) named.add(m[1]);
  }
  const siblings = all
    .filter(
      (t) =>
        t.categoryId === tool.categoryId &&
        t.name !== tool.name &&
        !named.has(t.name),
    )
    .map((t) => t.name);
  return [...named, ...siblings]
    .slice(0, 6)
    .map((name) => all.find((t) => t.name === name))
    .filter((t): t is McpTool => Boolean(t));
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Tiny JSON syntax highlighter using the docs' hljs token classes. */
export function highlightJson(value: unknown): string {
  const json = JSON.stringify(value, null, 2);
  return escapeHtml(json).replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\b\d+(?:\.\d+)?\b/g,
    (match, stringToken: string | undefined, colon: string | undefined, literal: string | undefined) => {
      if (stringToken !== undefined) {
        if (colon) {
          return `<span class="hljs-attr">${stringToken}</span>${colon}`;
        }
        return `<span class="hljs-string">${stringToken}</span>`;
      }
      if (literal !== undefined) {
        return `<span class="hljs-literal">${match}</span>`;
      }
      return `<span class="hljs-number">${match}</span>`;
    },
  );
}
