import type { Metadata } from "next";
import { profile } from "@/data/profile";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl =
  configuredOrigin && !configuredOrigin.includes(".example")
    ? configuredOrigin.replace(/\/$/, "")
    : vercelHost
      ? `https://${vercelHost}`
      : "http://localhost:3000";
export const indexable =
  siteUrl.startsWith("https://") && process.env.VERCEL_ENV !== "preview";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: profile.alias,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${profile.name} / ${profile.alias} — Software engineering, frontend development and research`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
