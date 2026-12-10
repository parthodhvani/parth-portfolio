import type { CapabilityGroup, ProcessStep } from "./types";

export const capabilityGroups: CapabilityGroup[] = [
  {
    title: "Application backends",
    summary: "Server-side PHP that owns the data and the business rules.",
    items: [
      {
        title: "Custom PHP development",
        description: "Framework-free PHP where it fits, structured with MVC and OOP.",
        evidence: ["php-news-app", "ets-transport-management"],
      },
      {
        title: "Laravel applications",
        description: "Controllers, models, jobs and APIs for integration-heavy products.",
        evidence: ["docu-seal", "star-education", "multi-vendor-order-fulfillment"],
      },
      {
        title: "REST API development",
        description: "Authenticated endpoints in Laravel and the WordPress REST API.",
        evidence: ["docu-seal", "winmedia-glee", "agenda-book-shop"],
      },
      {
        title: "Database-driven functionality",
        description: "MySQL schemas, relationships and complex queries behind features.",
        evidence: ["ets-transport-management", "star-education"],
      },
    ],
  },
  {
    title: "CMS engineering",
    summary: "WordPress as an application platform, not just a page builder.",
    items: [
      {
        title: "WordPress backend development",
        description: "Custom themes and plugins built from scratch in PHP.",
        evidence: ["ilm-papers", "prixoma", "jims-laundry"],
      },
      {
        title: "Custom post types and ACF",
        description: "Structured content models editors can manage without code.",
        evidence: ["prixoma", "nmims-wordpress"],
      },
      {
        title: "CMS architecture",
        description: "Content structure, multilingual setups and custom plugin functionality.",
        evidence: ["prixoma"],
      },
      {
        title: "Headless CMS",
        description: "WordPress serving content to React and Next.js through custom APIs.",
        evidence: ["winmedia-glee"],
      },
    ],
  },
  {
    title: "Commerce and integrations",
    summary: "Moving orders, customers and events reliably between platforms.",
    items: [
      {
        title: "Shopify integrations",
        description: "Products, orders, customers and storefront data synced with Laravel.",
        evidence: ["agenda-book-shop", "eushphera"],
      },
      {
        title: "Webhook handling",
        description: "Receiving, storing and acting on Shopify and third-party webhooks.",
        evidence: ["multi-vendor-order-fulfillment"],
      },
      {
        title: "E-commerce customisation",
        description: "WooCommerce checkout, payments, admin tools and document generation.",
        evidence: ["ilm-papers"],
      },
      {
        title: "Third-party API integrations",
        description: "Klaviyo, Rye and other services connected with secure API calls.",
        evidence: ["eushphera", "multi-vendor-order-fulfillment"],
      },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Understand the requirement",
    description:
      "Read the brief, the existing code and the data before writing anything, and ask about edge cases early.",
  },
  {
    title: "Plan the data and the flow",
    description:
      "Decide where each piece of data lives, which endpoints are needed and what can fail.",
  },
  {
    title: "Build the backend",
    description:
      "Implement in Laravel or WordPress, following the conventions the project already uses.",
  },
  {
    title: "Integrate services",
    description:
      "Connect Shopify, Klaviyo, payment gateways or headless frontends through their APIs and webhooks.",
  },
  {
    title: "Test and troubleshoot",
    description: "Run the flows end to end, debug against real responses and fix what breaks.",
  },
  {
    title: "Deliver maintainable code",
    description:
      "Readable structure and clear notes, so the next developer can pick it up quickly.",
  },
];
