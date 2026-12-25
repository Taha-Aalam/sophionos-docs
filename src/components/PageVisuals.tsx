import type { ReactNode } from "react";
import {
  AccessLevelDiagram,
  ContextNetworkDiagram,
  ContextModelDiagram,
  FollowUpDiagram,
  HandoffDiagram,
  HierarchyDiagram,
  InboxRoutingDiagram,
  McpArchitectureDiagram,
  MyDayDiagram,
  NotebookDiagram,
  ProgressDiagram,
  RecurrenceDiagram,
  SmartPriorityDiagram,
  TopicDiagram,
} from "./diagrams";

type Visual = { title: string; node: ReactNode };

const VISUALS: Record<string, Visual[]> = {
  "/getting-started": [
    {
      title: "From an outcome to a task",
      node: <HierarchyDiagram />,
    },
  ],
  "/core-concepts": [
    {
      title: "The planning path",
      node: <ContextModelDiagram />,
    },
    {
      title: "How progress is calculated",
      node: <ProgressDiagram />,
    },
  ],
  "/areas": [
    {
      title: "How an area connects to work",
      node: <HierarchyDiagram />,
    },
  ],
  "/goals": [
    {
      title: "Reading a goal percentage",
      node: <ProgressDiagram />,
    },
  ],
  "/projects": [
    {
      title: "Reading a project percentage",
      node: <ProgressDiagram />,
    },
  ],
  "/tasks": [
    {
      title: "Smart Priority scoring",
      node: <SmartPriorityDiagram />,
    },
    {
      title: "Task recurrence",
      node: <RecurrenceDiagram />,
    },
  ],
  "/my-day": [
    {
      title: "What appears in My Day",
      node: <MyDayDiagram />,
    },
  ],
  "/inbox": [
    {
      title: "Inbox processing rules",
      node: <InboxRoutingDiagram />,
    },
  ],
  "/notes": [
    {
      title: "Notebooks, topics and one note",
      node: <NotebookDiagram />,
    },
  ],
  "/topics": [
    {
      title: "How a topic connects material",
      node: <TopicDiagram />,
    },
  ],
  "/contacts": [
    {
      title: "Follow-up tracking",
      node: <FollowUpDiagram />,
    },
  ],
  "/context-network": [
    {
      title: "The context network",
      node: <ContextNetworkDiagram />,
    },
  ],
  "/settings": [
    {
      title: "API key permission levels",
      node: <AccessLevelDiagram />,
    },
  ],
  "/mcp": [
    {
      title: "How the MCP connection works",
      node: <McpArchitectureDiagram />,
    },
  ],
  "/mcp/permissions": [
    {
      title: "API key permission levels",
      node: <AccessLevelDiagram />,
    },
  ],
  "/mcp/workflows": [
    {
      title: "Handing work between assistants",
      node: <HandoffDiagram />,
    },
  ],
};

export function PageVisuals({ slug }: { slug: string }) {
  const visuals = VISUALS[slug];
  if (!visuals) return null;
  return (
    <section className="visual-guide" aria-label="Visual guide">
      <h2 className="visual-guide-title">Visual guide</h2>
      <p className="visual-guide-note">
        Diagrams simplify the behavior described above. Text in the guide is
        the source of truth.
      </p>
      {visuals.map((visual) => (
        <div key={visual.title}>
          <h3
            className="visual-guide-title"
            style={{ fontSize: "0.98rem", marginTop: "1.4rem" }}
          >
            {visual.title}
          </h3>
          {visual.node}
        </div>
      ))}
    </section>
  );
}
