import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Counter } from "./Counter-Bk_K0a_v.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as MapPin, E as Leaf, R as BadgeCheck, V as ArrowLeft, a as Truck, f as Share2, k as Heart, l as Sparkles, y as Package } from "../_libs/lucide-react.mjs";
import { a as listings } from "./data-DmBbfwnN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Route } from "./marketplace._listingId-CiHVKJpd.mjs";
import { t as Magnetic } from "./Interactive-JhE_Bn8k.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace._listingId-BEDqVEv_.js
var import_jsx_runtime = require_jsx_runtime();
function ListingDetail() {
	const { listing } = Route.useLoaderData();
	const related = listings.filter((l) => l.id !== listing.id).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/marketplace",
					className: "text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Marketplace"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("relative h-64 overflow-hidden rounded-3xl bg-gradient-to-br sm:h-80", listing.gradient),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines absolute inset-0 opacity-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "glass-panel absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-4 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-semibold",
									children: [
										"AI sustainability score ",
										listing.sustainabilityScore,
										"/100"
									]
								})]
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .08,
							className: "mt-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "border-border text-muted-foreground rounded-full border px-3 py-1 text-xs",
									children: listing.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display mt-4 text-3xl leading-tight font-bold sm:text-5xl",
									children: listing.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mt-5 max-w-2xl leading-relaxed",
									children: listing.description
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: .12,
							className: "mt-8 grid gap-4 sm:grid-cols-3",
							children: [
								{
									icon: Package,
									label: "Available",
									value: listing.quantity
								},
								{
									icon: BadgeCheck,
									label: "Verified grade",
									value: listing.purity
								},
								{
									icon: Truck,
									label: "Supply cadence",
									value: listing.available
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "glass-panel rounded-2xl p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "text-primary size-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground mt-3 text-[11px] tracking-wide uppercase",
										children: item.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm font-medium",
										children: item.value
									})
								]
							}, item.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .16,
							className: "mt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-semibold",
								children: "Downstream applications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2.5",
								children: listing.applications.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "border-border rounded-full border bg-white/5 px-4 py-2 text-sm",
									children: a
								}, a))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .2,
							className: "glass-panel mt-8 rounded-3xl p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-semibold",
										children: "Carbon impact of this lot"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 grid gap-6 sm:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-primary text-3xl font-bold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
												to: listing.carbonSaved,
												suffix: " t"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground mt-1 text-xs",
											children: "CO₂ avoided vs virgin input"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-3xl font-bold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
												to: listing.distanceKm,
												suffix: " km"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground mt-1 text-xs",
											children: "Optimised haul distance"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-3xl font-bold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
												to: listing.sustainabilityScore,
												suffix: "/100"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground mt-1 text-xs",
											children: "Circularity index"
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-secondary mt-6 h-2 overflow-hidden rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-gradient-brand h-full rounded-full transition-all duration-1000",
										style: { width: `${listing.sustainabilityScore}%` }
									})
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:sticky lg:top-28 lg:self-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .1,
							className: "glass-panel rounded-3xl p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-xs tracking-wide uppercase",
									children: "Indicative price"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display mt-1.5 text-4xl font-bold",
									children: [
										"₹",
										listing.pricePerUnit.toLocaleString("en-IN"),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground text-base font-normal",
											children: ["/", listing.unit]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary mt-2 text-xs",
									children: "Dynamic pricing · updated from live cluster demand"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-border mt-6 space-y-3 border-t pt-6 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Seller"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-medium",
												children: listing.seller
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Type"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: listing.sellerType
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Location"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 truncate",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 shrink-0" }),
													" ",
													listing.location
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Verified"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-primary flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }), " KYC + lab CoA"]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
									strength: .2,
									className: "mt-7 block w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => toast.success("Quote request sent to " + listing.seller),
										className: "bg-gradient-brand text-primary-foreground hover:glow-ring w-full rounded-full py-3.5 text-sm font-semibold transition-shadow",
										children: "Request quote"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => toast.success("Saved to wishlist"),
										className: "border-border hover:border-primary/60 flex items-center justify-center gap-2 rounded-full border py-2.5 text-sm transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-3.5" }), " Save"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => toast.success("Listing link copied"),
										className: "border-border hover:border-primary/60 flex items-center justify-center gap-2 rounded-full border py-2.5 text-sm transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-3.5" }), " Share"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .16,
							className: "glass-panel mt-5 rounded-3xl p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-primary size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold",
										children: "Xchange AI note"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground mt-3 text-sm leading-relaxed",
									children: [
										"Buyers within ",
										listing.distanceKm + 30,
										" km show a 0.9+ compatibility score for this grade. Booking a shared backhaul this week cuts logistics cost by an estimated 22%."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/assistant",
									className: "text-primary mt-4 inline-block text-sm font-semibold hover:underline",
									children: "Ask the assistant →"
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold",
						children: "Similar lots nearby"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-5 md:grid-cols-3",
						children: related.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .06,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/marketplace/$listingId",
								params: { listingId: r.id },
								className: "glass-panel hover:border-primary/40 block h-full rounded-3xl p-6 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground text-xs",
										children: r.category
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 font-semibold",
										children: r.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground mt-2 text-sm",
										children: [
											r.quantity,
											" · ",
											r.location
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary mt-4 text-sm font-semibold",
										children: ["AI score ", r.sustainabilityScore]
									})
								]
							})
						}, r.id))
					})]
				})
			]
		})
	});
}
//#endregion
export { ListingDetail as component };
