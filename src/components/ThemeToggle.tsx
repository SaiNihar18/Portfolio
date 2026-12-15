import { useSyncExternalStore, MouseEvent } from "react";
import { Sun, Moon } from "lucide-react";

const isDark = () => document.documentElement.classList.contains("dark");
const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
};

const ThemeToggle = () => {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !isDark();
    const apply = () => {
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--wipe-x", `${r.left + r.width / 2}px`);
    document.documentElement.style.setProperty("--wipe-y", `${r.top + r.height / 2}px`);
    doc.startViewTransition(apply);
  };

  return (
    <button onClick={toggle} className="btn-3d p-2 bg-card text-foreground hover:text-primary" aria-label="Toggle theme">
      <span key={String(dark)} className="block animate-fade-scale">
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </span>
    </button>
  );
};

export default ThemeToggle;
