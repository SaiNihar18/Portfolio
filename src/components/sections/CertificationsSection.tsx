import { Award, ExternalLink } from "lucide-react";

const certifications = [
  { title: "Microsoft Azure Data Fundamentals (DP-900)", year: "2025", link: "https://www.credly.com/badges/37ba80d9-e24b-42b3-b4aa-350823b79301/linked_in_profile" },
  { title: "Oracle Cloud Infrastructure Generative AI Professional", year: "2025", link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=85DC3BC71D4568A0DF787B5BC54A80E627D324AB8107E5A866526CE31A279E70" },
  { title: "NPTEL Data Science for Engineers (Elite + Silver)", year: "2025", link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS101S65050073809119307" },
  { title: "Introduction to Industry 4.0 and Industrial Internet of Things – NPTEL (Elite + Gold)", year: "2026", link: "https://drive.google.com/file/d/1Ghx2lhJ22WFkOMogow__4Y2hH8dfkJS1/view?usp=sharing" },
];

const achievements = [
  "Secured a position in the top 1% among 75,000 candidates in RGUKT CET 2021.",
  "Ranked in the top 5% nationwide in NPTEL Data Science for Engineers.",
  "Smart India Hackathon 2025: Top 4 teams in internal selection rounds.",
  "Ranked in the top 1% nationwide in NPTEL Introduction to Industry 4.0 and Industrial Internet of Things.",
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Certifications & Achievements
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Certifications */}
          <div className="card-3d p-6">
            <h3 className="font-serif text-xl text-card-foreground mb-5 flex items-center gap-2">
              <Award size={20} className="text-primary" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:opacity-80 transition-opacity group"
                >
                  <span className="btn-3d px-2 py-0.5 text-xs bg-accent text-accent-foreground font-bold flex-shrink-0 mt-0.5">
                    {cert.year}
                  </span>
                  <div className="flex-1 flex items-start gap-2">
                    <p className="text-sm text-card-foreground font-medium flex-1">{cert.title}</p>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card-3d p-6">
            <h3 className="font-serif text-xl text-card-foreground mb-5 flex items-center gap-2">
              <Award size={20} className="text-accent" /> Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg leading-none mt-0.5">★</span>
                  <p className="text-sm text-card-foreground font-medium">{ach}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
