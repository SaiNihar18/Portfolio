import { Phone, MessageSquare, Mail } from "lucide-react";
import { useRef, useCallback } from "react";
import avatar from "@/assets/avatar.jpg";
import DashPattern from "@/components/DashPattern";
import CursorEffect from "@/components/CursorEffect";
import SocialIcons from "@/components/SocialIcons";

const Index = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translate(${-x * 4}px, ${-y * 4}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    setTimeout(() => { if (card) card.style.transition = "transform 0.1s ease-out"; }, 500);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <DashPattern />
      <CursorEffect />

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full max-w-lg card-3d relative z-10 animate-fade-up"
        style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards", transition: "transform 0.1s ease-out" }}
      >
        {/* Avatar */}
        <div className="px-8 pt-10 pb-6">
          <div
            className="flex justify-center mb-6 animate-fade-scale"
            style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
          >
            <div className="w-32 h-32 avatar-ring">
              <img src={avatar} alt="Alex Murphy" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Name */}
          <h1
            className="text-4xl text-card-foreground mb-4 animate-slide-up"
            style={{ animationDelay: "0.55s", opacity: 0, animationFillMode: "forwards" }}
          >
            Alex Murphy
          </h1>

          {/* Bio */}
          <p
            className="text-muted-foreground leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
          >
            Ornare consectetur ata{" "}
            <a href="#" className="text-primary underline hover:opacity-80 transition-opacity">
              interdum consectetur
            </a>
            , ligula diam iaculis non{" "}
            <a href="#" className="text-primary underline hover:opacity-80 transition-opacity">
              lorem magna
            </a>{" "}
            magna et morbi. Curabitur turpis porttitor primis venenatis dictum eu aliquam.
          </p>

          {/* Buttons */}
          <div
            className="flex gap-3 mt-6 animate-slide-up"
            style={{ animationDelay: "0.85s", opacity: 0, animationFillMode: "forwards" }}
          >
            <button className="btn-3d flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground">
              Call <Phone size={16} />
            </button>
            <button className="btn-3d flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground">
              Message <MessageSquare size={16} />
            </button>
            <button className="btn-3d flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground">
              Email <Mail size={16} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-foreground/15 mx-8" />

        {/* Socials */}
        <div
          className="px-8 py-6 animate-slide-up"
          style={{ animationDelay: "1s", opacity: 0, animationFillMode: "forwards" }}
        >
          <SocialIcons />
        </div>
      </div>
    </div>
  );
};

export default Index;
