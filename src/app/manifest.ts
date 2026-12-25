import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SophionOS Documentation",
    short_name: "SophionOS Docs",
    description:
      "Documentation for SophionOS: plan work, build a knowledge base, track relationships and connect AI assistants through MCP.",
    start_url: "/",
    display: "standalone",
    // Brand values mirrored from src/theme/tokens.css.
    background_color: "#0e0e10",
    theme_color: "#0e0e10",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
