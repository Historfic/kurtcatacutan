import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const works = [
  { tag: "Email Automation", title: "SaaS Welcome Sequence", desc: "5-email onboarding flow that lifted trial-to-paid conversion by 31%.", gradient: "from-emerald-500/30 to-teal-500/30" },
  { tag: "Campaign", title: "Black Friday eCom Push", desc: "Multi-touch BFCM campaign generating $128K in 5 days for a DTC brand.", gradient: "from-green-500/30 to-lime-500/30" },
  { tag: "Landing Page", title: "Coaching Lead Magnet", desc: "Long-form opt-in page converting cold traffic at 24% to email list.", gradient: "from-teal-500/30 to-cyan-500/30" },
  { tag: "Video Editing", title: "YouTube Channel Edits", desc: "Edited 40+ long-form videos averaging 60%+ audience retention.", gradient: "from-lime-500/30 to-emerald-500/30" },
  { tag: "Segmentation", title: "Klaviyo Re-Segment", desc: "Rebuilt segmentation for an 80K list — open rates up from 14% to 38%.", gradient: "from-emerald-500/30 to-green-500/30" },
  { tag: "Reporting", title: "Looker Studio Dashboard", desc: "Custom Klaviyo + Shopify dashboard tracking revenue per recipient.", gradient: "from-green-500/30 to-emerald-500/30" },
  { tag: "Video Ads", title: "Short-Form Ad Pack", desc: "Hook-driven UGC-style edits for Meta Ads — 2.4x CTR vs. control.", gradient: "from-teal-500/30 to-emerald-500/30" },
  { tag: "Automation", title: "Win-Back Flow", desc: "Re-engagement series recovering 12% of dormant subscribers.", gradient: "from-cyan-500/30 to-teal-500/30" },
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
              <div className="group h-full rounded-2xl border border-border bg-card overflow-hidden transition-all hover:border-primary/60 hover:-translate-y-1 hover:shadow-glow">
                <div className={`aspect-[4/3] bg-gradient-to-br ${w.gradient} relative flex items-end p-4`}>
                  <span className="text-xs font-medium bg-background/70 backdrop-blur px-3 py-1 rounded-full text-primary border border-primary/30">
                    {w.tag}
                  </span>
                  <ArrowUpRight className="absolute top-4 right-4 text-foreground/80 group-hover:text-primary group-hover:rotate-12 transition-all" size={20} />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold mb-1">{w.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
