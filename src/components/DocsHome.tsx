import Link from "next/link";
import { getPageContent } from "@/lib/content";
import { ROUTES } from "@/lib/nav";
import { Icon } from "./icons";
import { ContextModelDiagram } from "./diagrams";
import { SearchTrigger } from "./SearchTrigger";

const QUICK_START: {
  title: string;
  description: string;
  href: string;
  icon: Parameters<typeof Icon>[0]["name"];
}[] = [
  {
    title: "Get started with SophionOS",
    description: "Set up your workspace and create your first connected plan.",
    href: "/getting-started",
    icon: "compass",
  },
  {
    title: "Plan and manage your work",
    description: "Understand areas, goals, projects and tasks.",
    href: "/core-concepts",
    icon: "layers",
  },
  {
    title: "Build your knowledge base",
    description: "Organize notes, resources, notebooks and topics.",
    href: "/knowledge-hub",
    icon: "books",
  },
  {
    title: "Manage relationships",
    description: "Track contacts, interactions and follow-ups.",
    href: "/contacts",
    icon: "users",
  },
  {
    title: "Connect your AI assistant",
    description: "Set up the MCP server and explore its tools.",
    href: "/mcp",
    icon: "plug",
  },
];

const WORKFLOWS: { title: string; href: string }[] = [
  { title: "Planning your day", href: "/my-day" },
  { title: "Organizing your Inbox", href: "/inbox" },
  { title: "Tracking progress toward a goal", href: "/goals" },
  { title: "Building a research collection", href: "/topics" },
  { title: "Following up with contacts", href: "/contacts" },
  { title: "Connecting an AI assistant", href: "/mcp/setup" },
  { title: "Continuing work across AI conversations", href: "/mcp/workflows" },
];

export function DocsHome() {
  const overview = getPageContent("/");
  const modules = ROUTES.filter((route) => route.section !== "getting-started");

  return (
    <div className="doc-grid home">
      <div className="doc-main">
        <section className="home-hero">
          <p className="eyebrow">SophionOS · Documentation</p>
          <h1 className="home-title">
            SophionOS <span className="accent">Documentation</span>
          </h1>
          <div
            className="doc-content home-lede"
            dangerouslySetInnerHTML={{ __html: overview.html }}
          />
          <SearchTrigger variant="hero" />
        </section>

        <section className="home-section" aria-labelledby="quick-start">
          <div className="home-section-head">
            <h2 className="home-section-title" id="quick-start">
              Quick-start paths
            </h2>
            <p className="home-section-desc">
              Choose the path that matches what you want to do next.
            </p>
          </div>
          <div className="quick-grid">
            {QUICK_START.map((item) => (
              <Link key={item.href} href={item.href} className="quick-card">
                <span className="quick-card-top">
                  <Icon name={item.icon} size={17} />
                  <span className="quick-card-title">{item.title}</span>
                </span>
                <span className="quick-card-desc">{item.description}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-section" aria-labelledby="explore-modules">
          <div className="home-section-head">
            <h2 className="home-section-title" id="explore-modules">
              Explore the modules
            </h2>
            <p className="home-section-desc">
              Every module has its own guide: what it is for, how to use it,
              how it connects to other records and which MCP tools support it.
            </p>
          </div>
          <div className="module-grid">
            {modules.map((route) => (
              <Link
                key={route.slug}
                href={route.slug}
                className="module-card"
              >
                <Icon name={route.icon} size={16} />
                <span>
                  <span className="module-card-title">
                    {route.heading ?? route.title}
                  </span>
                  <span className="module-card-desc block">
                    {route.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-section" aria-labelledby="connects">
          <div className="home-section-head">
            <h2 className="home-section-title" id="connects">
              Understand how everything connects
            </h2>
            <p className="home-section-desc">
              SophionOS keeps one set of records. A task, note or contact can
              hold several relationships, and authorized AI assistants work on
              that same connected context.
            </p>
          </div>
          <ContextModelDiagram />
        </section>

        <section className="home-section" aria-labelledby="popular-workflows">
          <div className="home-section-head">
            <h2 className="home-section-title" id="popular-workflows">
              Popular workflows
            </h2>
            <p className="home-section-desc">
              Practical entry points into the guides.
            </p>
          </div>
          <div className="workflow-list">
            {WORKFLOWS.map((item) => (
              <Link key={item.href} href={item.href} className="workflow-item">
                <span>{item.title}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
