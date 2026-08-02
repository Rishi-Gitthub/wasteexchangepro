import { Bot, Mic, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "ai"; text: string; cards?: { title: string; meta: string }[] };

const suggestions = [
  "Find buyers for 40 t copper scale",
  "Forecast my polymer surplus",
  "Cheapest route to Wardha",
  "Estimate carbon saved this quarter",
];

const cannedReply: Message = {
    role: "ai",
    text: "I've scanned 1,284 verified buyers in your cluster. Three are a strong match on material compatibility and proximity.",
  cards: [
    { title: "Nagpur Smelters", meta: "0.94 match · 18 km · responds in 4h" },
    { title: "Hingna Castings", meta: "0.89 match · 12 km · recurring demand" },
    { title: "Pune Urban Mining", meta: "0.82 match · 148 km · premium pricing" },
  ],
};

export function AiAssistant({ embedded = false }: { embedded?: boolean }) {
  const [open, setOpen] = useState(embedded);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hello — I'm Xchange AI. I match surplus material to buyers, forecast supply and optimise logistics. What are you working with today?",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, cannedReply]);
    }, 1400);
  };

  const panel = (
    <div className={embedded ? "flex h-[640px] flex-col" : "flex h-[540px] flex-col"}>
      <div className="border-border flex items-center gap-3 border-b px-5 py-4">
        <div className="bg-gradient-brand text-primary-foreground grid size-9 shrink-0 place-items-center rounded-xl">
          <Sparkles className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Xchange AI</p>
          <p className="text-primary flex items-center gap-1.5 text-xs">
            <span className="bg-primary size-1.5 rounded-full" /> Online · KNN matching engine
          </p>
        </div>
        {!embedded && (
          <button
            onClick={() => setOpen(false)}
            aria-label="Close assistant"
            className="text-muted-foreground hover:text-foreground ml-auto"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={m.role === "user" ? "flex justify-end" : "space-y-3"}
          >
            <div
              className={
                m.role === "user"
                  ? "bg-gradient-brand text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm"
                  : "text-foreground/90 max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed"
              }
            >
              {m.text}
            </div>
            {m.cards && (
              <div className="grid gap-2">
                {m.cards.map((c, ci) => (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 * ci }}
                    className="border-border hover:border-primary/50 flex items-center gap-3 rounded-2xl border bg-white/[0.03] px-4 py-3 transition-colors"
                  >
                    <div className="bg-primary/15 text-primary grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold">
                      AI
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{c.title}</p>
                      <p className="text-muted-foreground truncate text-xs">{c.meta}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        ))}

        {typing && (
          <div className="flex w-fit gap-1.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="bg-primary size-1.5 rounded-full"
                animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="border-border border-t px-5 py-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="border-border text-muted-foreground hover:border-primary/60 hover:text-foreground rounded-full border px-3 py-1.5 text-xs transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your material or ask anything…"
            className="border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-4 py-2.5 text-sm outline-none transition-colors"
          />
          <button
            type="button"
            aria-label="Voice input (coming soon)"
            className="border-border text-muted-foreground hover:text-foreground grid size-10 shrink-0 place-items-center rounded-full border transition-colors"
          >
            <Mic className="size-4" />
          </button>
          <button
            type="submit"
            aria-label="Send message"
            className="bg-gradient-brand text-primary-foreground grid size-10 shrink-0 place-items-center rounded-full"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );

  if (embedded) {
    return <div className="glass-panel overflow-hidden rounded-3xl">{panel}</div>;
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel fixed right-4 bottom-24 z-50 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-3xl"
          >
            {panel}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI assistant"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="bg-gradient-brand text-primary-foreground glow-ring fixed right-4 bottom-5 z-50 grid size-14 place-items-center rounded-full"
      >
        <span className="bg-primary/40 absolute inset-0 animate-pulse-ring rounded-full" />
        <Bot className="relative size-6" />
      </motion.button>
    </>
  );
}
