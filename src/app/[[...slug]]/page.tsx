import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_ROUTES } from "@/lib/site";
import { ROUTE_MAP } from "@/lib/nav";
import { pageMetadata } from "@/lib/metadata";
import { getPageContent } from "@/lib/content";
import { getMcpDoc } from "@/lib/mcp";
import { getClientConfigTabs } from "@/lib/client-configs";
import { DocsHome } from "@/components/DocsHome";
import { DocPage } from "@/components/DocPage";
import { PageVisuals } from "@/components/PageVisuals";
import { ConfigTabs } from "@/components/ConfigTabs";
import { ToolExplorer } from "@/components/ToolExplorer";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ROUTES.map((route) => ({
    slug: route === "/" ? [] : route.slice(1).split("/"),
  }));
}

type PageProps = { params: Promise<{ slug?: string[] }> };

function pathFrom(params: { slug?: string[] }): string {
  return `/${(params.slug ?? []).join("/")}`;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFrom({ slug });
  if (!ROUTE_MAP[path]) return {};
  return pageMetadata(path);
}

export default async function DocsRoute({ params }: PageProps) {
  const { slug } = await params;
  const path = pathFrom({ slug });
  const route = ROUTE_MAP[path];
  if (!route) notFound();

  if (route.slug === "/") {
    return <DocsHome />;
  }

  if (route.slug === "/mcp/tools") {
    const content = getPageContent("/mcp/tools");
    const doc = getMcpDoc();
    const toc = [
      ...content.toc,
      ...doc.categories.map((category) => ({
        id: category.id,
        text: category.title,
        level: 2 as const,
      })),
    ];
    return (
      <DocPage slug="/mcp/tools" tocOverride={toc}>
        <ToolExplorer />
      </DocPage>
    );
  }

  if (route.slug === "/mcp/setup") {
    const content = getPageContent("/mcp/setup");
    const toc = [
      ...content.toc,
      {
        id: "client-configuration",
        text: "Client configuration",
        level: 2 as const,
      },
    ];
    return (
      <DocPage slug="/mcp/setup" tocOverride={toc}>
        <section
          className="page-section"
          aria-labelledby="client-configuration"
        >
          <h2
            id="client-configuration"
            className="heading-with-anchor"
            style={{
              fontSize: "1.3rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
              marginBottom: "0.5rem",
              scrollMarginTop: "4.75rem",
            }}
          >
            Client configuration
          </h2>
          <p className="visual-guide-note">
            These examples follow each client&apos;s documented MCP
            configuration format. The SophionOS app also provides examples
            under Settings → MCP Server. Replace every placeholder locally.
          </p>
          <ConfigTabs tabs={getClientConfigTabs()} />
        </section>
      </DocPage>
    );
  }

  return (
    <DocPage slug={route.slug}>
      <PageVisuals slug={route.slug} />
    </DocPage>
  );
}
