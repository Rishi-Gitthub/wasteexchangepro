import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, MapPin, Search, Share2, SlidersHorizontal, Leaf, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Tilt } from "@/components/motion/Interactive";
import { Reveal } from "@/components/motion/Reveal";
import { categories, listings } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marketplace/")({
  head: () => ({
    meta: [
      { title: "Marketplace — Verified Industrial Surplus | wasteXchange" },
      {
        name: "description",
        content:
          "Browse verified industrial byproducts: scrap metal, polymers, chemicals and construction waste with AI sustainability scores and carbon savings.",
      },
      { property: "og:title", content: "Marketplace — Verified Industrial Surplus" },
      {
        property: "og:description",
        content:
          "Search verified surplus lots with AI sustainability scores, carbon savings and live pricing.",
      },
    ],
  }),
  component: Marketplace,
});

const sorts = ["AI match", "Nearest", "Highest score", "Lowest price"] as const;

function Marketplace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [maxDistance, setMaxDistance] = useState(200);
  const [minScore, setMinScore] = useState(70);
  const [sort, setSort] = useState<(typeof sorts)[number]>("AI match");
  const [wishlist, setWishlist] = useState<string[]>([]);

  const results = useMemo(() => {
    const filtered = listings.filter((l) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        l.seller.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (!category || l.category === category) &&
        l.distanceKm <= maxDistance &&
        l.sustainabilityScore >= minScore
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === "Nearest") return a.distanceKm - b.distanceKm;
      if (sort === "Highest score") return b.sustainabilityScore - a.sustainabilityScore;
      if (sort === "Lowest price") return a.pricePerUnit - b.pricePerUnit;
      return b.sustainabilityScore * 1.2 - a.sustainabilityScore * 1.2 + (a.distanceKm - b.distanceKm) * 0.05;
    });
  }, [query, category, maxDistance, minScore, sort]);

  const toggleWishlist = (id: string, title: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
    toast.success(wishlist.includes(id) ? "Removed from wishlist" : `Saved ${title}`);
  };

  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Live marketplace
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Verified surplus, <span className="text-gradient-brand">priced and scored</span>
          </h1>
          <p className="text-muted-foreground mt-5 text-base leading-relaxed">
            Every lot carries a lab-backed grade, an AI sustainability score and the carbon delta
            against virgin material.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="glass-panel mt-10 rounded-3xl p-4 sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <div className="relative">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search material, seller, city…"
                className="border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3.5 pr-4 pl-11 text-sm outline-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal className="text-muted-foreground size-4 shrink-0" />
              {sorts.map((s) => (
                <button
                  key={s}
                  onClick={() => setSort(s)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-xs transition-colors",
                    sort === s
                      ? "border-primary/60 bg-primary/15 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-muted-foreground flex justify-between text-xs">
                Max distance <span className="text-foreground">{maxDistance} km</span>
              </span>
              <input
                type="range"
                min={10}
                max={200}
                step={10}
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="accent-primary mt-2 w-full"
              />
            </label>
            <label className="block">
              <span className="text-muted-foreground flex justify-between text-xs">
                Min sustainability score <span className="text-foreground">{minScore}</span>
              </span>
              <input
                type="range"
                min={60}
                max={100}
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value))}
                className="accent-primary mt-2 w-full"
              />
            </label>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => setCategory(null)}
            className={cn(
              "rounded-2xl border px-4 py-2.5 text-sm transition-colors",
              !category
                ? "border-primary/60 bg-primary/12 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            All categories
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setCategory(c.name === category ? null : c.name)}
              className={cn(
                "min-w-0 rounded-2xl border px-4 py-2.5 text-left text-sm transition-colors",
                category === c.name
                  ? "border-primary/60 bg-primary/12 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="block truncate font-medium">{c.name}</span>
              <span className="block truncate text-[11px] opacity-70">
                {c.count} lots · {c.blurb}
              </span>
            </button>
          ))}
        </div>

        <p className="text-muted-foreground mt-8 text-sm">
          {results.length} lot{results.length === 1 ? "" : "s"} available
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((l, i) => (
            <motion.div
              key={l.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
            >
              <Tilt max={5} className="h-full">
                <article className="glass-panel hover:border-primary/40 group flex h-full flex-col overflow-hidden rounded-3xl transition-colors">
                  <div className={cn("relative h-36 bg-gradient-to-br", l.gradient)}>
                    <div className="grid-lines absolute inset-0 opacity-40" />
                    <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                      <span className="glass-panel rounded-full px-3 py-1 text-[11px]">
                        {l.category}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          aria-label="Save to wishlist"
                          onClick={() => toggleWishlist(l.id, l.title)}
                          className="glass-panel grid size-8 place-items-center rounded-full"
                        >
                          <Heart
                            className={cn(
                              "size-3.5",
                              wishlist.includes(l.id) && "fill-primary text-primary",
                            )}
                          />
                        </button>
                        <button
                          aria-label="Share listing"
                          onClick={() => toast.success("Listing link copied")}
                          className="glass-panel grid size-8 place-items-center rounded-full"
                        >
                          <Share2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="glass-panel absolute bottom-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5">
                      <Sparkles className="text-primary size-3.5" />
                      <span className="text-xs font-semibold">
                        AI score {l.sustainabilityScore}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-lg leading-snug font-semibold">{l.title}</h2>
                    <p className="text-muted-foreground mt-1.5 text-sm">
                      {l.seller} · {l.sellerType}
                    </p>

                    <div className="text-muted-foreground mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" /> {l.location} · {l.distanceKm} km
                      </span>
                      <span className="text-primary flex items-center gap-1.5">
                        <Leaf className="size-3.5" /> {l.carbonSaved} t CO₂ saved
                      </span>
                    </div>

                    <div className="border-border mt-5 grid grid-cols-2 gap-3 border-t pt-5">
                      <div>
                        <p className="text-muted-foreground text-[11px] uppercase">Quantity</p>
                        <p className="mt-0.5 text-sm font-medium">{l.quantity}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-[11px] uppercase">Price</p>
                        <p className="mt-0.5 text-sm font-medium">
                          ₹{l.pricePerUnit.toLocaleString("en-IN")}/{l.unit}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/marketplace/$listingId"
                      params={{ listingId: l.id }}
                      className="border-border group-hover:border-primary/60 group-hover:text-primary mt-6 rounded-full border py-2.5 text-center text-sm font-semibold transition-colors"
                    >
                      View lot details
                    </Link>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="glass-panel mt-6 rounded-3xl p-16 text-center">
            <p className="font-display text-xl font-semibold">No lots match those filters</p>
            <p className="text-muted-foreground mt-2 text-sm">
              Widen the distance radius or lower the minimum sustainability score.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
