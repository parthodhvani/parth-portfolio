import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { highlightPhp } from "./highlight-php";

const CODE = [
  "// routes/api.php",
  "Route::post('/webhooks/orders',",
  "    OrderWebhookController::class);",
  "",
  "// OrderWebhookController.php",
  "public function __invoke(Request $request)",
  "{",
  "    $order = Order::fromShopify(",
  "        $request->all());",
  "",
  "    $order->lineItems->groupBy('vendor')",
  "        ->each(fn ($items, $vendor) =>",
  "            PlaceVendorOrder::dispatch(",
  "                $order, $vendor, $items));",
  "",
  "    return response()->noContent();",
  "}",
];

const NODES = [
  { x: 6, label: "Shopify", sub: "order webhook" },
  { x: 146, label: "Laravel", sub: "split by vendor" },
  { x: 286, label: "Rye API", sub: "vendor orders" },
];

/** Decorative hero visual: an illustrative webhook handler and the data flow it drives. */
export function RequestFlowPanel() {
  return (
    <figure className="relative overflow-hidden rounded-xl border border-line-strong bg-surface/90 shadow-panel">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="flex items-center gap-2 font-mono text-[0.72rem] text-fg-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent/80" />
          OrderWebhookController.php
        </p>
        <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-fg-subtle">
          Illustrative
        </span>
      </div>

      <pre
        aria-hidden="true"
        className="overflow-hidden px-4 py-4 font-mono text-[0.7rem] leading-[1.7] text-fg-muted sm:text-[0.76rem]"
      >
        {CODE.map((line, index) => (
          <span
            key={index}
            className="flex animate-fade"
            style={{ animationDelay: `${350 + index * 45}ms` }}
          >
            <span className="mr-4 hidden w-4 shrink-0 text-right text-fg-subtle/60 select-none sm:inline-block">
              {index + 1}
            </span>
            <span className="whitespace-pre">{line ? highlightPhp(line) : " "}</span>
            {index === CODE.length - 1 && (
              <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.5em] translate-y-[0.15em] bg-accent/70" />
            )}
          </span>
        ))}
      </pre>

      <div className="border-t border-line bg-bg/40 px-4 pt-4 pb-3">
        <svg
          viewBox="0 0 400 112"
          className="h-auto w-full"
          role="img"
          aria-label="Diagram: Shopify sends an order webhook to Laravel, which stores it in MySQL and places vendor orders through the Rye API."
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 z" fill="rgb(255 255 255 / 0.35)" />
            </marker>
          </defs>
          <path
            d="M114 26 H144"
            stroke="rgb(255 255 255 / 0.22)"
            strokeDasharray="3 3"
            markerEnd="url(#arrow)"
          />
          <path
            d="M254 26 H284"
            stroke="rgb(255 255 255 / 0.22)"
            strokeDasharray="3 3"
            markerEnd="url(#arrow)"
          />
          <path
            d="M200 46 V72"
            stroke="rgb(255 255 255 / 0.22)"
            strokeDasharray="3 3"
            markerEnd="url(#arrow)"
          />

          {NODES.map((node, index) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="6"
                width="108"
                height="40"
                rx="7"
                fill={index === 1 ? "rgb(94 234 212 / 0.08)" : "rgb(255 255 255 / 0.03)"}
                stroke={index === 1 ? "rgb(94 234 212 / 0.45)" : "rgb(255 255 255 / 0.14)"}
              />
              <text
                x={node.x + 54}
                y="23"
                textAnchor="middle"
                className="fill-fg font-sans text-[11px] font-medium"
              >
                {node.label}
              </text>
              <text
                x={node.x + 54}
                y="37"
                textAnchor="middle"
                className="fill-fg-subtle font-mono text-[8.5px]"
              >
                {node.sub}
              </text>
            </g>
          ))}
          <rect
            x="146"
            y="74"
            width="108"
            height="32"
            rx="7"
            fill="rgb(167 139 250 / 0.07)"
            stroke="rgb(167 139 250 / 0.35)"
          />
          <text
            x="200"
            y="94"
            textAnchor="middle"
            className="fill-fg font-sans text-[10.5px] font-medium"
          >
            MySQL
          </text>

          <circle
            r="3"
            className="flow-packet fill-accent"
            style={{ offsetPath: "path('M60 26 H340')" }}
          />
          <circle
            r="2.5"
            className="flow-packet fill-violet"
            style={{ offsetPath: "path('M200 46 V74')", animationDelay: "1.4s" }}
          />
        </svg>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line px-4 py-2.5 text-[0.72rem] text-fg-subtle">
        <span>Sketch based on a real project.</span>
        <Link
          to="/projects/$slug/"
          params={{ slug: "multi-vendor-order-fulfillment" }}
          className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-accent"
        >
          Read the case study <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      </figcaption>
    </figure>
  );
}
