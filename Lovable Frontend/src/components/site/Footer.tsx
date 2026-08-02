import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import logoAsset from "@/assets/logo.asset.json";

const columns = [
  {
    title: "Platform",
    links: [
      { to: "/marketplace", label: "Marketplace" },
      { to: "/map", label: "Logistics network" },
      { to: "/dashboard", label: "Sustainability dashboard" },
      { to: "/assistant", label: "AI geo assistant" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
      { to: "/signup", label: "Request access" },
      { to: "/login", label: "Log in" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-border relative border-t px-4 pt-16 pb-10">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={logoAsset.url}
              alt="wasteXchange logo"
              width={36}
              height={36}
              loading="lazy"
              className="size-9 rounded-lg object-cover"
            />
            <span className="font-display text-base font-bold">
              waste<span className="text-primary">X</span>change
            </span>
          </div>
          <p className="text-muted-foreground mt-4 max-w-xs text-sm leading-relaxed">
            An AI-powered industrial circular economy platform. One company's waste becomes
            another's raw material — before it becomes waste.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase">Get the brief</h3>
          <p className="text-muted-foreground mt-4 text-sm">
            Monthly circular-economy intelligence for industrial operators.
          </p>
          <form
            className="mt-4 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              (e.currentTarget.querySelector("input") as HTMLInputElement).value = "";
            }}
          >
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="border-border focus:border-primary min-w-0 flex-1 rounded-full border bg-white/5 px-4 py-2.5 text-sm outline-none transition-colors"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="bg-gradient-brand text-primary-foreground grid size-10 shrink-0 place-items-center rounded-full"
            >
              <ArrowUpRight className="size-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-border text-muted-foreground relative mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} wasteXchange. Built by Team ERROR: 404.</p>
        <p>Turning waste into value · Nagpur industrial cluster pilot</p>
      </div>
    </footer>
  );
}
