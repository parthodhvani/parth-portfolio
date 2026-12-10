import { DEFAULT_SITE_URL, profile } from "@/content/profile";
import { enabledSocialLinks } from "@/content/social-links";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

export const SITE_NAME = `${profile.name} — ${profile.title}`;

export const DEFAULT_DESCRIPTION =
  "Parth Odhavani is a PHP backend developer in Ahmedabad, India, building Laravel applications, WordPress and WooCommerce backends, Shopify integrations and REST APIs.";

export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Shared Open Graph, Twitter and canonical tags for a page. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: profile.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${profile.name}, ${profile.title}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Government Engineering College, Patan",
  },
  knowsAbout: [
    "PHP",
    "Laravel",
    "WordPress",
    "WooCommerce",
    "Shopify",
    "REST APIs",
    "MySQL",
    "Headless CMS",
  ],
  sameAs: enabledSocialLinks.map((link) => link.href),
};
