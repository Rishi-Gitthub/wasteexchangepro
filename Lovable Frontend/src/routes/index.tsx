import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/landing/CtaBand";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Roadmap } from "@/components/landing/Roadmap";
import { ScrollStory } from "@/components/landing/ScrollStory";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "wasteXchange — Transform Industrial Waste Into Opportunity" },
      {
        name: "description",
        content:
          "AI-powered industrial circular economy platform. Predict surplus, match buyers with KNN intelligence and route materials on the lowest-emission path.",
      },
      {
        property: "og:title",
        content: "wasteXchange — Transform Industrial Waste Into Opportunity",
      },
      {
        property: "og:description",
        content:
          "Predict surplus, match buyers with AI and turn industrial waste into a live B2B revenue stream.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      <ScrollStory />
      <Features />
      <Roadmap />
      <CtaBand />
    </>
  );
}
