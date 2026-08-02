import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

import logoAsset from "@/assets/logo.asset.json";
import { cn } from "@/lib/utils";

const links = [
  { to: "/marketplace", label: "Marketplace" },
  { to: "/map", label: "Network" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/assistant", label: "AI Assistant" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled ? "glass-panel" : "border border-transparent bg-transparent",
        )}
      >
        <Link to="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img
            src={logoAsset.url}
            alt="wasteXchange logo"
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-lg object-cover"
          />
          <span className="font-display truncate text-[15px] font-bold tracking-tight">
            waste<span className="text-primary">X</span>change
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-muted-foreground hover:text-foreground rounded-full px-3.5 py-2 text-sm transition-colors"
              activeProps={{ className: "text-foreground bg-white/5" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/login"
            className="text-muted-foreground hover:text-foreground hidden px-3 py-2 text-sm transition-colors sm:block"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="bg-gradient-brand text-primary-foreground hover:glow-ring rounded-full px-4 py-2 text-sm font-semibold transition-shadow duration-300"
          >
            Get access
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="border-border grid size-9 shrink-0 place-items-center rounded-full border lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-panel mx-auto mt-2 max-w-7xl rounded-3xl p-3 lg:hidden"
          >
            <div className="grid gap-1">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="hover:bg-white/5 rounded-2xl px-4 py-3 text-sm"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="hover:bg-white/5 rounded-2xl px-4 py-3 text-sm sm:hidden"
              >
                Log in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
