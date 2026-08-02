import { createFileRoute } from "@tanstack/react-router";
import { Mic, Send, Sparkles, Wand2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { listings } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Xchange AI — Circular Economy Assistant | wasteXchange" },
      {
        name: "description",
        content:
          "Ask Xchange AI to price surplus, forecast output, find buyers and plan low-emission logistics across the industrial cluster.",
      },
      { property: "og:title", content: "Xchange AI — Circular Economy Assistant" },
      {
        property: "og:description",
        content: "Price surplus, forecast output and find matched buyers in a single conversation.",
      },
    ],
  }),
  component: AssistantPage,
});

const prompts = [
  "What is my copper mill scale worth this month?",
  "Find buyers within 50 km for HDPE regrind",
  "Forecast my fly ash surplus for next quarter",
  "How much CO₂ did we avoid in August?",
];

type Msg = { role: "user" | "ai"; text: string };

function reply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("buyer") || q.includes("match"))
    return "I ranked 7 buyers by KNN compatibility. Top match: Hingna Castings at 0.94 — 24 km away, 92% response rate, typically closes within 2 working days.";
  if (q.includes("forecast") || q.includes("surplus"))
    return "Based on 14 months of production data, your surplus trends 18% above baseline next quarter. Pre-listing now historically captures a 6–9% price premium.";
  if (q.includes("co2") || q.includes("carbon"))
    return "August avoided 462 t CO₂e versus virgin material sourcing — a 16% month-on-month gain. That figure is audit-ready for BRSR reporting.";
  if (q.includes("worth") || q.includes("price"))
    return "Grade A copper mill scale is clearing at ₹38,500/tonne in the Nagpur cluster this week, up 4.2%. I'd list at ₹39,200 with a 3% volume tier.";
  return "I can price surplus, forecast volumes, rank buyers by compatibility and plan the lowest-emission haul. Which one should I start with?";
}

function AssistantPage() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "I'm Xchange AI. I read your production feeds, cluster demand and logistics costs. Ask me anything about your material streams.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, typing]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || typing) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: reply(value) }]);
      setTyping(false);
    }, 1100);
  };

  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Xchange AI
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            An analyst that <span className="text-gradient-brand">speaks material</span>
          </h1>
          <p className="text-muted-foreground mt-5 leading-relaxed">
            Pricing, forecasting, buyer matching and route planning — grounded in your own
            production data.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <Reveal className="glass-panel flex h-[34rem] flex-col rounded-3xl p-6">
            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-primary/15 text-foreground rounded-br-md"
                        : "border-border rounded-bl-md border bg-white/5",
                    )}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="border-border inline-flex gap-1.5 rounded-2xl rounded-bl-md border bg-white/5 px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="bg-primary size-1.5 rounded-full"
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: d * 0.18 }}
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-border mt-5 flex items-center gap-2 border-t pt-5"
            >
              <button
                type="button"
                aria-label="Voice input (coming soon)"
                className="border-border text-muted-foreground hover:text-foreground grid size-11 shrink-0 place-items-center rounded-full border transition-colors"
              >
                <Mic className="size-4" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pricing, buyers, forecasts…"
                className="border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-5 py-3 text-sm outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="bg-gradient-brand text-primary-foreground grid size-11 shrink-0 place-items-center rounded-full"
              >
                <Send className="size-4" />
              </button>
            </form>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.08} className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <Wand2 className="text-primary size-4" />
                <p className="font-semibold">Suggested prompts</p>
              </div>
              <div className="mt-4 space-y-2.5">
                {prompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    className="border-border hover:border-primary/60 hover:text-primary text-muted-foreground w-full rounded-2xl border px-4 py-3 text-left text-sm transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14} className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary size-4" />
                <p className="font-semibold">Recommended for you</p>
              </div>
              <div className="mt-4 space-y-3">
                {listings.slice(0, 3).map((l) => (
                  <div key={l.id} className="border-border rounded-2xl border bg-white/5 p-4">
                    <p className="truncate text-sm font-medium">{l.title}</p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {l.location} · AI score {l.sustainabilityScore}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
