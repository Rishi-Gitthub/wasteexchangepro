import { f as lazyRouteComponent, j as notFound, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as listings } from "./data-DmBbfwnN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marketplace._listingId-CiHVKJpd.js
var $$splitNotFoundComponentImporter = () => import("./marketplace._listingId-CvTDxh1-.mjs");
var $$splitErrorComponentImporter = () => import("./marketplace._listingId-FOy-6suC.mjs");
var $$splitComponentImporter = () => import("./marketplace._listingId-BEDqVEv_.mjs");
var Route = createFileRoute("/marketplace/$listingId")({
	loader: ({ params }) => {
		const listing = listings.find((l) => l.id === params.listingId);
		if (!listing) throw notFound();
		return { listing };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Lot not found — wasteXchange" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { listing } = loaderData;
		const description = `${listing.quantity} of ${listing.title} from ${listing.seller}, ${listing.location}. AI sustainability score ${listing.sustainabilityScore}.`;
		return { meta: [
			{ title: `${listing.title} — wasteXchange Marketplace` },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: `${listing.title} — wasteXchange`
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "product"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
