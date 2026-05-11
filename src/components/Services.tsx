import { LayoutTemplate, Target, Filter, Workflow, Megaphone, BarChart3 } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  { icon: LayoutTemplate, title: "Landing Pages", desc: "High-converting landing pages designed to capture leads and drive action." },
  { icon: Target, title: "Email Strategy", desc: "Data-driven email strategies aligned with your customer journey and goals." },
  { icon: Filter, title: "List Segmentation", desc: "Smart segmentation that delivers the right message to the right subscriber." },
  { icon: Workflow, title: "Automation Sequences", desc: "Welcome, nurture, and re-engagement flows that sell while you sleep." },
  { icon: Megaphone, title: "Campaign Management", desc: "End-to-end campaign execution — from copy to deployment to A/B testing." },
  { icon: BarChart3, title: "Reporting & Optimization", desc: "Clear analytics and continuous optimization to maximize ROI." },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              My <span className="text-gradient-primary">Services</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Specialized services to help businesses grow through email marketing, automation,
              and engaging visual content.
            </p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-all hover:border-primary/60 hover:-translate-y-1 hover:shadow-glow">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary mb-5 transition-transform group-hover:scale-110">
                  <s.icon size={22} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
