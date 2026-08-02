import { createFileRoute, Link } from "@tanstack/react-router";
import { Cpu, Globe2, Leaf, Recycle, Target, Users } from "lucide-react";

import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Why We Built wasteXchange" },
      {
        name: "description",
        content:
          "wasteXchange turns industrial byproducts into verified, tradable feedstock using AI matching, dynamic pricing and emissions-aware logistics.",
      },
      { property: "og:title", content: "About — Why We Built wasteXchange" },
      {
        property: "og:description",
        content:
          "The mission, the model and the metrics behind an AI-powered industrial circular economy.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: Cpu,
    title: "AI first, not AI flavoured",
    body: "KNN matching, surplus forecasting and dynamic pricing run on real production data, not marketing copy.",
  },
  {
    icon: Leaf,
    title: "Measured, not claimed",
    body: "Every transaction produces an audit-grade carbon delta suitable for BRSR and CSRD reporting.",
  },
  {
    icon: Users,
    title: "Built for operators",
    body: "Plant managers, procurement heads and logistics planners each get a surface that fits their day.",
  },
  {
    icon: Globe2,
    title: "Cluster by cluster",
    body: "We start dense — Nagpur first — because circularity compounds fastest inside tight industrial geographies.",
  },
];

function About() {
  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Our mission
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Industry doesn't have a waste problem. It has a{" "}
            <span className="text-gradient-brand">matching problem.</span>
          </h1>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            Every year Indian manufacturing landfills millions of tonnes of material that another
            plant a few kilometres away is buying new. The material exists. The demand exists. The
            connection doesn't. wasteXchange is that connection — automated, verified and priced.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {[
            { value: 3507, suffix: " t", label: "Material rerouted from landfill" },
            { value: 2143, suffix: " t", label: "CO₂e avoided to date" },
            { value: 94, suffix: "%", label: "Buyer match accuracy" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="glass-panel rounded-3xl p-7">
              <p className="font-display text-gradient-brand text-4xl font-bold">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="text-muted-foreground mt-2 text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06} className="glass-panel rounded-3xl p-8">
              <v.icon className="text-primary size-5" />
              <h2 className="mt-5 text-xl font-semibold">{v.title}</h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">{v.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass-panel mt-20 overflow-hidden rounded-[2rem] p-10 sm:p-14">
          <div className="flex items-center gap-2">
            <Target className="text-primary size-4" />
            <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
              Where we're going
            </p>
          </div>
          <h2 className="font-display mt-5 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">
            A national exchange layer for industrial material
          </h2>
          <p className="text-muted-foreground mt-5 max-w-2xl leading-relaxed">
            Today it's one cluster and six material categories. The model retrains on every closed
            transaction, so each exchange makes the next match faster, cheaper and cleaner. That
            compounding is the product.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/marketplace"
              className="bg-gradient-brand text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Recycle className="size-4" /> Explore the marketplace
            </Link>
            <Link
              to="/contact"
              className="border-border hover:border-primary/60 rounded-full border px-6 py-3 text-sm font-semibold transition-colors"
            >
              Talk to the team
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
