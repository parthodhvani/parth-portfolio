import type { Project, ProjectCategory } from "./types";

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "laravel", label: "Laravel" },
  { id: "wordpress", label: "WordPress" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "integrations", label: "Integrations" },
  { id: "php", label: "Core PHP" },
];

/**
 * Order matters: featured projects appear in this order, and the index lists every project in this order.
 * Only document what is verified (resumes, project docs, the previous portfolio).
 */
export const projects: Project[] = [
  {
    slug: "multi-vendor-order-fulfillment",
    title: "Multi-Vendor Order Fulfillment",
    type: "E-commerce order automation",
    summary:
      "A Laravel service that captures Shopify orders by webhook, splits them per vendor, places each vendor's order through the Rye API and syncs tracking back to Shopify.",
    categories: ["laravel", "ecommerce", "integrations"],
    stack: ["Laravel", "PHP", "MySQL", "Shopify Webhooks", "Rye API", "REST API"],
    featured: true,
    caseStudy: true,
    overview:
      "Orders placed in a Shopify store could contain products from several vendors, each fulfilled through a third-party service. The backend needed to receive every order, break it into vendor-specific orders, place those with the fulfilment provider and report progress back to the store, without manual steps in between.",
    highlights: [
      "Shopify order webhooks capture new store orders and persist the order data in MySQL.",
      "Splitting logic groups line items by vendor and creates a separate cart and order in Rye for each vendor.",
      "Rye APIs place the vendor-wise orders and hand them to third-party fulfilment.",
      "Rye webhooks return order IDs and tracking details, which update fulfilment and tracking status in Shopify.",
    ],
    contribution: [
      "Implemented the order webhooks and the database storage for incoming orders.",
      "Built the logic that splits multi-vendor orders into per-vendor carts and orders.",
      "Integrated the Rye APIs for vendor-wise ordering and processed Rye's webhooks to sync tracking back to Shopify.",
    ],
    flow: {
      title: "Order lifecycle",
      steps: [
        {
          label: "Shopify store",
          detail: "Customer places an order",
          kind: "source",
          icon: "shopify",
        },
        {
          label: "Order webhook",
          detail: "Laravel receives and stores it",
          kind: "service",
          icon: "webhook",
        },
        {
          label: "Vendor split",
          detail: "Line items grouped per vendor",
          kind: "store",
          icon: "laravel",
        },
        { label: "Rye API", detail: "Cart and order per vendor", kind: "target", icon: "workflow" },
        {
          label: "Tracking sync",
          detail: "Rye webhooks update Shopify",
          kind: "source",
          icon: "truck",
        },
      ],
    },
  },
  {
    slug: "winmedia-glee",
    title: "Winmedia & Glee",
    type: "Headless WordPress",
    summary:
      "WordPress backends and custom REST APIs serving content to React and Next.js frontends in a headless architecture.",
    categories: ["wordpress", "integrations"],
    stack: ["WordPress", "PHP", "REST API", "React", "Next.js", "MySQL"],
    featured: true,
    caseStudy: true,
    overview:
      "Two sites where WordPress stays the editing experience but no longer renders the pages. React and Next.js frontends request content over HTTP, so the backend had to expose the right data, in the right shape, through APIs that stay fast and secure.",
    highlights: [
      "WordPress backend configured to support a headless architecture for React and Next.js frontends.",
      "Custom REST API endpoints that expose WordPress data securely and efficiently.",
      "Backend logic and data structures shaped for clean integration with the headless frontends.",
      "API performance tuned for scalable, maintainable delivery of dynamic content.",
    ],
    contribution: [
      "Worked on the WordPress backend side of the headless setup.",
      "Designed and developed the custom REST API endpoints.",
      "Implemented the backend logic and data structures the frontends consume, and optimised API performance.",
    ],
    flow: {
      title: "Content delivery",
      steps: [
        {
          label: "WordPress admin",
          detail: "Editors manage content",
          kind: "source",
          icon: "wordpress",
        },
        {
          label: "Custom REST API",
          detail: "Shaped, secured endpoints",
          kind: "service",
          icon: "api",
        },
        { label: "MySQL", detail: "WordPress data store", kind: "store", icon: "database" },
        {
          label: "React / Next.js",
          detail: "Headless frontends render it",
          kind: "target",
          icon: "nextjs",
        },
      ],
    },
  },
  {
    slug: "ilm-papers",
    title: "ILM Papers",
    type: "WooCommerce store",
    summary:
      "A WooCommerce store with custom plugins for automatic PDF generation, a custom admin dashboard and an optimised checkout.",
    categories: ["wordpress", "ecommerce"],
    stack: ["WordPress", "PHP", "WooCommerce", "MySQL"],
    featured: true,
    caseStudy: true,
    overview:
      "An online store built on WooCommerce that needed more than a standard catalogue: documents generated from customer data, an admin view tailored to the business, and a purchase flow without friction.",
    highlights: [
      "Custom WordPress plugins that generate PDFs automatically from dynamic user data.",
      "A custom admin dashboard for managing content, users and orders.",
      "Cart and checkout flow optimised for a smooth purchase experience.",
      "Secure payment methods integrated, with performance and usability improvements across the store.",
    ],
    contribution: [
      "Developed the custom PDF-generation plugins.",
      "Built the custom admin dashboard.",
      "Optimised cart and checkout and integrated the payment methods.",
    ],
    flow: {
      title: "Store modules",
      layout: "modules",
      steps: [
        {
          label: "Customer data",
          detail: "Captured through the store",
          kind: "source",
          icon: "fields",
        },
        {
          label: "PDF plugin",
          detail: "Generates documents automatically",
          kind: "service",
          icon: "file",
        },
        {
          label: "Admin dashboard",
          detail: "Content, users and orders",
          kind: "store",
          icon: "dashboard",
        },
        { label: "Checkout", detail: "Cart, checkout and payments", kind: "target", icon: "cart" },
      ],
    },
  },
  {
    slug: "docu-seal",
    title: "Docu Seal",
    type: "E-signature platform",
    summary:
      "A Laravel document-signing platform with template-based signing, database-driven fields, automated email delivery and a REST API.",
    categories: ["laravel"],
    stack: ["Laravel", "PHP", "MySQL", "REST API"],
    featured: true,
    caseStudy: true,
    overview:
      "Docu Seal is a document-signing platform built with Laravel as a cost-effective, customisable alternative to commercial e-signature tools. Documents are prepared from reusable templates, filled with data from the database, sent by email and tracked until they are signed.",
    highlights: [
      "Template-based signing: reusable templates with dynamic fields populated from the database.",
      "Automated email delivery with customisable subject and content.",
      "Status tracking for each document: sent, viewed and signed.",
      "A token-authenticated REST API so other applications can create templates and send documents.",
    ],
    contribution: [
      "Developed the platform in Laravel, including templates, database integration, email delivery and the REST API.",
    ],
    flow: {
      title: "Signing workflow",
      steps: [
        { label: "Template", detail: "Designed with placeholders", kind: "source", icon: "file" },
        {
          label: "Document",
          detail: "Filled with database values",
          kind: "service",
          icon: "database",
        },
        { label: "Email", detail: "Sent to the recipient", kind: "store", icon: "mail" },
        {
          label: "Signed",
          detail: "Status tracked to completion",
          kind: "target",
          icon: "signature",
        },
      ],
    },
    endpoints: [
      { method: "POST", path: "/api/templates", purpose: "Create a new template" },
      { method: "POST", path: "/api/documents", purpose: "Create and send a document for signing" },
      { method: "GET", path: "/api/documents/{id}", purpose: "Retrieve the status of a document" },
    ],
    requirements: ["PHP 7.3 or higher", "Composer", "Laravel 8.x or higher", "MySQL or PostgreSQL"],
    links: [
      { label: "Project docs", href: "https://parth0180.github.io/Docu_seal/", kind: "docs" },
      { label: "Source on GitHub", href: "https://github.com/parth0180/Docu_seal", kind: "source" },
      { label: "Demo video", href: "https://photos.app.goo.gl/iVaHJ7DrZRQCQbJX8", kind: "video" },
    ],
  },
  {
    slug: "eushphera",
    title: "Eushphera",
    type: "Shopify–Klaviyo integration",
    summary:
      "A Laravel integration that feeds Shopify storefront data and customer events into Klaviyo for marketing automation.",
    categories: ["laravel", "ecommerce", "integrations"],
    stack: ["Laravel", "PHP", "Shopify API", "Klaviyo API", "REST API"],
    caseStudy: true,
    overview:
      "Marketing automation in Klaviyo depends on knowing what shoppers do in the store. This integration connects a Shopify store to Klaviyo through a Laravel backend so that page data, customer events and user information arrive where the marketing flows can use them.",
    highlights: [
      "Shopify APIs fetch storefront and customer interaction data for frontend use.",
      "Klaviyo API integration sends Shopify page data, customer events and user information for marketing automation.",
      "Secure API endpoints keep store data in sync between Shopify and Klaviyo in real time.",
    ],
    contribution: [
      "Integrated the Shopify APIs and the Klaviyo API.",
      "Built the secure endpoints that sync store data between the two platforms.",
    ],
    flow: {
      title: "Event pipeline",
      steps: [
        {
          label: "Shopify store",
          detail: "Storefront and customer events",
          kind: "source",
          icon: "shopify",
        },
        {
          label: "Laravel endpoints",
          detail: "Secure sync layer",
          kind: "service",
          icon: "laravel",
        },
        { label: "Klaviyo", detail: "Profiles, events, automation", kind: "target", icon: "mail" },
      ],
    },
  },
  {
    slug: "agenda-book-shop",
    title: "Agenda Book Shop",
    type: "E-commerce integration",
    summary:
      "A Laravel application that syncs Shopify products, orders and customers through custom REST APIs with secure authentication.",
    categories: ["laravel", "ecommerce", "integrations"],
    stack: ["Laravel", "PHP", "Shopify API", "MySQL", "REST API"],
    caseStudy: true,
    overview:
      "A book shop running on Shopify needed its store data available inside a Laravel application, where it could be managed and updated automatically rather than by hand.",
    highlights: [
      "Shopify API integrations fetch and sync products, orders and customer data into Laravel.",
      "Laravel REST APIs manage shop data and automate updates.",
      "Real-time synchronisation with Shopify.",
      "Secure API authentication and optimised data handling.",
    ],
    contribution: [
      "Developed the Shopify API integrations and the Laravel REST APIs.",
      "Implemented the API authentication and data handling.",
    ],
    flow: {
      title: "Data sync",
      steps: [
        {
          label: "Shopify",
          detail: "Products, orders, customers",
          kind: "source",
          icon: "shopify",
        },
        {
          label: "Laravel REST API",
          detail: "Authenticated sync",
          kind: "service",
          icon: "laravel",
        },
        { label: "MySQL", detail: "Application data", kind: "store", icon: "database" },
      ],
    },
  },
  {
    slug: "star-education",
    title: "STAR-EDUCATION",
    type: "Education platform",
    summary:
      "The Laravel backend and REST APIs for a platform where users buy courses from different schools, filtered by year and category.",
    categories: ["laravel"],
    stack: ["Laravel", "PHP", "MySQL", "REST API", "Angular"],
    caseStudy: true,
    overview:
      "A course platform with an Angular frontend. The Laravel backend owns the data and business rules and exposes them through APIs: schools, courses, filtering and purchases.",
    highlights: [
      "Course browsing across schools with filtering by year and category.",
      "REST APIs that the Angular frontend consumes.",
      "Database design and interactions handled in Laravel.",
    ],
    contribution: [
      "Developed the Laravel backend.",
      "Created the APIs and managed database interactions for the Angular frontend.",
    ],
    flow: {
      title: "Request path",
      steps: [
        {
          label: "Angular app",
          detail: "Browse and filter courses",
          kind: "source",
          icon: "angular",
        },
        {
          label: "Laravel REST API",
          detail: "Filtering and purchase logic",
          kind: "service",
          icon: "laravel",
        },
        { label: "MySQL", detail: "Schools, courses, orders", kind: "store", icon: "database" },
      ],
    },
  },
  {
    slug: "php-news-app",
    title: "PHP News App",
    type: "Core PHP application",
    summary:
      "A news management system in core PHP with an MVC structure, authentication, post categories and admin user management.",
    categories: ["php"],
    stack: ["PHP", "JavaScript", "MySQL", "MVC"],
    caseStudy: true,
    overview:
      "A web platform for publishing and reading news, written in framework-free PHP. Readers browse categorised posts; administrators manage posts, categories and user accounts from a separate admin area.",
    highlights: [
      "Secure login and logout for user accounts.",
      "Posts organised by category for easier navigation.",
      "Admin-only post management: add, update and delete posts.",
      "Admin user management: view and update all users.",
    ],
    contribution: [
      "Built the application end to end: data model, MVC structure, admin area and public pages.",
    ],
    images: [
      {
        src: "/images/projects/php-news-app-admin-posts.webp",
        alt: "Admin 'All Posts' table listing posts with title, category, date, author and edit and delete actions",
        width: 1400,
        height: 558,
        caption: "Admin post management",
      },
      {
        src: "/images/projects/php-news-app-admin-users.webp",
        alt: "Admin 'All Users' table listing user accounts with edit and delete actions",
        width: 1400,
        height: 585,
        caption: "Admin user management",
      },
      {
        src: "/images/projects/php-news-app-login.webp",
        alt: "Admin login form with username and password fields",
        width: 436,
        height: 513,
        caption: "Admin login",
      },
    ],
    links: [
      { label: "Project docs", href: "https://parth0180.github.io/news-template/", kind: "docs" },
      {
        label: "Source on GitHub",
        href: "https://github.com/parth0180/news-template",
        kind: "source",
      },
    ],
  },
  {
    slug: "ets-transport-management",
    title: "ETS Transport Management System",
    type: "Logistics backend",
    summary:
      "The backend of a transport management system covering import and export, LR (lorry receipt) management and live vehicle tracking.",
    categories: ["php"],
    stack: ["PHP", "MySQL"],
    caseStudy: true,
    overview:
      "A transport management system for logistics operations. The backend brings consignment paperwork, import and export records and vehicle positions together in one system.",
    highlights: [
      "Import and export management.",
      "LR (lorry receipt) management.",
      "Live vehicle tracking.",
    ],
    contribution: [
      "Responsible for backend tasks and for writing the complex database queries behind them.",
    ],
    flow: {
      title: "System modules",
      layout: "modules",
      steps: [
        { label: "Import / export", detail: "Shipment records", kind: "source", icon: "globe" },
        { label: "LR management", detail: "Lorry receipts", kind: "service", icon: "file" },
        { label: "Vehicle tracking", detail: "Live positions", kind: "target", icon: "truck" },
      ],
    },
  },
  {
    slug: "prixoma",
    title: "Prixoma",
    type: "Multilingual WordPress site",
    summary:
      "A multilingual WordPress site built with Elementor, extended with ACF and PHP for dynamic content and custom plugins for project-specific features.",
    categories: ["wordpress"],
    stack: ["WordPress", "PHP", "ACF", "Elementor", "MySQL"],
    caseStudy: true,
    overview:
      "A WordPress site serving multiple languages and regions. Elementor handles layout; ACF and custom PHP make the content dynamic and manageable; custom plugins cover what core and existing plugins did not.",
    highlights: [
      "Multilingual setup supporting multiple languages and regions.",
      "Advanced customisation with ACF and PHP for dynamic, scalable content management.",
      "Custom plugins that extend core functionality for project-specific requirements.",
    ],
    contribution: [
      "Developed and customised the site.",
      "Implemented the ACF and PHP customisations and designed and developed the custom plugins.",
    ],
  },
  {
    slug: "rezolution-designs",
    title: "Rezolution Designs",
    type: "WordPress form engineering",
    summary:
      "Extensive Gravity Forms customisation on WordPress: dynamic field behaviour, prefixed numbering and custom JavaScript.",
    categories: ["wordpress"],
    stack: ["WordPress", "PHP", "JavaScript", "Gravity Forms"],
    caseStudy: true,
    overview:
      "A WordPress site whose Gravity Forms needed behaviour beyond the plugin's defaults. The work customised the forms end to end, in PHP and JavaScript, to match the client's requirements.",
    highlights: [
      "Dynamic field behaviour in Gravity Forms.",
      "Prefixed numbering for submissions.",
      "Custom JavaScript, including custom JS libraries, for form interactivity.",
      "End-to-end form customisation to client-specific requirements.",
    ],
    contribution: [
      "Customised the forms in PHP and JavaScript, from field logic to user interaction.",
    ],
  },
  {
    slug: "nmims-wordpress",
    title: "NMIMS WordPress Project",
    type: "Custom WordPress themes",
    summary:
      "Four to five custom WordPress sites built with bespoke themes and Advanced Custom Fields for dynamic content.",
    categories: ["wordpress"],
    stack: ["WordPress", "PHP", "ACF", "MySQL"],
    caseStudy: false,
    highlights: [],
  },
  {
    slug: "australian-regional-tourism",
    title: "Australian Regional Tourism",
    type: "Tourism website",
    summary:
      "A tourism website built with Divi for design flexibility, optimised for performance and responsiveness.",
    categories: ["wordpress"],
    stack: ["WordPress", "Divi", "PHP", "ACF", "MySQL"],
    caseStudy: false,
    highlights: [],
  },
  {
    slug: "jims-laundry",
    title: "Jim's Laundry",
    type: "Custom WordPress theme",
    summary:
      "A fully custom WordPress theme built from scratch, focused on clean code and performance.",
    categories: ["wordpress"],
    stack: ["WordPress", "PHP", "ACF", "MySQL"],
    caseStudy: false,
    highlights: [],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug && project.caseStudy);
}

export const caseStudies = projects.filter((project) => project.caseStudy);

/** Projects that share the most categories with the given one, excluding itself. */
export function getRelatedProjects(project: Project, limit = 3) {
  return caseStudies
    .filter((candidate) => candidate.slug !== project.slug)
    .map((candidate) => ({
      candidate,
      score: candidate.categories.filter((category) => project.categories.includes(category))
        .length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
