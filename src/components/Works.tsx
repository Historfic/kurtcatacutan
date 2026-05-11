import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

// TODO: Replace with the actual Google Slides deck URL once provided.
const PROJECTS_DECK_URL = "https://docs.google.com/presentation/d/your-deck-id/edit";

const works = [
  { tag: "Email Automation", title: "SaaS Welcome Sequence", desc: "5-email onboarding flow that lifted trial-to-paid conversion by 31%." },
  { tag: "Campaign", title: "Black Friday eCom Push", desc: "Multi-touch BFCM campaign generating $128K in 5 days for a DTC brand." },
  { tag: "Landing Page", title: "Coaching Lead Magnet", desc: "Long-form opt-in page converting cold traffic at 24% to email list." },
  { tag: "Video Editing", title: "YouTube Channel Edits", desc: "Edited 40+ long-form videos averaging 60%+ audience retention." },
  { tag: "Segmentation", title: "Klaviyo Re-Segment", desc: "Rebuilt segmentation for an 80K list — open rates up from 14% to 38%." },
  { tag: "Reporting", title: "Looker Studio Dashboard", desc: "Custom Klaviyo + Shopify dashboard tracking revenue per recipient." },
  { tag: "Video Ads", title: "Short-Form Ad Pack", desc: "Hook-driven UGC-style edits for Meta Ads — 2.4x CTR vs. control." },
  { tag: "Automation", title: "Win-Back Flow", desc: "Re-engagement series recovering 12% of dormant subscribers." },
];

export function Works() {
  return (
    <section id="works" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Previous <span className="text-gradient-primary">Works</span>
            </h2>
            <p className="mt-4 text-muted-foreground">A snapshot of recent projects and campaigns.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {works.map((w, i) => (
            <Reveal key={w.title} delay={i * 60}>
              <a
                href={PROJECTS_DECK_URL}
                target="_blank"
                rel="noreferrer"
                className="group block h-full rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-primary/60 hover:-translate-y-2 hover:shadow-glow hover:scale-[1.02]"
              >
                <div className="aspect-[4/3] bg-[image:var(--gradient-primary)] opacity-90 relative flex items-end p-4">
                  <span className="text-xs font-medium bg-background/80 backdrop-blur px-3 py-1 rounded-full text-foreground border border-border">
                    {w.tag}
                  </span>
                  <ArrowUpRight className="absolute top-4 right-4 text-white group-hover:rotate-45 transition-transform duration-300" size={22} />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{w.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
