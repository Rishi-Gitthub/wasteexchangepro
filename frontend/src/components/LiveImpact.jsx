import { animate, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const impactMetrics = [
  { value: 24850, suffix: ' t', label: 'Tons diverted from landfill', detail: 'Across verified material exchanges' },
  { value: 18640, suffix: ' t', label: 'CO₂ emissions saved', detail: 'Measured through circular reuse' },
  { value: 12.8, prefix: '₹', suffix: ' Cr', label: 'Revenue generated', detail: 'Returned to industrial partners', decimals: 1 },
]

function AnimatedMetric({ value, prefix = '', suffix, decimals = 0 }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(latest),
    })
    return () => controls.stop()
  }, [value])

  return (
    <span>
      {prefix}{displayValue.toLocaleString('en-IN', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}{suffix}
    </span>
  )
}

export function LiveImpact() {
  return (
    <section id="impact" className="border-y border-white/10 bg-slate-900/70 px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Live impact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Every exchange moves industry forward.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {impactMetrics.map((metric, index) => (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.1, duration: 0.45 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <p className="text-3xl font-bold tracking-tight text-emerald-300 sm:text-4xl">
                <AnimatedMetric {...metric} />
              </p>
              <p className="mt-3 font-medium text-slate-100">{metric.label}</p>
              <p className="mt-1 text-sm text-slate-400">{metric.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
