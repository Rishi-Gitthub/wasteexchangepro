import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ArrowRight, T as Lock, w as Mail } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as logo_default } from "./logo-C0oN3_1q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BLDyTxU-.js
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-screen px-4 pt-28 pb-16 lg:grid-cols-2 lg:gap-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel w-full max-w-md rounded-3xl p-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_default,
						alt: "wasteXchange",
						className: "mx-auto h-14 w-auto rounded-xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-6 text-center text-3xl font-bold",
						children: "Welcome back"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-2 text-center text-sm",
						children: "Sign in to your exchange workspace."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							toast.success("Demo mode — authentication is not wired up yet.");
						},
						className: "mt-8 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground text-xs tracking-wide uppercase",
									children: "Work email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										type: "email",
										placeholder: "you@plant.com",
										className: "border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground text-xs tracking-wide uppercase",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										type: "password",
										placeholder: "••••••••",
										className: "border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "bg-gradient-brand text-primary-foreground hover:glow-ring flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-shadow",
								children: ["Sign in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground mt-6 text-center text-sm",
						children: [
							"New to wasteXchange?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/signup",
								className: "text-primary font-semibold hover:underline",
								children: "Create an account"
							})
						]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hidden items-center lg:flex",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel relative w-full overflow-hidden rounded-[2rem] p-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines absolute inset-0 opacity-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
							children: "Inside the workspace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display mt-5 text-4xl leading-tight font-bold",
							children: ["Your surplus, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "already matched"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-muted-foreground mt-8 space-y-4 text-sm",
							children: [
								"KNN buyer ranking refreshed every hour",
								"Dynamic price guidance from live cluster demand",
								"Emissions ledger export for BRSR reporting",
								"Consolidated backhaul planning across pickups"
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-primary mt-2 size-1.5 shrink-0 rounded-full" }), f]
							}, f))
						})
					]
				})]
			})
		})]
	});
}
//#endregion
export { Login as component };
