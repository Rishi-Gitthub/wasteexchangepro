import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, IndianRupee, Leaf, Recycle, Sparkles, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { aiInsights, carbonSeries, categoryMix, revenueSeries, transactions } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Circularity Analytics | wasteXchange" },
      {
        name: "description",
        content:
          "Track waste traded, revenue recovered, carbon avoided and AI insights across your industrial exchange activity.",
      },
      { property: "og:title", content: "Dashboard — Circularity Analytics" },
      {
        property: "og:description",
        content: "Waste traded, revenue recovered and carbon avoided in one live analytics view.",
      },
    ],
  }),
  component: Dashboard,
});

const pieColors = ["#34d399", "#2dd4bf", "#22d3ee", "#38bdf8", "#60a5fa"];

const stats = [
  { label: "Waste traded", value: 3507, suffix: " t", delta: "+18.2%", icon: Recycle },
  { label: "Revenue recovered", value: 61.4, suffix: "L", prefix: "₹", decimals: 1, delta: "+24.6%", icon: IndianRupee },
  { label: "Carbon avoided", value: 2143, suffix: " t", delta: "+31.4%", icon: Leaf },
  { label: "Match accuracy", value: 94, suffix: "%", delta: "+2.1%", icon: TrendingUp },
];

const statusStyles: Record<string, string> = {
  Delivered: "text-primary bg-primary/12",
  "In transit": "text-cyan-brand bg-cyan-brand/12",
  Matched: "text-muted-foreground bg-white/8",
};

function Dashboard() {
  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="min-w-0">
            <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
              Operations
            </p>
            <h1 className="font-display mt-4 truncate text-4xl font-bold sm:text-5xl">Dashboard</h1>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm">Aug 2025 · Bharat Alloys Ltd.</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <s.icon className="text-primary size-4" />
                <span className="text-primary bg-primary/12 rounded-full px-2.5 py-1 text-[11px] font-semibold">
                  {s.delta}
                </span>
              </div>
              <p className="font-display mt-6 text-3xl font-bold">
                <Counter
                  to={s.value}
                  prefix={s.prefix ?? ""}
                  suffix={s.suffix}
                  decimals={s.decimals ?? 0}
                />
              </p>
              <p className="text-muted-foreground mt-1.5 text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="glass-panel rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Revenue &amp; volume</h2>
              <p className="text-muted-foreground text-xs">₹ lakh · tonnes</p>
            </div>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueSeries}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 6" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10,18,16,0.92)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 14,
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="glass-panel rounded-3xl p-7">
            <h2 className="text-lg font-semibold">Category mix</h2>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryMix}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={95}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {categoryMix.map((_, i) => (
                      <Cell key={i} fill={pieColors[i % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10,18,16,0.92)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 14,
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="glass-panel rounded-3xl p-7">
            <h2 className="text-lg font-semibold">Carbon avoided</h2>
            <div className="mt-6 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={carbonSeries}>
                  <CartesianGrid strokeDasharray="3 6" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{
                      background: "rgba(10,18,16,0.92)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 14,
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="saved" fill="#2dd4bf" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="glass-panel overflow-hidden rounded-3xl p-7">
            <h2 className="text-lg font-semibold">Recent transactions</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-muted-foreground text-[11px] tracking-wide uppercase">
                  <tr>
                    <th className="pb-3 font-medium">ID</th>
                    <th className="pb-3 font-medium">Material</th>
                    <th className="pb-3 font-medium">Counterparty</th>
                    <th className="pb-3 font-medium">Tonnes</th>
                    <th className="pb-3 font-medium">Value</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id} className="border-border border-t">
                      <td className="text-muted-foreground py-3.5">{t.id}</td>
                      <td className="py-3.5 font-medium">{t.material}</td>
                      <td className="text-muted-foreground py-3.5">{t.counterparty}</td>
                      <td className="py-3.5">{t.tonnes}</td>
                      <td className="py-3.5">{t.value}</td>
                      <td className="py-3.5">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-medium",
                            statusStyles[t.status],
                          )}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {aiInsights.map((insight, i) => (
            <Reveal key={insight.title} delay={i * 0.07} className="glass-panel rounded-3xl p-7">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary size-4" />
                <p className="font-semibold">{insight.title}</p>
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{insight.body}</p>
              <span className="text-primary mt-4 inline-flex items-center gap-1 text-xs font-semibold">
                Act on this <ArrowUpRight className="size-3.5" />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
