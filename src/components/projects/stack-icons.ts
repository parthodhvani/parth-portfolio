import { technologies } from "@/content/technologies";
import type { IconName } from "@/content/types";

const ALIASES: Record<string, IconName> = {
  "REST API": "api",
  ACF: "fields",
  "Rye API": "workflow",
  "Gravity Forms": "fields",
  MVC: "boxes",
  Divi: "layers",
  API: "api",
};

const byName = new Map(technologies.map((tech) => [tech.name, tech.icon]));

export function iconForStackItem(name: string): IconName | undefined {
  return byName.get(name) ?? ALIASES[name];
}
