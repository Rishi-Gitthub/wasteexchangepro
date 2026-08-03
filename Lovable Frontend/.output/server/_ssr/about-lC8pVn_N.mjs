import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Counter } from "./Counter-Bk_K0a_v.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Leaf, M as Earth, N as Cpu, g as Recycle, r as Users, s as Target } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-lC8pVn_N.js
var import_jsx_runtime = require_jsx_runtime();
var values = [
	{
		icon: Cpu,
		title: "AI first, not AI flavoured",
		body: "KNN matching, surplus forecasting and dynamic pricing run on real production data, not marketing copy."
	},
	{
		icon: Leaf,
		title: "Measured, not claimed",
		body: "Every transaction produces an audit-grade carbon delta suitable for BRSR and CSRD reporting."
	},
	{
		icon: Users,
		title: "Built for operators",
		body: "Plant managers, procurement heads and logistics planners each get a surface that fits their day."
	},
	{
		icon: Earth,
		title: "Cluster by cluster",
		body: "We start dense — Nagpur first — because circularity compounds fastest inside tight industrial geographies."
	}
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
							children: "Our mission"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl",
							children: [
								"Industry doesn't have a waste problem. It has a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-brand",
									children: "matching problem."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-6 text-lg leading-relaxed",
							children: "Every year Indian manufacturing landfills millions of tonnes of material that another plant a few kilometres away is buying new. The material exists. The demand exists. The connection doesn't. wasteXchange is that connection — automated, verified and priced."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid gap-5 sm:grid-cols-3",
					children: [
						{
							value: 3507,
							suffix: " t",
							label: "Material rerouted from landfill"
						},
						{
							value: 2143,
							suffix: " t",
							label: "CO₂e avoided to date"
						},
						{
							value: 94,
							suffix: "%",
							label: "Buyer match accuracy"
						}
					].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: i * .07,
						className: "glass-panel rounded-3xl p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-gradient-brand text-4xl font-bold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
								to: s.value,
								suffix: s.suffix
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-2 text-sm",
							children: s.label
						})]
					}, s.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-20 grid gap-5 sm:grid-cols-2",
					children: values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: i * .06,
						className: "glass-panel rounded-3xl p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.icon, { className: "text-primary size-5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 text-xl font-semibold",
								children: v.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-3 leading-relaxed",
								children: v.body
							})
						]
					}, v.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "glass-panel mt-20 overflow-hidden rounded-[2rem] p-10 sm:p-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
								children: "Where we're going"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display mt-5 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl",
							children: "A national exchange layer for industrial material"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-5 max-w-2xl leading-relaxed",
							children: "Today it's one cluster and six material categories. The model retrains on every closed transaction, so each exchange makes the next match faster, cheaper and cleaner. That compounding is the product."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-9 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/marketplace",
								className: "bg-gradient-brand text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Recycle, { className: "size-4" }), " Explore the marketplace"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "border-border hover:border-primary/60 rounded-full border px-6 py-3 text-sm font-semibold transition-colors",
								children: "Talk to the team"
							})]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { About as component };
