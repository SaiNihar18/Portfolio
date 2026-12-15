import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { socials } from "@/components/SocialIcons";
import Reveal from "@/components/Reveal";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with pre-filled subject and body
    const subject = `Portfolio Contact from ${form.name}`;
    const body = `From: ${form.email}\n\nMessage:\n${form.message}`;
    const mailtoLink = `mailto:sainiharkunala@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    setStatus("sent");
    
    // Reset message after 3 seconds
    setTimeout(() => setStatus("idle"), 6000);
  };

  const links = [
    { icon: Mail, label: "sainiharkunala@gmail.com", href: "mailto:sainiharkunala@gmail.com" },
    { icon: MapPin, label: "Amaravati, India", href: null as string | null },
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center mb-10"><h2 className="font-serif text-3xl md:text-4xl text-foreground heading-stripe">Get in Touch</h2></Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Info */}
          <Reveal variant="left" className="h-full"><div className="card-3d p-6 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif text-xl text-card-foreground mb-4">Contact Info</h3>
              <div className="space-y-4 mb-6">
                {links.map((l) => {
                  const inner = (
                    <>
                      <div className="tag-3d p-2 bg-primary text-primary-foreground">
                        <l.icon size={16} />
                      </div>
                      {l.label}
                    </>
                  );
                  const cls = "flex items-center gap-3 text-sm text-card-foreground transition-colors";
                  return l.href ? (
                    <a key={l.label} href={l.href} className={`${cls} hover:text-primary`}>{inner}</a>
                  ) : (
                    <div key={l.label} className={cls}>{inner}</div>
                  );
                })}
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="social-icon text-card-foreground"
                >
                  <svg viewBox={s.viewBox || "0 0 24 24"} fill="currentColor" className="w-6 h-6">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div></Reveal>

          {/* Form */}
          <Reveal variant="right" delay={120} className="h-full"><form onSubmit={handleSubmit} className="card-3d p-6 flex flex-col gap-4 h-full">
            {status === "sent" && (
              <div className="flex items-center gap-2 p-3 rounded-lg text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                <CheckCircle size={16} />
                Opening your email app… if nothing opens, write to me directly at sainiharkunala@gmail.com.
              </div>
            )}

            <input
              type="text"
              placeholder="Your Name"
              aria-label="Your name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground dark:border-border bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <input
              type="email"
              placeholder="Your Email"
              aria-label="Your email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground dark:border-border bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <textarea
              placeholder="Your Message"
              aria-label="Your message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground dark:border-border bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium resize-none focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <button type="submit" className="btn-3d flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold">
              Send Message <Send size={16} />
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Your default email client will open with your message pre-filled.
            </p>
          </form></Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
