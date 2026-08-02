import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  Heart,
  Leaf,
  MapPin,
  Package,
  Share2,
  Sparkles,
  Truck,
} from "lucide-react";
import { toast } from "sonner";

import { Counter } from "@/components/motion/Counter";
import { Magnetic } from "@/components/motion/Interactive";
import { Reveal } from "@/components/motion/Reveal";
import { listings } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marketplace/$listingId")({
  loader: ({ params }) => {
    const listing = listings.find((l) => l.id === params.listingId);
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Lot not found — wasteXchange" }, { name: "robots", content: "noindex" }],
      };
    }
    const { listing } = loaderData;
    const description = `${listing.quantity} of ${listing.title} from ${listing.seller}, ${listing.location}. AI sustainability score ${listing.sustainabilityScore}.`;
    return {
      meta: [
        { title: `${listing.title} — wasteXchange Marketplace` },
        { name: "description", content: description },
        { property: "og:title", content: `${listing.title} — wasteXchange` },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ListingDetail,
  errorComponent: () => <Fallback title="This lot didn't load" />,
  notFoundComponent: () => <Fallback title="That lot is no longer listed" />,
});

function Fallback({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-40 pb-32 text-center">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="text-muted-foreground mt-3 text-sm">
        It may have been matched and closed. Browse the live marketplace for current surplus.
      </p>
      <Link
        to="/marketplace"
        className="bg-gradient-brand text-primary-foreground mt-8 inline-block rounded-full px-6 py-3 text-sm font-semibold"
      >
        Back to marketplace
      </Link>
    </div>
  );
}

function ListingDetail() {
  const { listing } = Route.useLoaderData();
  const related = listings.filter((l) => l.id !== listing.id).slice(0, 3);

  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/marketplace"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft className="size-4" /> Marketplace
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Reveal>
              <div
                className={cn(
                  "relative h-64 overflow-hidden rounded-3xl bg-gradient-to-br sm:h-80",
                  listing.gradient,
                )}
              >
                <div className="grid-lines absolute inset-0 opacity-40" />
                <div className="glass-panel absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-4 py-2">
                  <Sparkles className="text-primary size-4" />
                  <span className="text-sm font-semibold">
                    AI sustainability score {listing.sustainabilityScore}/100
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-8">
              <span className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs">
                {listing.category}
              </span>
              <h1 className="font-display mt-4 text-3xl leading-tight font-bold sm:text-5xl">
                {listing.title}
              </h1>
              <p className="text-muted-foreground mt-5 max-w-2xl leading-relaxed">
                {listing.description}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Package, label: "Available", value: listing.quantity },
                { icon: BadgeCheck, label: "Verified grade", value: listing.purity },
                { icon: Truck, label: "Supply cadence", value: listing.available },
              ].map((item) => (
                <div key={item.label} className="glass-panel rounded-2xl p-5">
                  <item.icon className="text-primary size-4" />
                  <p className="text-muted-foreground mt-3 text-[11px] tracking-wide uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.16} className="mt-8">
              <h2 className="text-xl font-semibold">Downstream applications</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {listing.applications.map((a: string) => (
                  <span
                    key={a}
                    className="border-border rounded-full border bg-white/5 px-4 py-2 text-sm"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="glass-panel mt-8 rounded-3xl p-7">
              <div className="flex items-center gap-2">
                <Leaf className="text-primary size-4" />
                <h2 className="text-lg font-semibold">Carbon impact of this lot</h2>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-primary text-3xl font-bold">
                    <Counter to={listing.carbonSaved} suffix=" t" />
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">CO₂ avoided vs virgin input</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold">
                    <Counter to={listing.distanceKm} suffix=" km" />
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">Optimised haul distance</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold">
                    <Counter to={listing.sustainabilityScore} suffix="/100" />
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">Circularity index</p>
                </div>
              </div>
              <div className="bg-secondary mt-6 h-2 overflow-hidden rounded-full">
                <div
                  className="bg-gradient-brand h-full rounded-full transition-all duration-1000"
                  style={{ width: `${listing.sustainabilityScore}%` }}
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1} className="glass-panel rounded-3xl p-7">
              <p className="text-muted-foreground text-xs tracking-wide uppercase">Indicative price</p>
              <p className="font-display mt-1.5 text-4xl font-bold">
                ₹{listing.pricePerUnit.toLocaleString("en-IN")}
                <span className="text-muted-foreground text-base font-normal">/{listing.unit}</span>
              </p>
              <p className="text-primary mt-2 text-xs">
                Dynamic pricing · updated from live cluster demand
              </p>

              <div className="border-border mt-6 space-y-3 border-t pt-6 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Seller</span>
                  <span className="truncate font-medium">{listing.seller}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Type</span>
                  <span className="truncate">{listing.sellerType}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Location</span>
                  <span className="flex items-center gap-1.5 truncate">
                    <MapPin className="size-3.5 shrink-0" /> {listing.location}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Verified</span>
                  <span className="text-primary flex items-center gap-1.5">
                    <BadgeCheck className="size-3.5" /> KYC + lab CoA
                  </span>
                </div>
              </div>

              <Magnetic strength={0.2} className="mt-7 block w-full">
                <button
                  onClick={() => toast.success("Quote request sent to " + listing.seller)}
                  className="bg-gradient-brand text-primary-foreground hover:glow-ring w-full rounded-full py-3.5 text-sm font-semibold transition-shadow"
                >
                  Request quote
                </button>
              </Magnetic>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  onClick={() => toast.success("Saved to wishlist")}
                  className="border-border hover:border-primary/60 flex items-center justify-center gap-2 rounded-full border py-2.5 text-sm transition-colors"
                >
                  <Heart className="size-3.5" /> Save
                </button>
                <button
                  onClick={() => toast.success("Listing link copied")}
                  className="border-border hover:border-primary/60 flex items-center justify-center gap-2 rounded-full border py-2.5 text-sm transition-colors"
                >
                  <Share2 className="size-3.5" /> Share
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="glass-panel mt-5 rounded-3xl p-7">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary size-4" />
                <p className="text-sm font-semibold">Xchange AI note</p>
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                Buyers within {listing.distanceKm + 30} km show a 0.9+ compatibility score for this
                grade. Booking a shared backhaul this week cuts logistics cost by an estimated 22%.
              </p>
              <Link
                to="/assistant"
                className="text-primary mt-4 inline-block text-sm font-semibold hover:underline"
              >
                Ask the assistant →
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-display text-2xl font-bold">Similar lots nearby</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.06}>
                <Link
                  to="/marketplace/$listingId"
                  params={{ listingId: r.id }}
                  className="glass-panel hover:border-primary/40 block h-full rounded-3xl p-6 transition-colors"
                >
                  <span className="text-muted-foreground text-xs">{r.category}</span>
                  <p className="mt-2 font-semibold">{r.title}</p>
                  <p className="text-muted-foreground mt-2 text-sm">
                    {r.quantity} · {r.location}
                  </p>
                  <p className="text-primary mt-4 text-sm font-semibold">
                    AI score {r.sustainabilityScore}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
