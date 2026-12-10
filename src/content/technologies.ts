import type { ExperienceLevel, TechCategory, Technology } from "./types";

export const techCategories: { id: TechCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend" },
  { id: "cms", label: "CMS & E-commerce" },
  { id: "frontend", label: "Frontend" },
  { id: "integrations", label: "Integrations" },
  { id: "tools", label: "Tools" },
];

export const experienceLevels: Record<ExperienceLevel, { label: string; description: string }> = {
  professional: {
    label: "Professional",
    description: "Used in a paid development role.",
  },
  project: {
    label: "Project",
    description: "Used to deliver one or more of the projects on this site.",
  },
  working: {
    label: "Working knowledge",
    description: "Comfortable with it; less documented production use.",
  },
};

export const technologies: Technology[] = [
  // Backend
  {
    name: "PHP",
    category: "backend",
    icon: "php",
    description: "Primary language across every role, from WordPress backends to Laravel services.",
    level: "professional",
  },
  {
    name: "Core PHP",
    category: "backend",
    icon: "code",
    description: "Framework-free PHP, including an MVC news application built from scratch.",
    level: "professional",
  },
  {
    name: "Laravel",
    category: "backend",
    icon: "laravel",
    description:
      "APIs, webhook handlers and integration backends for e-commerce and education projects.",
    level: "professional",
  },
  {
    name: "Object-Oriented Programming",
    category: "backend",
    icon: "boxes",
    description:
      "Classes, interfaces and service structure in Laravel and custom WordPress plugins.",
    level: "professional",
  },
  {
    name: "REST APIs",
    category: "backend",
    icon: "api",
    description: "Designing and building REST endpoints in Laravel and the WordPress REST API.",
    level: "professional",
  },
  {
    name: "MySQL",
    category: "backend",
    icon: "database",
    description:
      "Schema design, relational data and complex queries behind database-driven features.",
    level: "professional",
  },

  // CMS & E-commerce
  {
    name: "WordPress",
    category: "cms",
    icon: "wordpress",
    description: "Custom themes, plugins, admin features and headless REST backends.",
    level: "professional",
  },
  {
    name: "WooCommerce",
    category: "cms",
    icon: "cart",
    description: "Cart and checkout customisation, payment integration and order tooling.",
    level: "project",
  },
  {
    name: "Shopify",
    category: "cms",
    icon: "shopify",
    description: "Store data, orders and customer events connected to Laravel backends.",
    level: "project",
  },
  {
    name: "Advanced Custom Fields",
    category: "cms",
    icon: "fields",
    description: "Structured, editable content models for custom WordPress themes.",
    level: "project",
  },
  {
    name: "Elementor",
    category: "cms",
    icon: "elementor",
    description: "Page-builder sites extended with ACF and PHP customisation.",
    level: "project",
  },
  {
    name: "Wix",
    category: "cms",
    icon: "wix",
    description: "Familiar with Wix site setup and content management.",
    level: "working",
  },

  // Frontend
  {
    name: "HTML5",
    category: "frontend",
    icon: "html5",
    description: "Semantic markup for custom WordPress themes and PHP templates.",
    level: "professional",
  },
  {
    name: "CSS3",
    category: "frontend",
    icon: "css",
    description: "Responsive layouts and theme styling.",
    level: "professional",
  },
  {
    name: "JavaScript",
    category: "frontend",
    icon: "javascript",
    description: "Custom form behaviour, interactivity and front-end logic.",
    level: "project",
  },
  {
    name: "jQuery",
    category: "frontend",
    icon: "jquery",
    description: "AJAX requests and DOM behaviour in WordPress themes and plugins.",
    level: "working",
  },
  {
    name: "React",
    category: "frontend",
    icon: "react",
    description: "Frontends consuming custom WordPress REST APIs in a headless setup.",
    level: "project",
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: "nextjs",
    description: "Headless WordPress frontends fed by backend APIs.",
    level: "project",
  },
  {
    name: "Bootstrap",
    category: "frontend",
    icon: "bootstrap",
    description: "Responsive grids and components for PHP and WordPress builds.",
    level: "working",
  },
  {
    name: "Angular",
    category: "frontend",
    icon: "angular",
    description: "Frontend that consumed the Laravel APIs of an education platform.",
    level: "working",
  },

  // Integrations
  {
    name: "REST API integrations",
    category: "integrations",
    icon: "plug",
    description: "Connecting applications to external services with authenticated API calls.",
    level: "professional",
  },
  {
    name: "Shopify API",
    category: "integrations",
    icon: "shopify",
    description: "Syncing products, orders, customers and storefront data into Laravel.",
    level: "project",
  },
  {
    name: "Shopify Webhooks",
    category: "integrations",
    icon: "webhook",
    description: "Capturing order events and processing them in backend workflows.",
    level: "project",
  },
  {
    name: "Klaviyo API",
    category: "integrations",
    icon: "mail",
    description: "Sending store page data, customer events and profiles for marketing automation.",
    level: "project",
  },
  {
    name: "Third-party APIs",
    category: "integrations",
    icon: "workflow",
    description: "Vendor and fulfilment services such as the Rye API, including their webhooks.",
    level: "project",
  },
  {
    name: "Headless CMS",
    category: "integrations",
    icon: "layers",
    description: "WordPress as a content API for React and Next.js frontends.",
    level: "project",
  },

  // Tools
  {
    name: "Git",
    category: "tools",
    icon: "git",
    description: "Version control, branching and day-to-day collaboration.",
    level: "project",
  },
  {
    name: "GitHub",
    category: "tools",
    icon: "github",
    description: "Hosting repositories and project documentation.",
    level: "project",
  },
];
