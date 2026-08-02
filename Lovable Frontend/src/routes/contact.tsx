import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Reveal } from "@/components/motion/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Partner With wasteXchange" },
      {
        name: "description",
        content:
          "Talk to the wasteXchange team about onboarding your plant, listing surplus material or piloting the platform in your industrial cluster.",
      },
      { property: "og:title", content: "Contact — Partner With wasteXchange" },
      {
        property: "og:description",
        content: "Onboard your plant, list surplus material or pilot wasteXchange in your cluster.",
      },
    ],
  }),
  component: Contact,
});

const channels = [
  { icon: Mail, label: "Email", value: "hello@wastexchange.io" },
  { icon: Phone, label: "Phone", value: "+91 712 400 8820" },
  { icon: MapPin, label: "Office", value: "MIDC Butibori, Nagpur, MH" },
];

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="px-4 pt-32 pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Get in touch
          </p>
          <h1 className="font-display mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Let's put your surplus <span className="text-gradient-brand">to work</span>
          </h1>
          <p className="text-muted-foreground mt-5 leading-relaxed">
            Tell us what your plant produces. We'll come back with an indicative price band and the
            buyers already looking for it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="glass-panel rounded-3xl p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                toast.success("Thanks — we'll reply within one business day.");
              }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Ananya Deshmukh" />
                <Field label="Work email" name="email" type="email" placeholder="you@plant.com" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" name="company" placeholder="Bharat Alloys Ltd." />
                <Field label="Material type" name="material" placeholder="Copper mill scale" />
              </div>
              <label className="block">
                <span className="text-muted-foreground text-xs tracking-wide uppercase">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  placeholder="Monthly volume, grade, location…"
                  className="border-border focus:border-primary mt-2 w-full resize-none rounded-2xl border bg-white/5 px-4 py-3 text-sm outline-none transition-colors"
                />
              </label>
              <button
                type="submit"
                className="bg-gradient-brand text-primary-foreground hover:glow-ring w-full rounded-full py-3.5 text-sm font-semibold transition-shadow"
              >
                {sent ? "Message sent" : "Send message"}
              </button>
            </form>
          </Reveal>

          <div className="space-y-5">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.07} className="glass-panel rounded-3xl p-7">
                <c.icon className="text-primary size-4" />
                <p className="text-muted-foreground mt-4 text-[11px] tracking-wide uppercase">
                  {c.label}
                </p>
                <p className="mt-1 font-medium break-words">{c.value}</p>
              </Reveal>
            ))}
            <Reveal delay={0.24} className="glass-panel rounded-3xl p-7">
              <MessageSquare className="text-primary size-4" />
              <p className="mt-4 font-semibold">Prefer a live demo?</p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                We run 20-minute walkthroughs on the working platform — marketplace, AI matching and
                the emissions ledger.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-muted-foreground text-xs tracking-wide uppercase">{label}</span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="border-border focus:border-primary mt-2 w-full rounded-2xl border bg-white/5 px-4 py-3 text-sm outline-none transition-colors"
      />
    </label>
  );
}
