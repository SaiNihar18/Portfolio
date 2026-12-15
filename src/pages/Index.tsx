import { FileText, FolderCode, Mail } from "lucide-react";
import avatar from "@/assets/avatar.webp";
import DashPattern from "@/components/DashPattern";
import Navbar from "@/components/Navbar";
import SocialIcons from "@/components/SocialIcons";
import AboutSection from "@/components/sections/AboutSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ResearchSection from "@/components/sections/ResearchSection";
import SkillsSection from "@/components/sections/SkillsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ResumeSection from "@/components/sections/ResumeSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <DashPattern />
      <Navbar />
      <main className="relative z-10">

      {/* Hero / Home */}
      <section id="home" className="min-h-[100svh] flex items-center justify-center px-4 sm:p-4 pt-24 sm:pt-20 pb-8">
        <div
          className="w-full max-w-lg card-3d relative z-10 animate-fade-up overflow-hidden"
          style={{ animationDelay: "0.1s", opacity: 0, animationFillMode: "forwards" }}
        >
          <div className="px-5 sm:px-8 pt-8 sm:pt-10 pb-6">
            <div
              className="flex justify-center mb-6 animate-slide-up"
              style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
            >
              <div className="w-44 h-44 avatar-ring">
                <img src={avatar} alt="Sai Nihar Kunala" className="w-full h-full object-cover rounded-full" loading="eager" decoding="sync" />
              </div>
            </div>

            <h1
              className="text-4xl text-card-foreground mb-2 animate-slide-up"
              style={{ animationDelay: "0.55s", opacity: 0, animationFillMode: "forwards" }}
            >
              Sai Nihar Kunala
            </h1>

            <p
              className="text-sm font-semibold text-primary mb-4 animate-slide-up"
              style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
            >
              Data Science · Machine Learning · Artificial Intelligence
            </p>

            <p
              className="text-muted-foreground leading-relaxed animate-slide-up"
              style={{ animationDelay: "0.7s", opacity: 0, animationFillMode: "forwards" }}
            >
              B.Tech CSE student passionate about building data-driven solutions, model experimentation, and converting analytical results into actionable insights.
            </p>

            <div
              className="flex flex-wrap gap-3 mt-6 animate-slide-up"
              style={{ animationDelay: "0.85s", opacity: 0, animationFillMode: "forwards" }}
            >
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-3d flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground text-sm sm:text-base">
                Contact <Mail size={16} />
              </a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-3d flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-secondary text-secondary-foreground text-sm sm:text-base">
                Projects <FolderCode size={16} />
              </a>
              <a href="#resume" onClick={(e) => { e.preventDefault(); document.getElementById("resume")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-3d flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-accent text-accent-foreground text-sm sm:text-base">
                Resume <FileText size={16} />
              </a>
            </div>
          </div>

          <div className="border-t-2 border-foreground/15 dark:border-border/30 mx-5 sm:mx-8" />

          <div
            className="px-5 sm:px-8 py-6 animate-slide-up"
            style={{ animationDelay: "1s", opacity: 0, animationFillMode: "forwards" }}
          >
            <SocialIcons />
          </div>
        </div>
      </section>

      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <ProjectsSection />
      <ResearchSection />
      <SkillsSection />
      <CertificationsSection />
      <ResumeSection />
      <ContactSection />
      </main>
      <div className="relative z-10"><Footer /></div>
    </div>
  );
};

export default Index;
