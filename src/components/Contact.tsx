import { useState } from "react";
import { Mail, Phone, Briefcase, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    const subject = encodeURIComponent(`New inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:kurtemail02@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client…");
  };

  const details = [
    { icon: Mail, label: "Email", value: "kurtemail02@gmail.com", href: "mailto:kurtemail02@gmail.com" },
    { icon: Phone, label: "Phone", value: "+63 994 419 5619", href: "tel:+639944195619" },
    { icon: Briefcase, label: "OnlineJobs.ph", value: "View Profile", href: "https://www.onlinejobs.ph/jobseekers/info/4919142" },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">
              Let's Work <span className="text-gradient-primary">Together</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Have a project in mind? I'd love to hear about it.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <Reveal>
            <div className="lg:col-span-2 space-y-4">
              {details.map((d) => (
                <a
                  key={d.label}
                  href={d.href}
                  target={d.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary/60 hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                    <d.icon size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{d.label}</div>
                    <div className="font-medium">{d.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={submit}
              className="lg:col-span-3 rounded-2xl border border-border bg-card p-7 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell me about your project…"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground shadow-glow transition-all hover:scale-105 hover:bg-primary-glow active:scale-95"
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
      <footer className="mt-24 border-t border-border pt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Dhax Kurt Catacutan. All rights reserved.
      </footer>
    </section>
  );
}
