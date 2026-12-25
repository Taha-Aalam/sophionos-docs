import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Static export: the docs site is a set of flat HTML files that can be
  // served from any static host (GitHub Pages for docs.sophionos.com).
  // It builds and deploys independently of the landing page.
  output: "export",
  images: { unoptimized: true },
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
  allowedDevOrigins: ["docs.sophionos.com", "localhost", "127.0.0.1"],
};

export default nextConfig;
