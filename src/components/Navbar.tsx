import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Certs", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 40);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current && total > 0) barRef.current.style.transform = `scaleX(${Math.min(1, window.scrollY / total)})`;
      const ids = navItems.map((n) => n.href.slice(1));
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/90 backdrop-blur-md border-b-[3px] border-foreground shadow-[0_4px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[0_4px_0_0_hsl(var(--border))]"
          : "bg-transparent"
      }`}
    >
      {/* Scroll Progress Indicator Bar */}
      <div 
        ref={barRef}
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-secondary to-accent will-change-transform"
      />

      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleClick("#home"); }}
          className="font-serif text-xl text-foreground hover:text-primary transition-colors"
        >
          SNK
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleClick(item.href); }}
              className={`px-2.5 py-1.5 text-sm font-semibold transition-all duration-300 border-2 ${
                active === item.href.slice(1)
                  ? "border-foreground bg-primary text-primary-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[3px_3px_0_0_hsl(var(--border))]"
                  : "border-transparent hover:border-foreground hover:shadow-[2px_2px_0_0_hsl(var(--foreground))] dark:hover:border-border dark:hover:shadow-[2px_2px_0_0_hsl(var(--border))]"
              }`}
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="btn-3d p-2 bg-card"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <span key={String(mobileOpen)} className="block animate-fade-scale">{mobileOpen ? <X size={20} /> : <Menu size={20} />}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" aria-hidden={!mobileOpen} className={`md:hidden bg-card border-b-[3px] border-foreground shadow-[0_4px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[0_4px_0_0_hsl(var(--border))] mobile-menu-enter ${mobileOpen ? "mobile-menu-open" : ""}`}>
        <div><div className="px-6 py-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleClick(item.href); }}
              className={`px-4 py-2 font-semibold transition-all duration-300 border-2 ${
                active === item.href.slice(1)
                  ? "border-foreground bg-primary text-primary-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[3px_3px_0_0_hsl(var(--border))]"
                  : "border-transparent hover:border-foreground dark:hover:border-border"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div></div>
      </div>
    </nav>
  );
};

export default Navbar;
