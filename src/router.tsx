import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    // Pages are prerendered as <route>/index.html, which static hosts serve at <route>/.
    trailingSlash: "always",
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });
