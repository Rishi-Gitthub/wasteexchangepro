import { a as __toESM } from "../_runtime.mjs";
import { c as AnimatePresence } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { _ as useRouter, c as HeadContent, d as Outlet, f as lazyRouteComponent, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as Bot, S as Menu, b as Mic, l as Sparkles, p as Send, t as X, z as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as logo_default } from "./logo-C0oN3_1q.mjs";
import { t as Route } from "./marketplace._listingId-CiHVKJpd.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D1YXXRXd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DziaqYR-.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var suggestions = [
	"Find buyers for 40 t copper scale",
	"Forecast my polymer surplus",
	"Cheapest route to Wardha",
	"Estimate carbon saved this quarter"
];
var cannedReply = {
	role: "ai",
	text: "I've scanned 1,284 verified buyers in your cluster. Three are a strong match on material compatibility and proximity.",
	cards: [
		{
			title: "Nagpur Smelters",
			meta: "0.94 match · 18 km · responds in 4h"
		},
		{
			title: "Hingna Castings",
			meta: "0.89 match · 12 km · recurring demand"
		},
		{
			title: "Pune Urban Mining",
			meta: "0.82 match · 148 km · premium pricing"
		}
	]
};
function AiAssistant({ embedded = false }) {
	const [open, setOpen] = (0, import_react.useState)(embedded);
	const [input, setInput] = (0, import_react.useState)("");
	const [typing, setTyping] = (0, import_react.useState)(false);
	const [messages, setMessages] = (0, import_react.useState)([{
		role: "ai",
		text: "Hello — I'm Xchange AI. I match surplus material to buyers, forecast supply and optimise logistics. What are you working with today?"
	}]);
	const scrollRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages, typing]);
	const send = (text) => {
		if (!text.trim()) return;
		setMessages((m) => [...m, {
			role: "user",
			text
		}]);
		setInput("");
		setTyping(true);
		window.setTimeout(() => {
			setTyping(false);
			setMessages((m) => [...m, cannedReply]);
		}, 1400);
	};
	const panel = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: embedded ? "flex h-[640px] flex-col" : "flex h-[540px] flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-border flex items-center gap-3 border-b px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-gradient-brand text-primary-foreground grid size-9 shrink-0 place-items-center rounded-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-semibold",
							children: "Xchange AI"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-primary flex items-center gap-1.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-primary size-1.5 rounded-full" }), " Online · KNN matching engine"]
						})]
					}),
					!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpen(false),
						"aria-label": "Close assistant",
						className: "text-muted-foreground hover:text-foreground ml-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollRef,
				className: "flex-1 space-y-4 overflow-y-auto px-5 py-5",
				children: [messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 10
					},
					animate: {
						opacity: 1,
						y: 0
					},
					className: m.role === "user" ? "flex justify-end" : "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: m.role === "user" ? "bg-gradient-brand text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm" : "text-foreground/90 max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed",
						children: m.text
					}), m.cards && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: m.cards.map((c, ci) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								x: -8
							},
							animate: {
								opacity: 1,
								x: 0
							},
							transition: { delay: .12 * ci },
							className: "border-border hover:border-primary/50 flex items-center gap-3 rounded-2xl border bg-white/[0.03] px-4 py-3 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-primary/15 text-primary grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold",
								children: "AI"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: c.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground truncate text-xs",
									children: c.meta
								})]
							})]
						}, c.title))
					})]
				}, i)), typing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex w-fit gap-1.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						className: "bg-primary size-1.5 rounded-full",
						animate: {
							opacity: [
								.25,
								1,
								.25
							],
							y: [
								0,
								-3,
								0
							]
						},
						transition: {
							duration: 1,
							repeat: Infinity,
							delay: i * .15
						}
					}, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-border border-t px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-3 flex flex-wrap gap-2",
					children: suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => send(s),
						className: "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground rounded-full border px-3 py-1.5 text-xs transition-colors",
						children: s
					}, s))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						send(input);
					},
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: input,
							onChange: (e) => setInput(e.target.value),
							placeholder: "Describe your material or ask anything…",
							className: "border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-4 py-2.5 text-sm outline-none transition-colors"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Voice input (coming soon)",
							className: "border-border text-muted-foreground hover:text-foreground grid size-10 shrink-0 place-items-center rounded-full border transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							"aria-label": "Send message",
							className: "bg-gradient-brand text-primary-foreground grid size-10 shrink-0 place-items-center rounded-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
						})
					]
				})]
			})
		]
	});
	if (embedded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "glass-panel overflow-hidden rounded-3xl",
		children: panel
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 24,
			scale: .96
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: {
			opacity: 0,
			y: 24,
			scale: .96
		},
		transition: {
			duration: .35,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "glass-panel fixed right-4 bottom-24 z-50 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-3xl",
		children: panel
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
		onClick: () => setOpen((v) => !v),
		"aria-label": "Open AI assistant",
		whileHover: { scale: 1.06 },
		whileTap: { scale: .94 },
		className: "bg-gradient-brand text-primary-foreground glow-ring fixed right-4 bottom-5 z-50 grid size-14 place-items-center rounded-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-primary/40 absolute inset-0 animate-pulse-ring rounded-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "relative size-6" })]
	})] });
}
var columns = [{
	title: "Platform",
	links: [
		{
			to: "/marketplace",
			label: "Marketplace"
		},
		{
			to: "/map",
			label: "Logistics network"
		},
		{
			to: "/dashboard",
			label: "Sustainability dashboard"
		},
		{
			to: "/assistant",
			label: "AI geo assistant"
		}
	]
}, {
	title: "Company",
	links: [
		{
			to: "/about",
			label: "About"
		},
		{
			to: "/contact",
			label: "Contact"
		},
		{
			to: "/signup",
			label: "Request access"
		},
		{
			to: "/login",
			label: "Log in"
		}
	]
}];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-border relative border-t px-4 pt-16 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "halo pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: logo_default,
							alt: "wasteXchange logo",
							width: 36,
							height: 36,
							loading: "lazy",
							className: "size-9 rounded-lg object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-base font-bold",
							children: [
								"waste",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "X"
								}),
								"change"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-4 max-w-xs text-sm leading-relaxed",
						children: "An AI-powered industrial circular economy platform. One company's waste becomes another's raw material — before it becomes waste."
					})] }),
					columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-semibold tracking-[0.18em] uppercase",
						children: col.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2.5",
						children: col.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: link.to,
							className: "text-muted-foreground hover:text-primary text-sm transition-colors",
							children: link.label
						}) }, link.to))
					})] }, col.title)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-semibold tracking-[0.18em] uppercase",
							children: "Get the brief"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mt-4 text-sm",
							children: "Monthly circular-economy intelligence for industrial operators."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-4 flex items-center gap-2",
							onSubmit: (e) => {
								e.preventDefault();
								e.currentTarget.querySelector("input").value = "";
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								required: true,
								placeholder: "you@company.com",
								className: "border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-4 py-2.5 text-sm outline-none transition-colors"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								"aria-label": "Subscribe",
								className: "bg-gradient-brand text-primary-foreground grid size-10 shrink-0 place-items-center rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
							})]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-border text-muted-foreground relative mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" wasteXchange. Built by Team ERROR: 404."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Turning waste into value · Nagpur industrial cluster pilot" })]
			})
		]
	});
}
var links = [
	{
		to: "/marketplace",
		label: "Marketplace"
	},
	{
		to: "/map",
		label: "Network"
	},
	{
		to: "/dashboard",
		label: "Dashboard"
	},
	{
		to: "/assistant",
		label: "AI Assistant"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 18);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed inset-x-0 top-0 z-50 px-4 pt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: cn("mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5", scrolled ? "glass-panel" : "border border-transparent bg-transparent"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex min-w-0 items-center gap-2.5",
					onClick: () => setOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_default,
						alt: "wasteXchange logo",
						width: 36,
						height: 36,
						className: "size-9 shrink-0 rounded-lg object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display truncate text-[15px] font-bold tracking-tight",
						children: [
							"waste",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: "X"
							}),
							"change"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden items-center gap-1 lg:flex",
					children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: link.to,
						className: "text-muted-foreground hover:text-foreground rounded-full px-3.5 py-2 text-sm transition-colors",
						activeProps: { className: "text-foreground bg-white/5" },
						children: link.label
					}, link.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "text-muted-foreground hover:text-foreground hidden px-3 py-2 text-sm transition-colors sm:block",
							children: "Log in"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/signup",
							className: "bg-gradient-brand text-primary-foreground hover:glow-ring rounded-full px-4 py-2 text-sm font-semibold transition-shadow duration-300",
							children: "Get access"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							className: "border-border grid size-9 shrink-0 place-items-center rounded-full border lg:hidden",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				y: -8
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -8
			},
			className: "glass-panel mx-auto mt-2 max-w-7xl rounded-3xl p-3 lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1",
				children: [links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: link.to,
					onClick: () => setOpen(false),
					className: "hover:bg-white/5 rounded-2xl px-4 py-3 text-sm",
					children: link.label
				}, link.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					onClick: () => setOpen(false),
					className: "hover:bg-white/5 rounded-2xl px-4 py-3 text-sm sm:hidden",
					children: "Log in"
				})]
			})
		}) })]
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
/** Lenis smooth scrolling, mounted once at the app root. */
function useSmoothScroll() {
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let raf = 0;
		let destroy = () => {};
		import("../_libs/lenis.mjs").then((n) => n.t).then(({ default: Lenis }) => {
			const lenis = new Lenis({
				duration: 1.1,
				easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
				smoothWheel: true
			});
			const loop = (time) => {
				lenis.raf(time);
				raf = requestAnimationFrame(loop);
			};
			raf = requestAnimationFrame(loop);
			destroy = () => {
				cancelAnimationFrame(raf);
				lenis.destroy();
			};
		});
		return () => destroy();
	}, []);
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$10 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "wasteXchange — Turning Industrial Waste Into Value" },
			{
				name: "description",
				content: "AI-powered B2B circular economy platform matching industrial surplus with the buyers who need it."
			},
			{
				name: "author",
				content: "Team ERROR: 404"
			},
			{
				property: "og:title",
				content: "wasteXchange — Turning Industrial Waste Into Value"
			},
			{
				property: "og:description",
				content: "AI-powered B2B circular economy platform matching industrial surplus with the buyers who need it."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	useSmoothScroll();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-screen overflow-x-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiAssistant, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {})
			]
		})
	});
}
var $$splitComponentImporter$8 = () => import("./routes-DGuaLyZ0.mjs");
var Route$9 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "wasteXchange — Transform Industrial Waste Into Opportunity" },
		{
			name: "description",
			content: "AI-powered industrial circular economy platform. Predict surplus, match buyers with KNN intelligence and route materials on the lowest-emission path."
		},
		{
			property: "og:title",
			content: "wasteXchange — Transform Industrial Waste Into Opportunity"
		},
		{
			property: "og:description",
			content: "Predict surplus, match buyers with AI and turn industrial waste into a live B2B revenue stream."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./about-lC8pVn_N.mjs");
var Route$8 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Why We Built wasteXchange" },
		{
			name: "description",
			content: "wasteXchange turns industrial byproducts into verified, tradable feedstock using AI matching, dynamic pricing and emissions-aware logistics."
		},
		{
			property: "og:title",
			content: "About — Why We Built wasteXchange"
		},
		{
			property: "og:description",
			content: "The mission, the model and the metrics behind an AI-powered industrial circular economy."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./assistant-DkRQMhJs.mjs");
var Route$7 = createFileRoute("/assistant")({
	head: () => ({ meta: [
		{ title: "Xchange AI — Circular Economy Assistant | wasteXchange" },
		{
			name: "description",
			content: "Ask Xchange AI to price surplus, forecast output, find buyers and plan low-emission logistics across the industrial cluster."
		},
		{
			property: "og:title",
			content: "Xchange AI — Circular Economy Assistant"
		},
		{
			property: "og:description",
			content: "Price surplus, forecast output and find matched buyers in a single conversation."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./contact-BBkLRiJq.mjs");
var Route$6 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Partner With wasteXchange" },
		{
			name: "description",
			content: "Talk to the wasteXchange team about onboarding your plant, listing surplus material or piloting the platform in your industrial cluster."
		},
		{
			property: "og:title",
			content: "Contact — Partner With wasteXchange"
		},
		{
			property: "og:description",
			content: "Onboard your plant, list surplus material or pilot wasteXchange in your cluster."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./dashboard-Cfe8gI45.mjs");
var Route$5 = createFileRoute("/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard — Circularity Analytics | wasteXchange" },
		{
			name: "description",
			content: "Track waste traded, revenue recovered, carbon avoided and AI insights across your industrial exchange activity."
		},
		{
			property: "og:title",
			content: "Dashboard — Circularity Analytics"
		},
		{
			property: "og:description",
			content: "Waste traded, revenue recovered and carbon avoided in one live analytics view."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./login-BLDyTxU-.mjs");
var Route$4 = createFileRoute("/login")({
	head: () => ({ meta: [
		{ title: "Log in — wasteXchange" },
		{
			name: "description",
			content: "Sign in to your wasteXchange account to manage listings, review AI buyer matches and track carbon savings."
		},
		{
			property: "og:title",
			content: "Log in — wasteXchange"
		},
		{
			property: "og:description",
			content: "Access your listings, AI matches and circularity analytics."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./map-C94jkT4L.mjs");
var Route$3 = createFileRoute("/map")({
	head: () => ({ meta: [
		{ title: "Cluster Map — Industrial Waste Flows | wasteXchange" },
		{
			name: "description",
			content: "Live view of producers, buyers and consolidation hubs across the Nagpur industrial cluster with optimised logistics routes and carbon savings."
		},
		{
			property: "og:title",
			content: "Cluster Map — Industrial Waste Flows"
		},
		{
			property: "og:description",
			content: "See producers, buyers and hubs with optimised low-emission routes across the cluster."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./signup-JIJpI7X5.mjs");
var Route$2 = createFileRoute("/signup")({
	head: () => ({ meta: [
		{ title: "Create account — wasteXchange" },
		{
			name: "description",
			content: "Join wasteXchange as a producer or buyer and start trading verified industrial surplus with AI-matched counterparties."
		},
		{
			property: "og:title",
			content: "Create account — wasteXchange"
		},
		{
			property: "og:description",
			content: "Join as a producer or buyer and trade verified industrial surplus."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./marketplace.index-DGws4KVf.mjs");
var Route$1 = createFileRoute("/marketplace/")({
	head: () => ({ meta: [
		{ title: "Marketplace — Verified Industrial Surplus | wasteXchange" },
		{
			name: "description",
			content: "Browse verified industrial byproducts: scrap metal, polymers, chemicals and construction waste with AI sustainability scores and carbon savings."
		},
		{
			property: "og:title",
			content: "Marketplace — Verified Industrial Surplus"
		},
		{
			property: "og:description",
			content: "Search verified surplus lots with AI sustainability scores, carbon savings and live pricing."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AboutRoute = Route$8.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$10
});
var AssistantRoute = Route$7.update({
	id: "/assistant",
	path: "/assistant",
	getParentRoute: () => Route$10
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$10
});
var DashboardRoute = Route$5.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => Route$10
});
var LoginRoute = Route$4.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$10
});
var MapRoute = Route$3.update({
	id: "/map",
	path: "/map",
	getParentRoute: () => Route$10
});
var SignupRoute = Route$2.update({
	id: "/signup",
	path: "/signup",
	getParentRoute: () => Route$10
});
var MarketplaceIndexRoute = Route$1.update({
	id: "/marketplace/",
	path: "/marketplace/",
	getParentRoute: () => Route$10
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AssistantRoute,
	ContactRoute,
	DashboardRoute,
	LoginRoute,
	MapRoute,
	SignupRoute,
	MarketplaceListingIdRoute: Route.update({
		id: "/marketplace/$listingId",
		path: "/marketplace/$listingId",
		getParentRoute: () => Route$10
	}),
	MarketplaceIndexRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
