import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { b as Mic, l as Sparkles, n as WandSparkles, p as Send } from "../_libs/lucide-react.mjs";
import { a as listings } from "./data-DmBbfwnN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-DkRQMhJs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var prompts = [
	"What is my copper mill scale worth this month?",
	"Find buyers within 50 km for HDPE regrind",
	"Forecast my fly ash surplus for next quarter",
	"How much CO₂ did we avoid in August?"
];
function reply(input) {
	const q = input.toLowerCase();
	if (q.includes("buyer") || q.includes("match")) return "I ranked 7 buyers by KNN compatibility. Top match: Hingna Castings at 0.94 — 24 km away, 92% response rate, typically closes within 2 working days.";
	if (q.includes("forecast") || q.includes("surplus")) return "Based on 14 months of production data, your surplus trends 18% above baseline next quarter. Pre-listing now historically captures a 6–9% price premium.";
	if (q.includes("co2") || q.includes("carbon")) return "August avoided 462 t CO₂e versus virgin material sourcing — a 16% month-on-month gain. That figure is audit-ready for BRSR reporting.";
	if (q.includes("worth") || q.includes("price")) return "Grade A copper mill scale is clearing at ₹38,500/tonne in the Nagpur cluster this week, up 4.2%. I'd list at ₹39,200 with a 3% volume tier.";
	return "I can price surplus, forecast volumes, rank buyers by compatibility and plan the lowest-emission haul. Which one should I start with?";
}
function AssistantPage() {
	const [messages, setMessages] = (0, import_react.useState)([{
		role: "ai",
		text: "I'm Xchange AI. I read your production feeds, cluster demand and logistics costs. Ask me anything about your material streams."
	}]);
	const [input, setInput] = (0, import_react.useState)("");
	const [typing, setTyping] = (0, import_react.useState)(false);
	const endRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "nearest"
		});
	}, [messages, typing]);
	const send = (text) => {
		const value = text.trim();
		if (!value || typing) return;
		setMessages((m) => [...m, {
			role: "user",
			text: value
		}]);
		setInput("");
		setTyping(true);
		setTimeout(() => {
			setMessages((m) => [...m, {
				role: "ai",
				text: reply(value)
			}]);
			setTyping(false);
		}, 1100);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
						children: "Xchange AI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl",
						children: ["An analyst that ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "speaks material"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-5 leading-relaxed",
						children: "Pricing, forecasting, buyer matching and route planning — grounded in your own production data."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "glass-panel flex h-[34rem] flex-col rounded-3xl p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-4 overflow-y-auto pr-1",
						children: [
							messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 12
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: { duration: .4 },
								className: cn("flex", m.role === "user" ? "justify-end" : "justify-start"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed", m.role === "user" ? "bg-primary/15 text-foreground rounded-br-md" : "border-border rounded-bl-md border bg-white/5"),
									children: m.text
								})
							}, i)),
							typing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-border inline-flex gap-1.5 rounded-2xl rounded-bl-md border bg-white/5 px-4 py-3.5",
								children: [
									0,
									1,
									2
								].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									className: "bg-primary size-1.5 rounded-full",
									animate: { opacity: [
										.25,
										1,
										.25
									] },
									transition: {
										duration: 1.1,
										repeat: Infinity,
										delay: d * .18
									}
								}, d))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							send(input);
						},
						className: "border-border mt-5 flex items-center gap-2 border-t pt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Voice input (coming soon)",
								className: "border-border text-muted-foreground hover:text-foreground grid size-11 shrink-0 place-items-center rounded-full border transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: input,
								onChange: (e) => setInput(e.target.value),
								placeholder: "Ask about pricing, buyers, forecasts…",
								className: "border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-5 py-3 text-sm outline-none transition-colors"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								"aria-label": "Send message",
								className: "bg-gradient-brand text-primary-foreground grid size-11 shrink-0 place-items-center rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .08,
						className: "glass-panel rounded-3xl p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Suggested prompts"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 space-y-2.5",
							children: prompts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => send(p),
								className: "border-border hover:border-primary/60 hover:text-primary text-muted-foreground w-full rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
								children: p
							}, p))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .14,
						className: "glass-panel rounded-3xl p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Recommended for you"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 space-y-3",
							children: listings.slice(0, 3).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-border rounded-2xl border bg-white/5 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: l.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground mt-1 text-xs",
									children: [
										l.location,
										" · AI score ",
										l.sustainabilityScore
									]
								})]
							}, l.id))
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
export { AssistantPage as component };
