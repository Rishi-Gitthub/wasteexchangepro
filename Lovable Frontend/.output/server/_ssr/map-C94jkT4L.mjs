import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { D as Layers, a as Truck, h as Route, j as Factory } from "../_libs/lucide-react.mjs";
import { o as mapNodes, s as mapRoutes } from "./data-DmBbfwnN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map-C94jkT4L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var typeMeta = {
	producer: {
		label: "Producer",
		icon: Factory,
		color: "text-emerald-brand"
	},
	buyer: {
		label: "Buyer",
		icon: Layers,
		color: "text-cyan-brand"
	},
	hub: {
		label: "Hub",
		icon: Truck,
		color: "text-teal-brand"
	}
};
function MapPage() {
	const [active, setActive] = (0, import_react.useState)("n6");
	const node = mapNodes.find((n) => n.id === active) ?? null;
	const pos = (id) => mapNodes.find((n) => n.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
						children: "Cluster intelligence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl",
						children: ["Every flow in the ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "Nagpur cluster"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-5 leading-relaxed",
						children: "Producers, buyers and consolidation hubs mapped in one surface, with routing scored on cost and emissions together."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-6 lg:grid-cols-[1.7fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "glass-panel relative overflow-hidden rounded-3xl p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "from-emerald-brand/8 relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-gradient-to-br to-transparent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines absolute inset-0 opacity-60" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 100 100",
								className: "absolute inset-0 size-full",
								"aria-hidden": true,
								children: mapRoutes.map((r, i) => {
									const a = pos(r.from);
									const b = pos(r.to);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: a.x,
										y1: a.y,
										x2: b.x,
										y2: b.y,
										stroke: "currentColor",
										className: "text-primary/25",
										strokeWidth: .4
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.line, {
										x1: a.x,
										y1: a.y,
										x2: b.x,
										y2: b.y,
										stroke: "currentColor",
										className: "text-primary",
										strokeWidth: .5,
										strokeDasharray: "4 12",
										initial: { strokeDashoffset: 32 },
										animate: { strokeDashoffset: 0 },
										transition: {
											duration: 2.2,
											repeat: Infinity,
											ease: "linear",
											delay: i * .35
										}
									})] }, `${r.from}-${r.to}`);
								})
							}),
							mapNodes.map((n, i) => {
								const meta = typeMeta[n.type];
								const Icon = meta.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
									onClick: () => setActive(n.id),
									initial: {
										opacity: 0,
										scale: .6
									},
									animate: {
										opacity: 1,
										scale: 1
									},
									transition: {
										delay: .15 + i * .08,
										duration: .5
									},
									style: {
										left: `${n.x}%`,
										top: `${n.y}%`
									},
									className: "absolute -translate-x-1/2 -translate-y-1/2",
									"aria-label": n.name,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: cn("relative grid size-10 place-items-center rounded-full border transition-all", active === n.id ? "border-primary bg-primary/25 scale-110" : "border-border bg-background/70 hover:border-primary/60"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4", meta.color) }), active === n.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border-primary/50 absolute inset-0 animate-ping rounded-full border" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground mt-1.5 block max-w-24 truncate text-center text-[10px]",
										children: n.name
									})]
								}, n.id);
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-muted-foreground mt-4 flex flex-wrap gap-4 px-2 text-xs",
						children: Object.entries(typeMeta).map(([key, m]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { className: cn("size-3.5", m.color) }),
								" ",
								m.label
							]
						}, key))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .08,
						className: "glass-panel rounded-3xl p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-xs tracking-wide uppercase",
							children: "Selected site"
						}), node ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display mt-2 text-2xl font-bold",
								children: node.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary mt-1 text-sm capitalize",
								children: node.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-4 text-sm",
								children: node.material
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-border mt-5 grid grid-cols-2 gap-4 border-t pt-5 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-[11px] uppercase",
									children: "Coordinates"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5",
									children: [
										node.x,
										", ",
										node.y
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-[11px] uppercase",
									children: "Connections"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5",
									children: [
										mapRoutes.filter((r) => r.from === node.id || r.to === node.id).length,
										" ",
										"active"
									]
								})] })]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-3 text-sm",
							children: "Select a marker on the map."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .14,
						className: "glass-panel rounded-3xl p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Route, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Optimised routes today"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-5 space-y-4",
							children: mapRoutes.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate font-medium",
									children: [
										pos(r.from).name,
										" → ",
										pos(r.to).name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mt-0.5 text-xs",
									children: r.label
								})]
							}, `${r.from}-${r.to}`))
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
export { MapPage as component };
