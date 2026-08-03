import { a as __toESM } from "../_runtime.mjs";
import { t as useInView } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Reveal-DKWCs3z1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Scroll-triggered fade-up used across every page section. */
function Reveal({ children, className, delay = 0, y = 28, once = true }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once,
		margin: "-12% 0px -8% 0px"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		className: cn(className),
		initial: {
			opacity: 0,
			y
		},
		animate: inView ? {
			opacity: 1,
			y: 0
		} : {
			opacity: 0,
			y
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		children
	});
}
/** Word-by-word text reveal for headlines. */
function TextReveal({ text, className, delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-10% 0px"
	});
	const words = text.split(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref,
		className: cn("inline-block", className),
		children: words.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "inline-block overflow-hidden align-bottom",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
				className: "inline-block",
				initial: {
					y: "110%",
					opacity: 0
				},
				animate: inView ? {
					y: "0%",
					opacity: 1
				} : {
					y: "110%",
					opacity: 0
				},
				transition: {
					duration: .75,
					delay: delay + i * .055,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				children: [word, i < words.length - 1 ? "\xA0" : ""]
			})
		}, `${word}-${i}`))
	});
}
//#endregion
export { TextReveal as n, Reveal as t };
