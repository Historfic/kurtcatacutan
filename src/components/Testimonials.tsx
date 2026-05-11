import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Dhax rebuilt our entire email program — segmentation, flows, and weekly campaigns. Our revenue per recipient doubled in 90 days.",
    name: "Sarah Mitchell",
    role: "Marketing Director, Bloomline Co.",
  },
  {
    quote:
      "Reliable, sharp, and ridiculously fast with both copy and video. He feels like an in-house teammate, not a freelancer.",
    name: "James O'Connor",
    role: "Founder, NorthPeak SaaS",
  },
  {
    quote:
      "Our welcome flow used to be one boring email. Dhax turned it into a 5-step sequence that now drives 18% of our monthly sales.",
    name: "Priya Raman",
    role: "CEO, Lumen Skincare",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Client <span className="text-gradient-primary">Testimonials</span>
            </h2>
            <p className="mt-4 text-muted-foreground italic">What clients say about working with me</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7 hover:border-primary/60 hover:shadow-glow transition-all">
                <Quote className="absolute top-5 right-5 text-primary/30" size={36} />
                <p className="text-foreground/90 leading-relaxed mb-6">"{t.quote}"</p>
                <div className="pt-4 border-t border-border">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
