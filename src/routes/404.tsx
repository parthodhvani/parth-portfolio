import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/content/profile";
import { NotFound } from "./__root";

/** Prerendered as 404.html for static hosts; the router's notFoundComponent covers the server. */
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: `Page not found | ${profile.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: NotFound,
});
