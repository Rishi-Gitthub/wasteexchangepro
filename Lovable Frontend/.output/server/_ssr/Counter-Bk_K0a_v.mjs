import { a as __toESM } from "../_runtime.mjs";
import { n as animate, t as useInView } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Counter-Bk_K0a_v.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Animated number counter that runs when scrolled into view. */
function Counter({ to, decimals = 0, prefix = "", suffix = "", duration = 1.8 }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-15% 0px"
	});
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		const controls = animate(0, to, {
			duration,
			ease: [
				.16,
				1,
				.3,
				1
			],
			onUpdate: (v) => setValue(v)
		});
		return () => controls.stop();
	}, [
		inView,
		to,
		duration
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		children: [
			prefix,
			value.toLocaleString("en-IN", {
				minimumFractionDigits: decimals,
				maximumFractionDigits: decimals
			}),
			suffix
		]
	});
}
//#endregion
export { Counter as t };
