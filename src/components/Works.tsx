import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function Works() {
  return (
    <section id="works" className="py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold">
              Previous <span className="text-gradient-primary">Works</span>
            </h2>
            <p className="mt-4 text-muted-foreground">A curated case-study deck is on the way.</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12 rounded-3xl border border-border bg-card p-10 md:p-14 text-center shadow-glow">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-[image:var(--gradient-primary)] flex items-center justify-center text-primary-foreground">
              <Sparkles size={26} />
            </div>
            <h3 className="mt-6 text-2xl md:text-3xl font-semibold">Case studies coming soon</h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              I'm putting together a deck of recent campaigns, automations, and edits. In the meantime,
              reach out and I'll share relevant samples for your use case.
            </p>
            <a
              href="#contact"
              className="inline-flex mt-8 items-center justify-center rounded-full px-6 py-3 text-sm font-medium bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Request samples
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
