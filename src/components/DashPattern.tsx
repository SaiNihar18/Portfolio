import { useEffect, useRef } from "react";

const DashPattern = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        containerRef.current?.style.setProperty("--mouse-x", `${e.clientX}px`);
        containerRef.current?.style.setProperty("--mouse-y", `${e.clientY}px`);
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", handleMouseMove); };
  }, []);

  const groups = [
    { top: '8%', left: '4%', rotate: -45, delay: 0 },
    { top: '30%', left: '7%', rotate: -30, delay: 0.5 },
    { top: '55%', left: '2%', rotate: -50, delay: 1 },
    { top: '75%', left: '9%', rotate: -35, delay: 1.5 },
    { top: '90%', left: '5%', rotate: -40, delay: 2 },
    { top: '12%', right: '4%', rotate: 45, delay: 0.3 },
    { top: '38%', right: '7%', rotate: 30, delay: 0.8 },
    { top: '60%', right: '3%', rotate: 50, delay: 1.3 },
    { top: '78%', right: '8%', rotate: 35, delay: 1.8 },
    { top: '92%', right: '5%', rotate: 40, delay: 2.2 },
  ];

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Subtle modern developer grid pattern */}
      <div className="absolute inset-0 bg-grid opacity-70" />

      {/* Interactive cursor-tracking ambient glow layer */}
      <div 
        className="absolute inset-0 bg-ambient-glow"
        style={{
          background: `radial-gradient(700px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh), hsl(var(--primary) / 0.08), transparent 80%)`,
        }}
      />

      {/* Second slower orbital soft glow for depth */}
      <div 
        className="absolute inset-0 bg-ambient-glow-secondary hidden dark:block"
        style={{
          background: `radial-gradient(1000px circle at calc(100vw - var(--mouse-x, 50vw)) calc(100vh - var(--mouse-y, 50vh)), hsl(var(--secondary) / 0.03), transparent 80%)`,
        }}
      />

      {groups.map((g, i) => (
        <div
          key={i}
          className="absolute animate-float opacity-40 sm:opacity-100"
          style={{
            top: g.top,
            left: g.left,
            right: g.right,
            '--rotate': `${g.rotate}deg`,
            animationDelay: `${g.delay}s`,
            transform: `rotate(${g.rotate}deg)`,
          } as React.CSSProperties}
        >
          <div className="flex flex-col gap-1.5">
            {[0, 1, 2, 3].map((j) => (
              <div key={j} className="w-9 h-[3px] dash-line" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashPattern;
