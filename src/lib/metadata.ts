import type { Metadata } from "next";
import { getRoute } from "./nav";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "./site";

export function pageMetadata(slug: string): Metadata {
  const route = getRoute(slug);
  const heading = route.heading ?? route.title;
  const isHome = slug === "/";
  const fullTitle = isHome ? DEFAULT_TITLE : `${heading} | SophionOS Docs`;
  const url = isHome ? `${SITE_URL}/` : `${SITE_URL}${slug}`;
  return {
    title: isHome ? { absolute: DEFAULT_TITLE } : heading,
    description: isHome ? DEFAULT_DESCRIPTION : route.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: isHome ? DEFAULT_DESCRIPTION : route.description,
      url,
      siteName: SITE_NAME,
      type: "article",
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: isHome ? DEFAULT_DESCRIPTION : route.description,
      images: [OG_IMAGE.url],
    },
  };
}
