import { a as __toESM } from "../_runtime.mjs";
import { a as useMotionValue, i as useTransform, r as useSpring } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Interactive-JhE_Bn8k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Cursor-following magnetic wrapper for primary CTAs. */
function Magnetic({ children, className, strength = .35 }) {
	const ref = (0, import_react.useRef)(null);
	const x = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 18
	});
	const y = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 18
	});
	const handleMove = (event) => {
		const el = ref.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
		y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		style: {
			x,
			y
		},
		onMouseMove: handleMove,
		onMouseLeave: () => {
			x.set(0);
			y.set(0);
		},
		className: cn("inline-block", className),
		children
	});
}
/** 3D hover tilt for cards. */
function Tilt({ children, className, max = 8 }) {
	const ref = (0, import_react.useRef)(null);
	const px = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 20
	});
	const py = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 20
	});
	const rotateX = useTransform(py, [-.5, .5], [max, -max]);
	const rotateY = useTransform(px, [-.5, .5], [-max, max]);
	const handleMove = (event) => {
		const el = ref.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		px.set((event.clientX - rect.left) / rect.width - .5);
		py.set((event.clientY - rect.top) / rect.height - .5);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		onMouseMove: handleMove,
		onMouseLeave: () => {
			px.set(0);
			py.set(0);
		},
		style: {
			rotateX,
			rotateY,
			transformPerspective: 900
		},
		className: cn("will-change-transform", className),
		children
	});
}
//#endregion
export { Tilt as n, Magnetic as t };
