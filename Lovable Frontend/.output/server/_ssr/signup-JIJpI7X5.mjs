import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ArrowRight, F as Building2, T as Lock, i as User, w as Mail } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as logo_default } from "./logo-C0oN3_1q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-JIJpI7X5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var roles = [
	"I generate waste",
	"I source materials",
	"Both"
];
function Signup() {
	const [role, setRole] = (0, import_react.useState)(roles[0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4 pt-28 pb-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			className: "w-full max-w-xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel rounded-3xl p-9 sm:p-11",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_default,
						alt: "wasteXchange",
						className: "mx-auto h-14 w-auto rounded-xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-6 text-center text-3xl font-bold",
						children: "Create your exchange account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-2 text-center text-sm",
						children: "Free while your cluster is onboarding. No card required."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-2 sm:grid-cols-3",
						children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setRole(r),
							className: cn("rounded-2xl border px-4 py-3 text-sm transition-colors", role === r ? "border-primary/60 bg-primary/12 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
							children: r
						}, r))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							toast.success("Demo mode — accounts aren't provisioned yet.");
						},
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconField, {
									icon: User,
									label: "Full name",
									placeholder: "Ananya Deshmukh"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconField, {
									icon: Building2,
									label: "Company",
									placeholder: "Bharat Alloys Ltd."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconField, {
								icon: Mail,
								label: "Work email",
								type: "email",
								placeholder: "you@plant.com"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconField, {
								icon: Lock,
								label: "Password",
								type: "password",
								placeholder: "••••••••"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "bg-gradient-brand text-primary-foreground hover:glow-ring flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-shadow",
								children: ["Create account ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground mt-6 text-center text-sm",
						children: [
							"Already registered?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								className: "text-primary font-semibold hover:underline",
								children: "Sign in"
							})
						]
					})
				]
			})
		})
	});
}
function IconField({ icon: Icon, label, placeholder, type = "text" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground text-xs tracking-wide uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				required: true,
				type,
				placeholder,
				className: "border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
			})]
		})]
	});
}
//#endregion
export { Signup as component };
