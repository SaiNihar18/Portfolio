import { useEffect, useRef } from "react";

interface Trail {
  x: number;
  y: number;
  age: number;
  vx: number;
  vy: number;
  hue: number;
  size: number;
}

const CursorEffect = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -200, y: -200 });
  const trails = useRef<Trail[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMove = (e: MouseEvent) => {
      const prev = mouse.current;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      mouse.current = { x: e.clientX, y: e.clientY };

      // Spawn particles along movement
      const count = Math.min(Math.floor(Math.sqrt(dx * dx + dy * dy) / 4), 8);
      for (let i = 0; i < count; i++) {
        const t = i / count;
        trails.current.push({
          x: prev.x + dx * t + (Math.random() - 0.5) * 20,
          y: prev.y + dy * t + (Math.random() - 0.5) * 20,
          age: 0,
          vx: (Math.random() - 0.5) * 2 + dx * 0.02,
          vy: (Math.random() - 0.5) * 2 + dy * 0.02 - Math.random() * 0.5,
          hue: 310 + Math.random() * 60, // pink to orange range
          size: Math.random() * 6 + 3,
        });
      }
      // Limit particles
      if (trails.current.length > 120) trails.current = trails.current.slice(-120);
    };

    window.addEventListener("mousemove", handleMove);

    const maxAge = 60;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw main glow
      const mx = mouse.current.x;
      const my = mouse.current.y;
      const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
      grad.addColorStop(0, "hsla(330, 80%, 70%, 0.15)");
      grad.addColorStop(0.5, "hsla(330, 80%, 70%, 0.04)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(mx - 200, my - 200, 400, 400);

      // Update & draw trails
      const alive: Trail[] = [];
      for (const p of trails.current) {
        p.age++;
        if (p.age > maxAge) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02; // slight gravity
        p.vx *= 0.98;
        p.vy *= 0.98;

        const life = 1 - p.age / maxAge;
        const alpha = life * life * 0.7;
        const s = p.size * life;

        // Glowing particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 75%, ${alpha})`;
        ctx.fill();

        // Outer glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, s * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${alpha * 0.15})`;
        ctx.fill();

        alive.push(p);
      }
      trails.current = alive;

      // Draw connecting lines between close particles
      for (let i = 0; i < alive.length; i++) {
        for (let j = i + 1; j < alive.length; j++) {
          const a = alive[i], b = alive[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 60) {
            const lifeA = 1 - a.age / maxAge;
            const lifeB = 1 - b.age / maxAge;
            const alpha = Math.min(lifeA, lifeB) * (1 - dist / 60) * 0.3;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `hsla(330, 70%, 75%, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[5]"
    />
  );
};

export default CursorEffect;
