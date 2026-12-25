import type { RouteSlug } from "./site";

export type IconName =
  | "book"
  | "compass"
  | "layers"
  | "grid"
  | "sun"
  | "tray"
  | "command"
  | "folder"
  | "target"
  | "board"
  | "check"
  | "books"
  | "note"
  | "link"
  | "tag"
  | "users"
  | "network"
  | "plug"
  | "terminal"
  | "wrench"
  | "key"
  | "flow"
  | "lifebuoy"
  | "sliders"
  | "bell";

export type SectionId =
  | "getting-started"
  | "workspace"
  | "planning"
  | "knowledge"
  | "relationships"
  | "ai"
  | "settings";

export type ContentSource =
  | { kind: "file"; file: string }
  | {
      kind: "mcp";
      page:
        | "overview"
        | "setup"
        | "tools"
        | "permissions"
        | "workflows"
        | "troubleshooting";
    };

export type DocRoute = {
  slug: RouteSlug;
  /** Sidebar label. */
  title: string;
  /** Page H1. Falls back to title. */
  heading?: string;
  /** Short intro under the H1 and the meta description. */
  description: string;
  section: SectionId;
  icon: IconName;
  source: ContentSource;
  related: RouteSlug[];
};

export const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "getting-started", label: "Getting Started" },
  { id: "workspace", label: "Workspace" },
  { id: "planning", label: "Planning & Execution" },
  { id: "knowledge", label: "Knowledge Management" },
  { id: "relationships", label: "Relationships" },
  { id: "ai", label: "AI & Integrations" },
  { id: "settings", label: "Settings & Preferences" },
];

export const ROUTES: DocRoute[] = [
  {
    slug: "/",
    title: "Documentation Overview",
    heading: "SophionOS Documentation",
    description:
      "How SophionOS connects responsibilities, goals, projects, tasks, knowledge, relationships and AI assistants.",
    section: "getting-started",
    icon: "book",
    source: { kind: "file", file: "overview.md" },
    related: ["/getting-started", "/core-concepts", "/mcp"],
  },
  {
    slug: "/getting-started",
    title: "Getting Started",
    description:
      "Set up your first plan in SophionOS: create areas, goals, projects and tasks, then meet My Day, Inbox and the Dashboard.",
    section: "getting-started",
    icon: "compass",
    source: { kind: "file", file: "onboarding.md" },
    related: ["/core-concepts", "/dashboard", "/mcp/setup"],
  },
  {
    slug: "/core-concepts",
    title: "Core Concepts",
    description:
      "How areas, goals, projects, tasks, notes, resources, topics, contacts and AI assistants connect in SophionOS.",
    section: "getting-started",
    icon: "layers",
    source: { kind: "file", file: "core-concepts.md" },
    related: ["/getting-started", "/areas", "/goals", "/tasks", "/mcp"],
  },
  {
    slug: "/dashboard",
    title: "Dashboard",
    description:
      "Read the SophionOS Dashboard: focus and overdue counts, Execution Load, Goal Momentum, Activity Map, Work Health, Knowledge Pipeline and Relationship Risk.",
    section: "workspace",
    icon: "grid",
    source: { kind: "file", file: "dashboard.md" },
    related: ["/goals", "/tasks", "/my-day", "/contacts", "/context-network", "/mcp"],
  },
  {
    slug: "/my-day",
    title: "My Day",
    description:
      "Use My Day to see tasks due today and starred Focus tasks, and to plan the rest of your open work.",
    section: "workspace",
    icon: "sun",
    source: { kind: "file", file: "my-day.md" },
    related: ["/tasks", "/inbox", "/dashboard", "/mcp"],
  },
  {
    slug: "/inbox",
    title: "Inbox",
    description:
      "Process Inbox captures in SophionOS: what a project, task, note or resource needs before it leaves Inbox, and how to file it.",
    section: "workspace",
    icon: "tray",
    source: { kind: "file", file: "inbox.md" },
    related: ["/projects", "/tasks", "/notes", "/resources"],
  },
  {
    slug: "/command-palette",
    title: "Command Palette",
    description:
      "Find records and create new ones from the SophionOS command palette, with Ctrl+K on Windows and Linux or Cmd+K on Mac.",
    section: "workspace",
    icon: "command",
    source: { kind: "file", file: "command-palette.md" },
    related: ["/knowledge-hub", "/context-network", "/mcp"],
  },
  {
    slug: "/areas",
    title: "Areas",
    description:
      "Use Areas in SophionOS to group ongoing responsibilities and see the goals, projects and tasks connected to them.",
    section: "planning",
    icon: "folder",
    source: { kind: "file", file: "areas.md" },
    related: ["/goals", "/projects", "/tasks", "/core-concepts"],
  },
  {
    slug: "/goals",
    title: "Goals",
    description:
      "Create goals in SophionOS, link projects and tasks, and understand how goal progress is calculated.",
    section: "planning",
    icon: "target",
    source: { kind: "file", file: "goals.md" },
    related: ["/areas", "/projects", "/tasks", "/dashboard", "/mcp"],
  },
  {
    slug: "/projects",
    title: "Projects",
    description:
      "Plan projects in SophionOS with start and due dates, statuses, views and progress based on linked work.",
    section: "planning",
    icon: "board",
    source: { kind: "file", file: "projects.md" },
    related: ["/goals", "/tasks", "/notes", "/resources", "/contacts", "/mcp"],
  },
  {
    slug: "/tasks",
    title: "Tasks",
    description:
      "Create tasks in SophionOS, set due dates, priority, importance and focus, and use recurring schedules, views and Smart Priority.",
    section: "planning",
    icon: "check",
    source: { kind: "file", file: "tasks.md" },
    related: ["/projects", "/goals", "/my-day", "/inbox", "/mcp"],
  },
  {
    slug: "/knowledge-hub",
    title: "Knowledge Hub",
    description:
      "Search notes, resources and topics together in the SophionOS Knowledge Hub.",
    section: "knowledge",
    icon: "books",
    source: { kind: "file", file: "knowledge-hub.md" },
    related: ["/notes", "/resources", "/topics", "/command-palette", "/mcp"],
  },
  {
    slug: "/notes",
    title: "Notes & Notebooks",
    description:
      "Write notes in SophionOS, link them to work, use notebooks and topics, and save handoffs for AI assistants.",
    section: "knowledge",
    icon: "note",
    source: { kind: "file", file: "notes.md" },
    related: ["/knowledge-hub", "/topics", "/resources", "/tasks", "/mcp"],
  },
  {
    slug: "/resources",
    title: "Resources",
    description:
      "Save references in SophionOS with a URL, a reason, a type, a topic and work links.",
    section: "knowledge",
    icon: "link",
    source: { kind: "file", file: "resources.md" },
    related: ["/topics", "/notes", "/knowledge-hub", "/mcp"],
  },
  {
    slug: "/topics",
    title: "Topics",
    description:
      "Use Topics in SophionOS to collect notes and resources about one subject across projects.",
    section: "knowledge",
    icon: "tag",
    source: { kind: "file", file: "topics.md" },
    related: ["/notes", "/resources", "/knowledge-hub"],
  },
  {
    slug: "/contacts",
    title: "Contacts",
    description:
      "Track contacts, roles, linked work, interaction logs and follow-up intervals in SophionOS.",
    section: "relationships",
    icon: "users",
    source: { kind: "file", file: "contacts.md" },
    related: ["/dashboard", "/projects", "/tasks", "/mcp"],
  },
  {
    slug: "/context-network",
    title: "Context Network",
    description:
      "Explore the SophionOS context network map and list to see how records connect.",
    section: "relationships",
    icon: "network",
    source: { kind: "file", file: "context-network.md" },
    related: ["/dashboard", "/contacts", "/notes", "/topics", "/mcp"],
  },
  {
    slug: "/mcp",
    title: "MCP Overview",
    description:
      "Overview of the SophionOS MCP server: how external AI assistants connect to your SophionOS data and what they can do.",
    section: "ai",
    icon: "plug",
    source: { kind: "mcp", page: "overview" },
    related: ["/mcp/setup", "/mcp/tools", "/mcp/permissions", "/mcp/workflows"],
  },
  {
    slug: "/mcp/setup",
    title: "Installation & Setup",
    description:
      "Install and connect the SophionOS MCP server in Claude Desktop, Claude Code, Cursor, Codex, Antigravity, OpenCode or a generic client.",
    section: "ai",
    icon: "terminal",
    source: { kind: "mcp", page: "setup" },
    related: ["/mcp", "/mcp/permissions", "/mcp/troubleshooting"],
  },
  {
    slug: "/mcp/tools",
    title: "Tools Reference",
    description:
      "Reference for all 73 SophionOS MCP tool definitions, with access levels, parameters, example inputs and filters.",
    section: "ai",
    icon: "wrench",
    source: { kind: "mcp", page: "tools" },
    related: ["/mcp/permissions", "/mcp/workflows", "/mcp/setup"],
  },
  {
    slug: "/mcp/permissions",
    title: "Access & Permissions",
    description:
      "How SophionOS MCP access levels work: read-only, limited write, full write, restricted bulk tools, API keys and revocation.",
    section: "ai",
    icon: "key",
    source: { kind: "mcp", page: "permissions" },
    related: ["/mcp", "/mcp/tools", "/settings"],
  },
  {
    slug: "/mcp/workflows",
    title: "Examples & Workflows",
    description:
      "MCP workflows and examples for SophionOS: daily planning, resuming a task in another client, handoffs and decisions.",
    section: "ai",
    icon: "flow",
    source: { kind: "mcp", page: "workflows" },
    related: ["/mcp/tools", "/notes", "/tasks", "/mcp/permissions"],
  },
  {
    slug: "/mcp/troubleshooting",
    title: "Troubleshooting",
    description:
      "Fix common SophionOS MCP connection, permission, validation, conflict and rate-limit errors.",
    section: "ai",
    icon: "lifebuoy",
    source: { kind: "mcp", page: "troubleshooting" },
    related: ["/mcp/setup", "/mcp/permissions", "/settings"],
  },
  {
    slug: "/settings",
    title: "Settings",
    description:
      "Manage your SophionOS account, preferences, AI access, API keys, AI providers and integrations in Settings.",
    section: "settings",
    icon: "sliders",
    source: { kind: "file", file: "settings.md" },
    related: ["/notifications", "/mcp/permissions", "/mcp/setup"],
  },
  {
    slug: "/notifications",
    title: "Notifications & Briefs",
    description:
      "Set up SophionOS email briefs: morning briefing, evening review, weekly digest and optional AI summaries.",
    section: "settings",
    icon: "bell",
    source: { kind: "file", file: "notifications.md" },
    related: ["/settings", "/dashboard"],
  },
];

export const ROUTE_MAP: Record<string, DocRoute> = Object.fromEntries(
  ROUTES.map((r) => [r.slug, r]),
);

export function getRoute(slug: string): DocRoute {
  const route = ROUTE_MAP[slug];
  if (!route) throw new Error(`Unknown docs route: ${slug}`);
  return route;
}

/** Map a source markdown filename to its public route. */
export const FILE_ROUTES: Record<string, RouteSlug> = {
  "overview.md": "/",
  "onboarding.md": "/getting-started",
  "core-concepts.md": "/core-concepts",
  "dashboard.md": "/dashboard",
  "my-day.md": "/my-day",
  "inbox.md": "/inbox",
  "command-palette.md": "/command-palette",
  "areas.md": "/areas",
  "goals.md": "/goals",
  "projects.md": "/projects",
  "tasks.md": "/tasks",
  "knowledge-hub.md": "/knowledge-hub",
  "notes.md": "/notes",
  "resources.md": "/resources",
  "topics.md": "/topics",
  "contacts.md": "/contacts",
  "context-network.md": "/context-network",
  "mcp-tools.md": "/mcp",
  "settings.md": "/settings",
  "notifications.md": "/notifications",
};

/** Headings that live on a different MCP sub-page after the split. */
export const MCP_ANCHOR_ROUTES: Record<string, string> = {
  "#connect-a-client": "/mcp/setup",
  "#what-each-key-can-do": "/mcp/permissions",
  "#three-workflows-to-try": "/mcp/workflows",
  "#worked-example--resume-a-signup-review": "/mcp/workflows",
  "#how-to-read-the-catalog": "/mcp/tools",
  "#daily-views-and-lookup": "/mcp/tools",
  "#areas": "/mcp/tools",
  "#goals": "/mcp/tools",
  "#projects": "/mcp/tools",
  "#tasks": "/mcp/tools",
  "#handoffs-and-decisions": "/mcp/tools",
  "#notes-and-notebooks": "/mcp/tools",
  "#resources": "/mcp/tools",
  "#topics": "/mcp/tools",
  "#contacts": "/mcp/tools",
  "#links": "/mcp/tools",
  "#archive-and-restore": "/mcp/tools",
  "#bulk-operations": "/mcp/tools",
  "#when-a-call-fails": "/mcp/troubleshooting",
};

export function routesBySection(section: SectionId): DocRoute[] {
  return ROUTES.filter((r) => r.section === section);
}

export function routeHref(slug: string, hash?: string): string {
  return hash ? `${slug}#${hash}` : slug;
}

export function getAdjacent(slug: string): {
  prev: DocRoute | null;
  next: DocRoute | null;
} {
  const idx = ROUTES.findIndex((r) => r.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ROUTES[idx - 1] : null,
    next: idx < ROUTES.length - 1 ? ROUTES[idx + 1] : null,
  };
}

export function breadcrumbsFor(slug: string): { label: string; href?: string }[] {
  const route = getRoute(slug);
  const section = SECTIONS.find((s) => s.id === route.section);
  const crumbs: { label: string; href?: string }[] = [
    { label: "Docs", href: "/" },
  ];
  if (section && slug !== "/") crumbs.push({ label: section.label });
  if (slug !== "/") crumbs.push({ label: route.title });
  return crumbs;
}
