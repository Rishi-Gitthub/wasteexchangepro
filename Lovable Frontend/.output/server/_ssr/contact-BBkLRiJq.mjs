import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DKWCs3z1.mjs";
import { C as MapPin, v as Phone, w as Mail, x as MessageSquare } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BBkLRiJq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var channels = [
	{
		icon: Mail,
		label: "Email",
		value: "hello@wastexchange.io"
	},
	{
		icon: Phone,
		label: "Phone",
		value: "+91 712 400 8820"
	},
	{
		icon: MapPin,
		label: "Office",
		value: "MIDC Butibori, Nagpur, MH"
	}
];
function Contact() {
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary text-xs font-semibold tracking-[0.25em] uppercase",
						children: "Get in touch"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl",
						children: ["Let's put your surplus ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "to work"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-5 leading-relaxed",
						children: "Tell us what your plant produces. We'll come back with an indicative price band and the buyers already looking for it."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					className: "glass-panel rounded-3xl p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							setSent(true);
							toast.success("Thanks — we'll reply within one business day.");
						},
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Full name",
									name: "name",
									placeholder: "Ananya Deshmukh"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Work email",
									name: "email",
									type: "email",
									placeholder: "you@plant.com"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Company",
									name: "company",
									placeholder: "Bharat Alloys Ltd."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Material type",
									name: "material",
									placeholder: "Copper mill scale"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground text-xs tracking-wide uppercase",
									children: "Message"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: true,
									rows: 5,
									placeholder: "Monthly volume, grade, location…",
									className: "border-border focus:border-primary mt-2 w-full resize-none rounded-2xl border bg-white/5 px-4 py-3 text-sm outline-none transition-colors"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "bg-gradient-brand text-primary-foreground hover:glow-ring w-full rounded-full py-3.5 text-sm font-semibold transition-shadow",
								children: sent ? "Message sent" : "Send message"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [channels.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: i * .07,
						className: "glass-panel rounded-3xl p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "text-primary size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-4 text-[11px] tracking-wide uppercase",
								children: c.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-medium break-words",
								children: c.value
							})
						]
					}, c.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .24,
						className: "glass-panel rounded-3xl p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-primary size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-semibold",
								children: "Prefer a live demo?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-2 text-sm leading-relaxed",
								children: "We run 20-minute walkthroughs on the working platform — marketplace, AI matching and the emissions ledger."
							})
						]
					})]
				})]
			})]
		})
	});
}
function Field({ label, name, placeholder, type = "text" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground text-xs tracking-wide uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			required: true,
			name,
			type,
			placeholder,
			className: "border-border focus:border-primary mt-2 w-full rounded-2xl border bg-white/5 px-4 py-3 text-sm outline-none transition-colors"
		})]
	});
}
//#endregion
export { Contact as component };
