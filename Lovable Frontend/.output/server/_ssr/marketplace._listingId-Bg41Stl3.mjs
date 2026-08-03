import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace._listingId-Bg41Stl3.js
var import_jsx_runtime = require_jsx_runtime();
function Fallback({ title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 pt-40 pb-32 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-bold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-3 text-sm",
				children: "It may have been matched and closed. Browse the live marketplace for current surplus."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/marketplace",
				className: "bg-gradient-brand text-primary-foreground mt-8 inline-block rounded-full px-6 py-3 text-sm font-semibold",
				children: "Back to marketplace"
			})
		]
	});
}
//#endregion
export { Fallback as t };
