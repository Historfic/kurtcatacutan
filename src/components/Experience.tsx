import { Briefcase } from "lucide-react";
import { Reveal } from "./Reveal";

const experiences = [
  {
    role: "Email Marketing",
    company: "Far Better",
    period: "2021 — 2026",
    desc: "Leading email marketing initiatives — building automation sequences, segmenting lists, and managing end-to-end campaigns for local and international clients.",
  },
  {
    role: "Email Marketing Specialist",
    company: "Freelance / Remote",
    period: "2023 — Present",
    desc: "Designing automation sequences, segmenting lists, and managing end-to-end campaigns for SaaS, eCommerce, and coaching brands across the US, AU and EU.",
  },
  {
    role: "Email Marketing & Video Editor",
    company: "Agency Client Work",
    period: "2021 — 2023",
    desc: "Built nurture flows, edited short-form video ads, and ran reporting dashboards that lifted client open rates by 35% and CTR by 22% on average.",
  },
  {
    role: "Email Marketing Assistant",
    company: "OnlineJobs.ph Clients",
    period: "2020 — 2021",
    desc: "Managed Mailchimp, Klaviyo and ActiveCampaign accounts — list hygiene, broadcasts, A/B testing, and weekly performance reporting.",
  },
  {
    role: "Video Editor (Freelance)",
    company: "Various Creators",
    period: "2019 — 2020",
    desc: "Edited long-form and short-form content for YouTube creators and small businesses, focusing on retention and storytelling.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-card/30">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Work <span className="text-gradient-primary">Experience</span>
            </h2>
            <p className="mt-4 text-muted-foreground">5+ years of building campaigns and content that convert.</p>
          </div>
        </Reveal>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          <div className="space-y-10">
            {experiences.map((e, i) => (
              <Reveal key={e.role} delay={i * 100}>
                <div className={`relative md:grid md:grid-cols-2 md:gap-10 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"}`}>
                    <div className="rounded-2xl border border-border bg-card p-6 hover:border-primary/60 hover:shadow-glow transition-all">
                      <div className="text-sm text-primary font-medium">{e.period}</div>
                      <h3 className="text-lg font-semibold mt-1">{e.role}</h3>
                      <div className="text-sm text-muted-foreground mb-3">{e.company}</div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block" />
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow">
                    <Briefcase size={16} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
