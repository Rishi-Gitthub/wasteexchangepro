import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/motion/Interactive";
import { Reveal } from "@/components/motion/Reveal";

export function CtaBand() {
  return (
    <section className="px-4 pb-28">
      <Reveal className="mx-auto max-w-7xl">
        <div className="glass-panel relative overflow-hidden rounded-[2.5rem] px-8 py-20 text-center sm:px-16">
          <div className="halo pointer-events-none absolute inset-0" />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
          <div className="relative">
            <h2 className="font-display mx-auto max-w-3xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              One company's waste becomes another's{" "}
              <span className="shimmer-text">raw material</span>
            </h2>
            <p className="text-muted-foreground mx-auto mt-6 max-w-xl text-base leading-relaxed">
              Join the industrial cluster already trading surplus in real time. Onboarding takes a
              single CSV export.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Magnetic>
                <Link
                  to="/signup"
                  className="bg-gradient-brand text-primary-foreground hover:glow-ring group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-shadow"
                >
                  Request access
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link
                  to="/contact"
                  className="border-border hover:border-primary/60 inline-flex items-center rounded-full border px-8 py-3.5 text-sm font-semibold transition-colors"
                >
                  Talk to the team
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
