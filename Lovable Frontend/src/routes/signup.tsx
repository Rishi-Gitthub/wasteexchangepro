import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Reveal } from "@/components/motion/Reveal";
import logoAsset from "@/assets/logo.asset.json";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account — wasteXchange" },
      {
        name: "description",
        content:
          "Join wasteXchange as a producer or buyer and start trading verified industrial surplus with AI-matched counterparties.",
      },
      { property: "og:title", content: "Create account — wasteXchange" },
      {
        property: "og:description",
        content: "Join as a producer or buyer and trade verified industrial surplus.",
      },
    ],
  }),
  component: Signup,
});

const roles = ["I generate waste", "I source materials", "Both"];

function Signup() {
  const [role, setRole] = useState(roles[0]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-28 pb-16">
      <Reveal className="w-full max-w-xl">
        <div className="glass-panel rounded-3xl p-9 sm:p-11">
          <img src={logoAsset.url} alt="wasteXchange" className="mx-auto h-14 w-auto rounded-xl" />
          <h1 className="font-display mt-6 text-center text-3xl font-bold">
            Create your exchange account
          </h1>
          <p className="text-muted-foreground mt-2 text-center text-sm">
            Free while your cluster is onboarding. No card required.
          </p>

          <div className="mt-8 grid gap-2 sm:grid-cols-3">
            {roles.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-sm transition-colors",
                  role === r
                    ? "border-primary/60 bg-primary/12 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Demo mode — accounts aren't provisioned yet.");
            }}
            className="mt-6 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <IconField icon={User} label="Full name" placeholder="Ananya Deshmukh" />
              <IconField icon={Building2} label="Company" placeholder="Bharat Alloys Ltd." />
            </div>
            <IconField icon={Mail} label="Work email" type="email" placeholder="you@plant.com" />
            <IconField icon={Lock} label="Password" type="password" placeholder="••••••••" />

            <button
              type="submit"
              className="bg-gradient-brand text-primary-foreground hover:glow-ring flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-shadow"
            >
              Create account <ArrowRight className="size-4" />
            </button>
          </form>

          <p className="text-muted-foreground mt-6 text-center text-sm">
            Already registered?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </Reveal>
    </div>
  );
}

function IconField({
  icon: Icon,
  label,
  placeholder,
  type = "text",
}: {
  icon: typeof User;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-muted-foreground text-xs tracking-wide uppercase">{label}</span>
      <div className="relative mt-2">
        <Icon className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
        <input
          required
          type={type}
          placeholder={placeholder}
          className="border-border focus:border-primary w-full rounded-2xl border bg-white/5 py-3 pr-4 pl-11 text-sm outline-none transition-colors"
        />
      </div>
    </label>
  );
}
