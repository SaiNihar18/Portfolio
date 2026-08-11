import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setProgress((window.scrollY / totalHeight) * 100);
      }

      const sections = navItems.map((n) => n.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-75 ease-out"
        style={{ width: `${progress}%` }}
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
              className={`px-3 py-1.5 text-sm font-semibold transition-all duration-200 border-2 ${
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
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-card border-b-[3px] border-foreground shadow-[0_4px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[0_4px_0_0_hsl(var(--border))] mobile-menu-enter ${mobileOpen ? "mobile-menu-open" : ""}`}>
        <div className="px-6 py-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleClick(item.href); }}
              className={`px-4 py-2 font-semibold transition-all duration-200 border-2 ${
                active === item.href.slice(1)
                  ? "border-foreground bg-primary text-primary-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] dark:border-border dark:shadow-[3px_3px_0_0_hsl(var(--border))]"
                  : "border-transparent hover:border-foreground dark:hover:border-border"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
