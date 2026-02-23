import { Phone, MessageSquare, Mail } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import DashPattern from "@/components/DashPattern";
import SocialIcons from "@/components/SocialIcons";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative">
      <DashPattern />

      <div className="w-full max-w-lg bg-card border-2 border-foreground shadow-[6px_6px_0px_0px_hsl(var(--foreground))] relative z-10">
        {/* Avatar & Info */}
        <div className="px-8 pt-10 pb-6">
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 rounded-full border-2 border-foreground overflow-hidden">
              <img
                src={avatar}
                alt="Alex Murphy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-4xl text-card-foreground mb-4">Alex Murphy</h1>

          <p className="text-muted-foreground leading-relaxed">
            Ornare consectetur ata{" "}
            <a href="#" className="text-primary underline hover:opacity-80">
              interdum consectetur
            </a>
            , ligula diam iaculis non{" "}
            <a href="#" className="text-primary underline hover:opacity-80">
              lorem magna
            </a>{" "}
            magna et morbi. Curabitur turpis porttitor primis venenatis dictum
            eu aliquam.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-foreground bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              Call <Phone size={16} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-foreground bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity">
              Message <MessageSquare size={16} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-foreground bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity">
              Email <Mail size={16} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-foreground/20 mx-8" />

        {/* Social Icons */}
        <div className="px-8 py-6">
          <SocialIcons />
        </div>
      </div>
    </div>
  );
};

export default Index;
