import { Reveal } from "@/components/motion/Reveal";

const phases = [
  {
    phase: "Phase 1",
    title: "MVP & Pilot",
    items: ["Core waste categories", "AI matchmaking", "Local industrial cluster", "B2B marketplace"],
    status: "Live",
  },
  {
    phase: "Phase 2",
    title: "National Expansion",
    items: ["ERP/API integration", "Smart logistics", "Multi-state deployment", "Real-time tracking"],
    status: "In build",
  },
  {
    phase: "Phase 3",
    title: "AI Intelligence",
    items: ["Predictive surplus", "Dynamic pricing", "Carbon analytics", "Demand forecasting"],
    status: "2027",
  },
  {
    phase: "Phase 4",
    title: "Global Ecosystem",
    items: ["Cross-border exchange", "ESG reporting", "Autonomous AI platform", "Circular network"],
    status: "2028",
  },
];

export function Roadmap() {
  return (
    <section className="px-4 py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            The road ahead
          </p>
          <h2 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl">
            Scaling from one cluster to a{" "}
            <span className="text-gradient-brand">global ecosystem</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          {phases.map((p, i) => (
            <Reveal key={p.phase} delay={i * 0.08}>
              <div className="glass-panel hover:border-primary/40 relative h-full overflow-hidden rounded-3xl p-7 transition-colors">
                <div className="bg-gradient-brand absolute inset-x-0 top-0 h-px opacity-70" />
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase">
                    {p.phase}
                  </span>
                  <span className="border-primary/40 text-primary shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase">
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {p.items.map((item) => (
                    <li key={item} className="text-muted-foreground flex gap-2.5 text-sm">
                      <span className="bg-primary mt-1.5 size-1.5 shrink-0 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
