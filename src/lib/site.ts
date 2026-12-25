/**
 * Single source of truth for canonical origins used by the docs site.
 * The docs live at their own subdomain root (https://docs.sophionos.com/).
 */
export const SITE_URL = "https://docs.sophionos.com";
export const LANDING_URL = "https://sophionos.com";
export const APP_URL = "https://app.sophionos.com";

export const SITE_NAME = "SophionOS Documentation";

export const DEFAULT_TITLE =
  "SophionOS Documentation - Connected context for AI-assisted work";

export const DEFAULT_DESCRIPTION =
  "Documentation for SophionOS: plan work with areas, goals, projects and tasks, build a knowledge base, track relationships, and connect AI assistants through the MCP server.";

export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "SophionOS",
};

/** Public routes, in sidebar order, for sitemap and llms.txt. */
export const ALL_ROUTES = [
  "/",
  "/getting-started",
  "/core-concepts",
  "/dashboard",
  "/my-day",
  "/inbox",
  "/command-palette",
  "/areas",
  "/goals",
  "/projects",
  "/tasks",
  "/knowledge-hub",
  "/notes",
  "/resources",
  "/topics",
  "/contacts",
  "/context-network",
  "/mcp",
  "/mcp/setup",
  "/mcp/tools",
  "/mcp/permissions",
  "/mcp/workflows",
  "/mcp/troubleshooting",
  "/settings",
  "/notifications",
] as const;

export type RouteSlug = (typeof ALL_ROUTES)[number];

export function absoluteUrl(pathname: string): string {
  if (pathname === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${pathname}`;
}
