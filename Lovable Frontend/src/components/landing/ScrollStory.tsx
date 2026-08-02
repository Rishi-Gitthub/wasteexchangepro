import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { storySteps } from "@/lib/data";

function StoryRow({ step, index }: { step: (typeof storySteps)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 35%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -30 : 30, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className="relative grid gap-5 py-10 md:grid-cols-[auto_1fr] md:gap-10"
    >
      <div className="flex items-start gap-5">
        <div className="relative">
          <div className="border-primary/40 bg-background text-primary font-display grid size-14 shrink-0 place-items-center rounded-2xl border text-sm font-bold">
            {step.step}
          </div>
          <div className="bg-primary/20 absolute inset-0 -z-10 animate-pulse-ring rounded-2xl" />
        </div>
      </div>
      <div className="min-w-0 max-w-2xl">
        <h3 className="text-xl font-semibold sm:text-2xl">{step.title}</h3>
        <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed sm:text-base">
          {step.body}
        </p>
      </div>
    </motion.div>
  );
}

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 80%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative px-4 py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            The circular loop
          </p>
          <h2 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            From landfill liability to <span className="text-gradient-brand">certified feedstock</span>
          </h2>
          <p className="text-muted-foreground mt-5 text-base leading-relaxed">
            Eight automated stages run end to end without a single spreadsheet. Every completed
            exchange feeds the model that makes the next one faster.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-14 md:pl-2">
          <div className="bg-border absolute top-0 bottom-0 left-7 w-px md:left-7">
            <motion.div className="bg-gradient-brand w-px origin-top" style={{ height }} />
          </div>
          <div className="relative pl-0">
            {storySteps.map((step, i) => (
              <StoryRow key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
