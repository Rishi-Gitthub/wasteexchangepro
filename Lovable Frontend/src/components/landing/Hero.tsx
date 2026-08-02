import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import heroImage from "@/assets/hero.jpg";
import { Counter } from "@/components/motion/Counter";
import { Magnetic } from "@/components/motion/Interactive";
import { TextReveal } from "@/components/motion/Reveal";

const particles = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 1 + ((i * 7) % 3),
  delay: (i % 9) * 0.7,
  duration: 9 + ((i * 3) % 8),
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-20">
        <img
          src={heroImage}
          alt="Industrial skyline dissolving into a clean green city"
          width={1920}
          height={1088}
          className="size-full object-cover opacity-60"
        />
        <div className="from-background via-background/60 to-background absolute inset-0 bg-gradient-to-b" />
        <div className="from-background absolute inset-0 bg-gradient-to-r via-transparent to-transparent" />
      </motion.div>

      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />

      <div className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="bg-primary/70 absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, -80, 0], opacity: [0, 0.9, 0] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="mx-auto w-full max-w-7xl px-4 pt-32 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs"
        >
          <span className="bg-primary size-1.5 animate-pulse rounded-full" />
          Predictive surplus matching · Nagpur cluster pilot live
        </motion.div>

        <h1 className="font-display mt-7 max-w-4xl text-5xl leading-[0.95] font-bold sm:text-6xl lg:text-8xl">
          <TextReveal text="Transform industrial" />
          <br />
          <span className="text-gradient-brand">
            <TextReveal text="waste into opportunity." delay={0.25} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="text-muted-foreground mt-7 max-w-xl text-base leading-relaxed sm:text-lg"
        >
          wasteXchange predicts surplus before it exists, matches it to the right buyer with
          KNN-driven intelligence, and routes it on the lowest-emission path — turning landfill
          liabilities into a live B2B revenue stream.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Link
              to="/marketplace"
              className="bg-gradient-brand text-primary-foreground hover:glow-ring group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-shadow duration-300"
            >
              Explore marketplace
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.25}>
            <Link
              to="/dashboard"
              className="border-border hover:border-primary/60 inline-flex items-center gap-2 rounded-full border bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors"
            >
              <Play className="size-3.5" />
              See the live demo
            </Link>
          </Magnetic>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid max-w-2xl grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {[
            { label: "Tonnes diverted", value: 48200, suffix: "+" },
            { label: "Verified industries", value: 1284, suffix: "" },
            { label: "CO₂ avoided", value: 31.4, suffix: "kt", decimals: 1 },
            { label: "Match accuracy", value: 94, suffix: "%" },
          ].map((s) => (
            <div key={s.label}>
              <dt className="text-muted-foreground text-xs tracking-wide uppercase">{s.label}</dt>
              <dd className="font-display mt-1.5 text-2xl font-bold sm:text-3xl">
                <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="text-muted-foreground absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown className="size-4" />
        </motion.span>
      </motion.div>
    </section>
  );
}
