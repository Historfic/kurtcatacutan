import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { Works } from "@/components/Works";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dhax Kurt Catacutan — Email Marketing & Video Editor Specialist" },
      {
        name: "description",
        content:
          "Freelance Email Marketing and Video Editor Specialist with 5+ years building campaigns, automations, and content that convert.",
      },
      { property: "og:title", content: "Dhax Kurt Catacutan — Email Marketing Specialist" },
      {
        property: "og:description",
        content: "High-converting email campaigns, automations, and video content.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Experience />
        <Works />
        <Testimonials />
        <Contact />
      </main>
      <Toaster />
    </div>
  );
}
