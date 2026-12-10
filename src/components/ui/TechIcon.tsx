import {
  Boxes,
  FileText,
  Globe,
  LayoutDashboard,
  PenLine,
  ShoppingCart,
  Truck,
  Braces,
  CodeXml,
  Database,
  Layers,
  Mail,
  Plug,
  TextCursorInput,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { BRAND_ICON_PATHS, type BrandIconName } from "@/lib/brand-icons";
import type { ConceptIconName, IconName } from "@/content/types";
import { cn } from "@/lib/utils";

const CONCEPT_ICONS: Record<ConceptIconName, LucideIcon> = {
  code: CodeXml,
  boxes: Boxes,
  api: Braces,
  webhook: Webhook,
  plug: Plug,
  layers: Layers,
  database: Database,
  fields: TextCursorInput,
  mail: Mail,
  workflow: Workflow,
  cart: ShoppingCart,
  file: FileText,
  dashboard: LayoutDashboard,
  truck: Truck,
  globe: Globe,
  signature: PenLine,
};

function isBrand(name: IconName): name is BrandIconName {
  return name in BRAND_ICON_PATHS;
}

/** Brand marks and concept icons rendered in one monochrome style. Decorative: label the surrounding element instead. */
export function TechIcon({ name, className }: { name: IconName; className?: string }) {
  if (isBrand(name)) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className={cn("size-5 fill-current", className)}
      >
        <path d={BRAND_ICON_PATHS[name]} />
      </svg>
    );
  }
  const Icon = CONCEPT_ICONS[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} className={cn("size-5", className)} />;
}
