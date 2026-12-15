import { Briefcase, Calendar } from "lucide-react";
import Reveal from "@/components/Reveal";

const experience = {
  role: "AI Intern",
  company: "Infosys Springboard",
  period: "Oct 2026 – Dec 2026",
  project: "AI-Based Intelligent Examination Platform with Automated Proctoring and Candidate Performance Analysis",
  bullets: [
    "Developed Python modules using LangChain, OpenAI and Gemini (with provider fallback) to generate MCQ and descriptive questions, grade written answers, and extract text from handwritten answers using LLM-based OCR.",
    "Built an AI-proctored exam platform with React, REST APIs and SQLite, including face, gaze and tab-switch detection and an examiner grading portal.",
  ],
  tech: ["LangChain", "OpenAI", "Gemini", "React", "SQLite"],
};

const ExperienceSection = () => (
  <section id="experience" className="py-20 px-4">
    <div className="max-w-4xl mx-auto">
      <Reveal className="text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground heading-stripe">Experience</h2>
      </Reveal>

      <Reveal>
        <div className="card-3d p-6 md:p-8 relative">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="tag-3d p-2.5 bg-primary text-primary-foreground">
                <Briefcase size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-card-foreground leading-tight">{experience.role}</h3>
                <p className="text-sm font-semibold text-primary">{experience.company}</p>
              </div>
            </div>
            <span className="tag-3d px-3 py-1 text-xs bg-accent text-accent-foreground font-bold flex items-center gap-1.5">
              <Calendar size={12} /> {experience.period}
            </span>
          </div>

          <p className="text-sm italic text-muted-foreground mb-3">{experience.project}</p>

          <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 mb-5">
            {experience.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {experience.tech.map((t) => (
              <span key={t} className="tag-3d px-2 py-0.5 text-xs bg-muted text-muted-foreground font-semibold">{t}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ExperienceSection;
