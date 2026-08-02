import { createFileRoute } from "@tanstack/react-router";
import { Factory, Layers, Route as RouteIcon, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { mapNodes, mapRoutes } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Cluster Map — Industrial Waste Flows | wasteXchange" },
      {
        name: "description",
        content:
          "Live view of producers, buyers and consolidation hubs across the Nagpur industrial cluster with optimised logistics routes and carbon savings.",
      },
      { property: "og:title", content: "Cluster Map — Industrial Waste Flows" },
      {
        property: "og:description",
        content:
          "See producers, buyers and hubs with optimised low-emission routes across the cluster.",
      },
    ],
  }),
  component: MapPage,
});

const typeMeta = {
  producer: { label: "Producer", icon: Factory, color: "text-emerald-brand" },
  buyer: { label: "Buyer", icon: Layers, color: "text-cyan-brand" },
  hub: { label: "Hub", icon: Truck, color: "text-teal-brand" },
} as const;

function MapPage() {
  const [active, setActive] = useState<string | null>("n6");
  const node = mapNodes.find((n) => n.id === active) ?? null;
  const pos = (id: string) => mapNodes.find((n) => n.id === id)!;

  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Cluster intelligence
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Every flow in the <span className="text-gradient-brand">Nagpur cluster</span>
          </h1>
          <p className="text-muted-foreground mt-5 leading-relaxed">
            Producers, buyers and consolidation hubs mapped in one surface, with routing scored on
            cost and emissions together.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <Reveal className="glass-panel relative overflow-hidden rounded-3xl p-4">
            <div className="from-emerald-brand/8 relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-gradient-to-br to-transparent">
              <div className="grid-lines absolute inset-0 opacity-60" />

              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
                {mapRoutes.map((r, i) => {
                  const a = pos(r.from);
                  const b = pos(r.to);
                  return (
                    <g key={`${r.from}-${r.to}`}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="currentColor"
                        className="text-primary/25"
                        strokeWidth={0.4}
                      />
                      <motion.line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="currentColor"
                        className="text-primary"
                        strokeWidth={0.5}
                        strokeDasharray="4 12"
                        initial={{ strokeDashoffset: 32 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "linear",
                          delay: i * 0.35,
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {mapNodes.map((n, i) => {
                const meta = typeMeta[n.type as keyof typeof typeMeta];
                const Icon = meta.icon;
                return (
                  <motion.button
                    key={n.id}
                    onClick={() => setActive(n.id)}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    aria-label={n.name}
                  >
                    <span
                      className={cn(
                        "relative grid size-10 place-items-center rounded-full border transition-all",
                        active === n.id
                          ? "border-primary bg-primary/25 scale-110"
                          : "border-border bg-background/70 hover:border-primary/60",
                      )}
                    >
                      <Icon className={cn("size-4", meta.color)} />
                      {active === n.id && (
                        <span className="border-primary/50 absolute inset-0 animate-ping rounded-full border" />
                      )}
                    </span>
                    <span className="text-muted-foreground mt-1.5 block max-w-24 truncate text-center text-[10px]">
                      {n.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="text-muted-foreground mt-4 flex flex-wrap gap-4 px-2 text-xs">
              {Object.entries(typeMeta).map(([key, m]) => (
                <span key={key} className="flex items-center gap-1.5">
                  <m.icon className={cn("size-3.5", m.color)} /> {m.label}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.08} className="glass-panel rounded-3xl p-7">
              <p className="text-muted-foreground text-xs tracking-wide uppercase">Selected site</p>
              {node ? (
                <>
                  <p className="font-display mt-2 text-2xl font-bold">{node.name}</p>
                  <p className="text-primary mt-1 text-sm capitalize">{node.type}</p>
                  <p className="text-muted-foreground mt-4 text-sm">{node.material}</p>
                  <div className="border-border mt-5 grid grid-cols-2 gap-4 border-t pt-5 text-sm">
                    <div>
                      <p className="text-muted-foreground text-[11px] uppercase">Coordinates</p>
                      <p className="mt-0.5">
                        {node.x}, {node.y}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-[11px] uppercase">Connections</p>
                      <p className="mt-0.5">
                        {mapRoutes.filter((r) => r.from === node.id || r.to === node.id).length}{" "}
                        active
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground mt-3 text-sm">Select a marker on the map.</p>
              )}
            </Reveal>

            <Reveal delay={0.14} className="glass-panel rounded-3xl p-7">
              <div className="flex items-center gap-2">
                <RouteIcon className="text-primary size-4" />
                <p className="font-semibold">Optimised routes today</p>
              </div>
              <ul className="mt-5 space-y-4">
                {mapRoutes.map((r) => (
                  <li key={`${r.from}-${r.to}`} className="text-sm">
                    <p className="truncate font-medium">
                      {pos(r.from).name} → {pos(r.to).name}
                    </p>
                    <p className="text-muted-foreground mt-0.5 text-xs">{r.label}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
