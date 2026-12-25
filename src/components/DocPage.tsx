import type { ReactNode } from "react";
import Link from "next/link";
import type { RouteSlug } from "@/lib/site";
import { SITE_URL } from "@/lib/site";
import { breadcrumbsFor, getAdjacent, getRoute } from "@/lib/nav";
import { getPageContent } from "@/lib/content";
import type { TocItem } from "@/lib/markdown";
import { TocDesktop, TocMobile } from "./Toc";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function DocPage({
  slug,
  children,
  tocOverride,
}: {
  slug: RouteSlug;
  children?: ReactNode;
  tocOverride?: TocItem[];
}) {
  const content = getPageContent(slug);
  const route = content.route;
  const heading = route.heading ?? route.title;
  const toc = tocOverride ?? content.toc;
  const { prev, next } = getAdjacent(slug);
  const crumbs = breadcrumbsFor(slug);
  const related = route.related.map((r) => getRoute(r));
  const hasToc = toc.length > 0;
  const url = slug === "/" ? `${SITE_URL}/` : `${SITE_URL}${slug}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href
        ? {
            item:
              crumb.href === "/"
                ? `${SITE_URL}/`
                : `${SITE_URL}${crumb.href}`,
          }
        : {}),
    })),
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: heading,
    description: route.description,
    url,
    mainEntityOfPage: url,
    isPartOf: {
      "@type": "WebSite",
      name: "SophionOS Documentation",
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: "SophionOS",
      url: "https://sophionos.com",
    },
  };

  return (
    <div className={`doc-grid${hasToc ? "" : " no-toc"}`}>
      <div className="doc-main">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <span className="sep" aria-hidden="true">
                  /
                </span>
              )}
              {crumb.href ? (
                <Link href={crumb.href}>{crumb.label}</Link>
              ) : (
                <span className="current" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {hasToc && <TocMobile items={toc} />}

        <header className="page-head">
          <h1 className="page-title">{heading}</h1>
          <p className="page-desc">{route.description}</p>
        </header>

        <article
          className="doc-content"
          dangerouslySetInnerHTML={{ __html: content.html }}
        />

        {children}

        {related.length > 0 && (
          <section className="page-section" aria-labelledby="related-title">
            <h2 className="page-section-title" id="related-title">
              Related documentation
            </h2>
            <div className="related-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className="related-card"
                >
                  <span className="related-card-title">
                    {item.heading ?? item.title}
                  </span>
                  <span className="related-card-desc">{item.description}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav className="prev-next" aria-label="Previous and next pages">
          {prev ? (
            <Link href={prev.slug}>
              <span className="dir">← Previous</span>
              <span className="title">{prev.title}</span>
            </Link>
          ) : (
            <span className="spacer" />
          )}
          {next ? (
            <Link href={next.slug} className="next">
              <span className="dir">Next →</span>
              <span className="title">{next.title}</span>
            </Link>
          ) : (
            <span className="spacer" />
          )}
        </nav>

        <JsonLd data={breadcrumbJsonLd} />
        <JsonLd data={articleJsonLd} />
      </div>

      {hasToc && <TocDesktop items={toc} />}
    </div>
  );
}
