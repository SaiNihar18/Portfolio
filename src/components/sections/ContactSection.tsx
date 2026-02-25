import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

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
    setForm({ name: "", email: "", message: "" });
    
    // Reset message after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  const links = [
    { icon: Mail, label: "sainiharkunala@gmail.com", href: "mailto:sainiharkunala@gmail.com" },
    { icon: MapPin, label: "Amaravati, India", href: "#" },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/SaiNihar18", path: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" },
    { label: "LinkedIn", href: "https://linkedin.com/in/sainihar1", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Get in Touch
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Info */}
          <div className="card-3d p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl text-card-foreground mb-4">Contact Info</h3>
              <div className="space-y-4 mb-6">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-card-foreground hover:text-primary transition-colors">
                    <div className="btn-3d p-2 bg-primary text-primary-foreground">
                      <l.icon size={16} />
                    </div>
                    {l.label}
                  </a>
                ))}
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
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card-3d p-6 flex flex-col gap-4">
            {status === "sent" && (
              <div className="flex items-center gap-2 p-3 rounded-lg text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                <CheckCircle size={16} />
                Email client opened! Please fill in and send.
              </div>
            )}

            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <textarea
              placeholder="Your Message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 border-[2.5px] border-foreground bg-card text-card-foreground placeholder:text-muted-foreground text-sm font-medium resize-none focus:outline-none focus:shadow-[4px_4px_0_0_hsl(var(--primary))] transition-shadow"
            />
            <button type="submit" className="btn-3d flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold">
              Send Message <Send size={16} />
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Your default email client will open with your message pre-filled.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
