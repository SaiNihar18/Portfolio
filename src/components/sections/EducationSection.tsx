import { GraduationCap, Calendar } from "lucide-react";
import useScrollReveal from "@/hooks/useScrollReveal";

const education = [
  {
    institution: "Vellore Institute of Technology, Amaravati",
    period: "2023 – Present",
    degree: "B.Tech Computer Science & Engineering",
    grade: "CGPA: 9.02",
  },
  {
    institution: "RGUKT IIIT Nuzvid",
    period: "2021 – 2023",
    degree: "Pre-University Course",
    grade: "CGPA: 9.65",
  },
  {
    institution: "Dreamz High School",
    period: "2021",
    degree: "SSC",
    grade: "CGPA: 10.0",
  },
];

const EducationCard = ({ edu, index }: { edu: typeof education[0]; index: number }) => {
  const { ref, isVisible, mounted } = useScrollReveal({ threshold: 0.15 });

  const slideStyle = mounted
    ? {
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateX(0)"
          : index % 2 === 0
          ? "translateX(-32px)"
          : "translateX(32px)",
        transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }
    : {};

  return (
    <div
      className={`relative flex flex-col md:flex-row items-start ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Dot */}
      <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary border-[3px] border-foreground dark:border-border -translate-x-1/2 top-6 z-10 rounded-full">
        <span className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 animate-pulse-ring pointer-events-none" />
      </div>

      {/* Card */}
      <div
        ref={ref}
        style={slideStyle}
        className={`ml-14 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}
      >
        <div className="card-3d p-6">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap size={18} className="text-primary" />
            <h3 className="font-serif text-lg text-card-foreground">{edu.institution}</h3>
          </div>
          <p className="text-sm text-card-foreground font-medium">{edu.degree}</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar size={12} /> {edu.period}
            </span>
            <span className="btn-3d px-2 py-0.5 text-xs bg-accent text-accent-foreground font-bold">
              {edu.grade}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EducationSection = () => {
  const heading = useScrollReveal({ threshold: 0.1 });
  const headingStyle = heading.mounted
    ? {
        opacity: heading.isVisible ? 1 : 0,
        transform: heading.isVisible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }
    : {};

  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2
          ref={heading.ref}
          style={headingStyle}
          className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center"
        >
          Education
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] bg-foreground dark:bg-border -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-[3px] bg-foreground dark:bg-border md:hidden" />

          <div className="flex flex-col gap-8">
            {education.map((edu, i) => (
              <EducationCard key={i} edu={edu} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
