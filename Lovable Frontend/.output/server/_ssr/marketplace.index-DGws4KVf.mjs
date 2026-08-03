import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as MapPin, E as Leaf, f as Share2, k as Heart, l as Sparkles, m as Search, u as SlidersHorizontal } from "../_libs/lucide-react.mjs";
import { a as listings, r as categories } from "./data-DmBbfwnN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Tilt } from "./Interactive-JhE_Bn8k.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace.index-DGws4KVf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var sorts = [
	"AI match",
	"Nearest",
	"Highest score",
	"Lowest price"
];
function Marketplace() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(null);
	const [maxDistance, setMaxDistance] = (0, import_react.useState)(200);
	const [minScore, setMinScore] = (0, import_react.useState)(70);
	const [sort, setSort] = (0, import_react.useState)("AI match");
	const [wishlist, setWishlist] = (0, import_react.useState)([]);
	const results = (0, import_react.useMemo)(() => {
		return [...listings.filter((l) => {
			const q = query.trim().toLowerCase();
			return (!q || l.title.toLowerCase().includes(q) || l.category.toLowerCase().includes(q) || l.seller.toLowerCase().includes(q) || l.location.toLowerCase().includes(q)) && (!category || l.category === category) && l.distanceKm <= maxDistance && l.sustainabilityScore >= minScore;
		})].sort((a, b) => {
			if (sort === "Nearest") return a.distanceKm - b.distanceKm;
			if (sort === "Highest score") return b.sustainabilityScore - a.sustainabilityScore;
			if (sort === "Lowest price") return a.pricePerUnit - b.pricePerUnit;
			return b.sustainabilityScore * 1.2 - a.sustainabilityScore * 1.2 + (a.distanceKm - b.distanceKm) * .05;
		});
	}, [
		query,
		category,
		maxDistance,
		minScore,
		sort
	]);
	const toggleWishlist = (id, title) => {
		setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
		toast.success(wishlist.includes(id) ? "Removed from wishlist" : `Saved ${title}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
							children: "Live marketplace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl",
							children: ["Verified surplus, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "priced and scored"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-5 text-base leading-relaxed",
							children: "Every lot carries a lab-backed grade, an AI sustainability score and the carbon delta against virgin material."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .1,
					className: "glass-panel mt-10 rounded-3xl p-4 sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 lg:grid-cols-[1fr_auto]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search material, seller, city…",
								className: "border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3.5 pr-4 pl-11 text-sm outline-none transition-colors"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "text-muted-foreground size-4 shrink-0" }), sorts.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSort(s),
								className: cn("rounded-full border px-3.5 py-2 text-xs transition-colors", sort === s ? "border-primary/60 bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
								children: s
							}, s))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-6 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground flex justify-between text-xs",
								children: ["Max distance ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground",
									children: [maxDistance, " km"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 10,
								max: 200,
								step: 10,
								value: maxDistance,
								onChange: (e) => setMaxDistance(Number(e.target.value)),
								className: "accent-primary mt-2 w-full"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground flex justify-between text-xs",
								children: ["Min sustainability score ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: minScore
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 60,
								max: 100,
								value: minScore,
								onChange: (e) => setMinScore(Number(e.target.value)),
								className: "accent-primary mt-2 w-full"
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCategory(null),
						className: cn("rounded-2xl border px-4 py-2.5 text-sm transition-colors", !category ? "border-primary/60 bg-primary/12 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
						children: "All categories"
					}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setCategory(c.name === category ? null : c.name),
						className: cn("min-w-0 rounded-2xl border px-4 py-2.5 text-left text-sm transition-colors", category === c.name ? "border-primary/60 bg-primary/12 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-medium",
							children: c.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block truncate text-[11px] opacity-70",
							children: [
								c.count,
								" lots · ",
								c.blurb
							]
						})]
					}, c.name))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground mt-8 text-sm",
					children: [
						results.length,
						" lot",
						results.length === 1 ? "" : "s",
						" available"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3",
					children: results.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						layout: true,
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .5,
							delay: Math.min(i * .05, .3)
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tilt, {
							max: 5,
							className: "h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "glass-panel hover:border-primary/40 group flex h-full flex-col overflow-hidden rounded-3xl transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("relative h-36 bg-gradient-to-br", l.gradient),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines absolute inset-0 opacity-40" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-x-4 top-4 flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "glass-panel rounded-full px-3 py-1 text-[11px]",
												children: l.category
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													"aria-label": "Save to wishlist",
													onClick: () => toggleWishlist(l.id, l.title),
													className: "glass-panel grid size-8 place-items-center rounded-full",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-3.5", wishlist.includes(l.id) && "fill-primary text-primary") })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													"aria-label": "Share listing",
													onClick: () => toast.success("Listing link copied"),
													className: "glass-panel grid size-8 place-items-center rounded-full",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-3.5" })
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "glass-panel absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-primary size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-semibold",
												children: ["AI score ", l.sustainabilityScore]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg leading-snug font-semibold",
											children: l.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted-foreground mt-1.5 text-sm",
											children: [
												l.seller,
												" · ",
												l.sellerType
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted-foreground mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
													" ",
													l.location,
													" · ",
													l.distanceKm,
													" km"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-primary flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-3.5" }),
													" ",
													l.carbonSaved,
													" t CO₂ saved"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-border mt-5 grid grid-cols-2 gap-3 border-t pt-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground text-[11px] uppercase",
												children: "Quantity"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-sm font-medium",
												children: l.quantity
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground text-[11px] uppercase",
												children: "Price"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 text-sm font-medium",
												children: [
													"₹",
													l.pricePerUnit.toLocaleString("en-IN"),
													"/",
													l.unit
												]
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/marketplace/$listingId",
											params: { listingId: l.id },
											className: "border-border group-hover:border-primary/60 group-hover:text-primary mt-6 rounded-full border py-2.5 text-center text-sm font-semibold transition-colors",
											children: "View lot details"
										})
									]
								})]
							})
						})
					}, l.id))
				}),
				results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-panel mt-6 rounded-3xl p-16 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-semibold",
						children: "No lots match those filters"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-2 text-sm",
						children: "Widen the distance radius or lower the minimum sustainability score."
					})]
				})
			]
		})
	});
}
//#endregion
export { Marketplace as component };
