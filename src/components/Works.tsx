import { Reveal } from "./Reveal";
import emailCampaignImg from "@/assets/project-email-campaign.png";
import emailFlowsImg from "@/assets/project-email-flows.jpg";
import presentationImg from "@/assets/project-presentation.png";
import videoEditingMp4 from "@/assets/project-video-editing.mp4";

type Project = {
  category: string;
  name: string;
  tools: string;
  image?: string;
  video?: string;
};

const projects: Project[] = [
  {
    category: "Email Marketing",
    name: "Email Campaigns",
    tools: "Canva, Klaviyo, Schemecolor",
    image: emailCampaignImg,
  },
  {
    category: "Email Marketing",
    name: "Email Flows",
    tools: "Canva, Klaviyo, Schemecolor",
    image: emailFlowsImg,
  },
  {
    category: "Design",
    name: "Presentation Design",
    tools: "Canva, Schemecolor",
    image: presentationImg,
  },
  {
    category: "Video",
    name: "Video Editing",
    tools: "Capcut, Pixabay",
    video: videoEditingMp4,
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
              Recent work across email marketing, presentation design, and video editing.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80}>
              <div className="group rounded-2xl border border-border bg-card overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow">
                <div className="aspect-[16/10] bg-muted overflow-hidden border-b border-border">
                  {project.video ? (
                    <video
                      src={project.video}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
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
