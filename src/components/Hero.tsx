import { Calendar, Mail } from "lucide-react";
import profileImg from "@/assets/profile-placeholder.jpg";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <p className="text-primary font-medium mb-3 tracking-wide">
            Email Marketing & Video Editor Specialist
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            Hi, I'm <span className="text-gradient-primary">Dhax Kurt</span>
            <br />
            Catacutan
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            I help brands grow with high-converting email campaigns, smart automations,
            and engaging video content. 5+ years turning lists and pixels into revenue.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://calendly.com/kurtemail02/30min"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[image:var(--gradient-primary)] px-6 py-3 font-medium text-white shadow-glow transition-all hover:scale-105 active:scale-95"
            >
              <Calendar size={18} /> Book a Meeting
            </a>
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-6 py-3 font-medium text-foreground transition-all hover:scale-105 hover:border-primary hover:text-primary"
            >
              <Mail size={18} /> View My Work
            </a>
          </div>
          <div className="mt-10 flex gap-8 text-sm">
            <div>
              <div className="text-2xl font-bold text-primary">5+</div>
              <div className="text-muted-foreground">Years Exp.</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-muted-foreground">Projects</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">20+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
          </div>
        </div>
        <div className="relative flex justify-center lg:justify-end animate-fade-up">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary-glow blur-2xl opacity-40" />
            <div className="relative h-72 w-72 md:h-96 md:w-96 rounded-full overflow-hidden border-4 border-primary/40 shadow-glow">
              <img
                src={profileImg}
                alt="Dhax Kurt Catacutan"
                width={800}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
