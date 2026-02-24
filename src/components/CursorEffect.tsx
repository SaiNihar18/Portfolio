import { useEffect, useRef, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  lifetime: number;
}

const CursorEffect = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    let lastSpawn = 0;
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      if (now - lastSpawn > 60) {
        lastSpawn = now;
        const id = idRef.current++;
        setParticles((prev) => [
          ...prev.slice(-20),
          {
            id,
            x: e.clientX + (Math.random() - 0.5) * 30,
            y: e.clientY + (Math.random() - 0.5) * 30,
            size: Math.random() * 8 + 4,
            opacity: 1,
            lifetime: Date.now(),
          },
        ]);
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Clean up old particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.filter((p) => Date.now() - p.lifetime < 800)
      );
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5]">
      {/* Main glow that follows cursor */}
      <div
        className="absolute rounded-full transition-transform duration-100 ease-out"
        style={{
          left: mousePos.x - 120,
          top: mousePos.y - 120,
          width: 240,
          height: 240,
          background:
            "radial-gradient(circle, hsl(330 80% 70% / 0.2) 0%, hsl(330 80% 70% / 0.05) 50%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />

      {/* Smaller inner glow */}
      <div
        className="absolute rounded-full transition-transform duration-75 ease-out"
        style={{
          left: mousePos.x - 40,
          top: mousePos.y - 40,
          width: 80,
          height: 80,
          background:
            "radial-gradient(circle, hsl(330 100% 85% / 0.35) 0%, transparent 70%)",
          filter: "blur(4px)",
        }}
      />

      {/* Trailing particles */}
      {particles.map((p) => {
        const age = (Date.now() - p.lifetime) / 800;
        const opacity = Math.max(0, 1 - age);
        const scale = 1 - age * 0.5;
        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x - p.size / 2,
              top: p.y - p.size / 2,
              width: p.size,
              height: p.size,
              background: `hsl(330 80% 75% / ${opacity * 0.6})`,
              transform: `scale(${scale})`,
              boxShadow: `0 0 ${p.size * 2}px hsl(330 80% 70% / ${opacity * 0.4})`,
              transition: "opacity 0.1s",
            }}
          />
        );
      })}
    </div>
  );
};

export default CursorEffect;
