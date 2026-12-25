import type { Metadata } from "next";
import Link from "next/link";
import { LANDING_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="doc-grid no-toc">
      <div className="doc-main">
        <div className="not-found">
          <p className="not-found-code">/404</p>
          <h1>This documentation page does not exist.</h1>
          <p>
            The link may be old, or the page may have moved. Try search, or
            start again from the documentation home.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="btn btn-primary">
              Documentation home
            </Link>
            <Link href="/mcp/tools" className="btn">
              MCP tools reference
            </Link>
            <a href={LANDING_URL} className="btn">
              sophionos.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
