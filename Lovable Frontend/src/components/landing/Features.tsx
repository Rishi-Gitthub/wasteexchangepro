import { Link } from "@tanstack/react-router";
import {
  BrainCircuit,
  Factory,
  Gauge,
  Leaf,
  Route as RouteIcon,
  ShieldCheck,
  Store,
  TrendingUp,
} from "lucide-react";

import { Tilt } from "@/components/motion/Interactive";
import { Reveal } from "@/components/motion/Reveal";

const features = [
  {
    icon: Store,
    title: "Industrial marketplace",
    body: "A secure B2B exchange for scrap metal, polymers, chemicals and construction byproducts with verified sellers and audited grades.",
    span: "md:col-span-2",
  },
  {
    icon: BrainCircuit,
    title: "Predictive AI",
    body: "Historical production data forecasts next month's surplus so buyers are lined up before material hits the yard.",
    span: "",
  },
  {
    icon: RouteIcon,
    title: "Smart logistics",
    body: "Routes optimised for cost and emissions together, with cluster-wide backhaul consolidation.",
    span: "",
  },
  {
    icon: Gauge,
    title: "Sustainability dashboard",
    body: "Live tonnage, revenue and carbon metrics rendered as audit-grade ESG reporting.",
    span: "md:col-span-2",
  },
  {
    icon: Factory,
    title: "ERP & CSV sync",
    body: "Inventory syncs straight from plant systems — no manual entry, no stale listings.",
    span: "",
  },
  {
    icon: ShieldCheck,
    title: "Compliance built in",
    body: "Manifests, CoAs and chain-of-custody records generated per transaction.",
    span: "",
  },
  {
    icon: Leaf,
    title: "Carbon accounting",
    body: "Avoided emissions quantified per lot against virgin-material baselines.",
    span: "",
  },
  {
    icon: TrendingUp,
    title: "Dynamic pricing",
    body: "Demand-aware price guidance keeps surplus moving at fair market value.",
    span: "",
  },
];

export function Features() {
  return (
    <section className="relative px-4 py-28">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-96" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
              The platform
            </p>
            <h2 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl">
              One operating system for the{" "}
              <span className="text-gradient-brand">circular economy</span>
            </h2>
          </div>
          <Link
            to="/about"
            className="border-border hover:border-primary/60 shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors"
          >
            How it works
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05} className={f.span}>
              <Tilt className="h-full">
                <article className="glass-panel hover:border-primary/40 group h-full rounded-3xl p-7 transition-colors">
                  <div className="bg-primary/12 text-primary grid size-11 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">{f.body}</p>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
