import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { toast } from "sonner";

import { Reveal } from "@/components/motion/Reveal";
import logoAsset from "@/assets/logo.asset.json";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — wasteXchange" },
      {
        name: "description",
        content:
          "Sign in to your wasteXchange account to manage listings, review AI buyer matches and track carbon savings.",
      },
      { property: "og:title", content: "Log in — wasteXchange" },
      {
        property: "og:description",
        content: "Access your listings, AI matches and circularity analytics.",
      },
    ],
  }),
  component: Login,
});

function Login() {
  return (
    <div className="grid min-h-screen px-4 pt-28 pb-16 lg:grid-cols-2 lg:gap-12">
      <Reveal className="flex items-center justify-center">
        <div className="glass-panel w-full max-w-md rounded-3xl p-9">
          <img src={logoAsset.url} alt="wasteXchange" className="mx-auto h-14 w-auto rounded-xl" />
          <h1 className="font-display mt-6 text-center text-3xl font-bold">Welcome back</h1>
          <p className="text-muted-foreground mt-2 text-center text-sm">
            Sign in to your exchange workspace.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Demo mode — authentication is not wired up yet.");
            }}
            className="mt-8 space-y-4"
          >
            <label className="block">
              <span className="text-muted-foreground text-xs tracking-wide uppercase">
                Work email
              </span>
              <div className="relative mt-2">
                <Mail className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
                <input
                  required
                  type="email"
                  placeholder="you@plant.com"
                  className="border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-muted-foreground text-xs tracking-wide uppercase">
                Password
              </span>
              <div className="relative mt-2">
                <Lock className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
                />
              </div>
            </label>

            <button
              type="submit"
              className="bg-gradient-brand text-primary-foreground hover:glow-ring flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-shadow"
            >
              Sign in <ArrowRight className="size-4" />
            </button>
          </form>

          <p className="text-muted-foreground mt-6 text-center text-sm">
            New to wasteXchange?{" "}
            <Link to="/signup" className="text-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </Reveal>

      <div className="hidden items-center lg:flex">
        <div className="glass-panel relative w-full overflow-hidden rounded-[2rem] p-12">
          <div className="grid-lines absolute inset-0 opacity-40" />
          <div className="relative">
            <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
              Inside the workspace
            </p>
            <h2 className="font-display mt-5 text-4xl leading-tight font-bold">
              Your surplus, <span className="text-gradient-brand">already matched</span>
            </h2>
            <ul className="text-muted-foreground mt-8 space-y-4 text-sm">
              {[
                "KNN buyer ranking refreshed every hour",
                "Dynamic price guidance from live cluster demand",
                "Emissions ledger export for BRSR reporting",
                "Consolidated backhaul planning across pickups",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
