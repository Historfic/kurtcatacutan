import { ImageIcon } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    category: "Email Marketing",
    name: "Email Campaigns",
    tools: "Canva, Klaviyo, Schemecolor",
  },
  {
    category: "Email Marketing",
    name: "Email Flows",
    tools: "Canva, Klaviyo, Schemecolor",
  },
  {
    category: "Design",
    name: "Presentation Design",
    tools: "Canva, Schemecolor",
  },
  {
    category: "Video",
    name: "Video Editing",
    tools: "Capcut, Pixabay",
  },
];

export function Works() {
  return (
    <section id="works" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold">
              My <span className="text-gradient-primary">Projects</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              A selection of recent builds spanning AI agents, automation, web dev, and voice systems.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80}>
              <div className="group rounded-2xl border border-border bg-card overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow">
                {/* Image placeholder */}
                <div className="aspect-[16/10] bg-muted flex items-center justify-center border-b border-border">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <ImageIcon size={32} strokeWidth={1.5} />
                    <span className="text-xs">Image placeholder</span>
                  </div>
                </div>

                <div className="p-5">
                  <span className="inline-block text-xs font-semibold tracking-wide uppercase text-accent bg-accent/10 rounded-full px-2.5 py-1">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">{project.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.tools}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

